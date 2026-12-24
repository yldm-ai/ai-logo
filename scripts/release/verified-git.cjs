/**
 * @semantic-release/git, except that the release commit passes the `test` check before it reaches main.
 *
 * main requires that check, and GITHUB_TOKEN cannot bypass it: GitHub refuses the GitHub Actions app as a bypass actor on a repository ruleset, and organization rulesets need a paid plan. Pushing past the check took an administrator's PAT, which expired. A required check is satisfied by commit, not by branch, so this pushes the commit to a temporary branch, runs test.yml on it there, and only then pushes the same commit to main. Nothing is bypassed and no stored credential is needed.
 *
 * The run has to be dispatched: a push made with GITHUB_TOKEN starts no workflows, but it may start a workflow_dispatch run. The `[skip ci]` in the commit message does not apply to dispatched runs.
 *
 * If main moves while the check runs, the final push is rejected as a non-fast-forward and the release fails before anything is published. The push that moved main has queued a Release run of its own, which releases both.
 */
const { execFile } = require("node:child_process");
const { setTimeout: sleep } = require("node:timers/promises");
const { promisify } = require("node:util");

const git = require("@semantic-release/git");

const execFileAsync = promisify(execFile);

const WORKFLOW = "test.yml";
const POLL_MS = 10_000;
const TIMEOUT_MS = 30 * 60_000;

const waitForCheck = async ({ branch, logger, run, sha }) => {
  const runs = `repos/{owner}/{repo}/actions/workflows/${WORKFLOW}/runs?event=workflow_dispatch&head_sha=${sha}`;
  const deadline = Date.now() + TIMEOUT_MS;

  await run("gh", ["workflow", "run", WORKFLOW, "--ref", branch]);
  while (Date.now() < deadline) {
    await sleep(POLL_MS);
    const [latest] = JSON.parse(await run("gh", ["api", runs])).workflow_runs;
    if (latest?.status !== "completed") continue;
    if (latest.conclusion === "success")
      return logger.log("Release commit passed: %s", latest.html_url);
    throw new Error(
      `The release commit did not pass ${WORKFLOW} (${latest.conclusion}): ${latest.html_url}`,
    );
  }
  throw new Error(`${WORKFLOW} did not finish on ${branch} within ${TIMEOUT_MS / 60_000} minutes.`);
};

const prepare = async (pluginConfig, context) => {
  const { cwd, env, logger, nextRelease, options } = context;
  const run = async (file, args) => (await execFileAsync(file, args, { cwd, env })).stdout.trim();
  const head = () => run("git", ["rev-parse", "HEAD"]);

  const branch = `release/${nextRelease.gitTag}`;
  const ref = `refs/heads/${branch}`;
  const before = await head();
  const deleteBranch = () => run("git", ["push", options.repositoryUrl, "--delete", ref]);

  // A cancelled run can leave its branch behind, and the push below does not force.
  await deleteBranch().catch(() => {});

  try {
    // Commits the assets and pushes to whatever branch the context names.
    await git.prepare(pluginConfig, { ...context, branch: { ...context.branch, name: ref } });

    const sha = await head();
    if (sha === before) return;

    await waitForCheck({ branch, logger, run, sha });
    await run("git", ["push", options.repositoryUrl, `HEAD:refs/heads/${context.branch.name}`]);
  } finally {
    await deleteBranch().catch(() => logger.log("No temporary branch %s to delete.", branch));
  }
};

module.exports = { prepare, verifyConditions: git.verifyConditions };
