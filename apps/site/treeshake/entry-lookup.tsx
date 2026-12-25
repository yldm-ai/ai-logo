import { ProviderIcon } from "@yldm-ai/ai-logo";

import { renderToStaticMarkup } from "react-dom/server";

document.body.innerHTML = renderToStaticMarkup(<ProviderIcon provider={"openai"} size={32} />);
