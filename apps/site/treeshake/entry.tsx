import { OpenAI } from "@yldm-ai/ai-logo";

import { renderToStaticMarkup } from "react-dom/server";

document.body.innerHTML = renderToStaticMarkup(<OpenAI size={32} />);
