import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/# About the Library`}),`
`,c.jsx(t.h1,{id:`dxtmishaai`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`@dxtmisha/ai`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` is a modular TypeScript library for working with AI models on top of the `,c.jsx(t.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(t.code,{children:`ai`}),`). It provides a unified API for single-turn generation, multi-turn chat conversations, structured JSON outputs, tool calling, multimodal attachments, local CLI/Agent providers, and browser-safe server proxy endpoints.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(t.p,{children:[`Install the core package together with the `,c.jsx(t.code,{children:`ai`}),` peer/runtime dependency and only the provider SDKs you actually need:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/ai ai
`})}),`
`,c.jsx(t.p,{children:`Optional provider SDKs (install only what you use):`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`# Cloud API providers
npm i @ai-sdk/openai
npm i @ai-sdk/anthropic
npm i @ai-sdk/google
npm i @ai-sdk/xai

# Claude Agent SDK (Node.js)
npm i @anthropic-ai/claude-agent-sdk

# Optional design.config.json integration (Node.js, via @dxtmisha/ai/config)
npm i @dxtmisha/config
`})}),`
`,c.jsx(t.h2,{id:`why-this-library`,children:`Why this library?`}),`
`,c.jsx(t.p,{children:`Working directly with multiple LLM vendors often leads to repetitive boilerplate: switching SDKs, normalizing token usage, managing chat history, preventing concurrent stream races, compressing images, or hiding API keys behind a backend proxy.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` wraps these tasks into predictable, strictly typed classes while keeping every provider SDK lazily loaded and tree-shakeable.`]}),`
`,c.jsx(t.h2,{id:`whats-inside`,children:`What's inside?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Single-Request Client (`,c.jsx(t.code,{children:`AiSingle`}),`)`]}),` — stateless text generation, streaming, schema-validated JSON output (`,c.jsx(t.code,{children:`Output.object()`}),`), tool calling, prompt/context builders, and automatic image compression.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Multi-Turn Chat (`,c.jsx(t.code,{children:`AiChat`}),`)`]}),` — conversation history management, rolling history trimming, streaming turns, abort support, and configurable concurrency policies (`,c.jsx(t.code,{children:`reject`}),`, `,c.jsx(t.code,{children:`queue`}),`, `,c.jsx(t.code,{children:`abort-previous`}),`, `,c.jsx(t.code,{children:`allow`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lazy Provider Registry (`,c.jsx(t.code,{children:`AiProviders`}),`)`]}),` — register only the providers you need with built-in LRU caching for initialized provider clients.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cloud API Wrappers`}),` — OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Groq, OpenRouter, Qwen (DashScope), xAI (Grok), and Z.ai (GLM) with isolated per-provider environment keys.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Local CLI & Agent Providers (Node.js)`}),` — integrate local CLI tools (`,c.jsx(t.code,{children:`agy`}),`, `,c.jsx(t.code,{children:`claude`}),`, `,c.jsx(t.code,{children:`codex`}),`, `,c.jsx(t.code,{children:`copilot`}),`, `,c.jsx(t.code,{children:`agent`}),`, `,c.jsx(t.code,{children:`gemini`}),`, `,c.jsx(t.code,{children:`opencode`}),`, `,c.jsx(t.code,{children:`qwen`}),`) and `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` as standard Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` providers.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Browser-Safe Backend Proxy (`,c.jsx(t.code,{children:`AiEndpoint`}),` / `,c.jsx(t.code,{children:`aiProviderEndpoint`}),`)`]}),` — route `,c.jsx(t.code,{children:`AiSingle`}),` and `,c.jsx(t.code,{children:`AiChat`}),` calls through your own `,c.jsx(t.code,{children:`/api/chat`}),` JSON/SSE endpoint so API keys never reach browser bundles.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Config Entry Point (`,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`)`]}),` — dedicated Node-only entry exporting `,c.jsx(t.code,{children:`createAiByConfig()`}),` to initialize `,c.jsx(t.code,{children:`AiSingle`}),` from `,c.jsx(t.code,{children:`design.config.json`}),` without pulling `,c.jsx(t.code,{children:`node:fs`}),` into browser bundles.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Provider Agnostic`}),` — switch between OpenAI, Claude, Gemini, OpenAI-compatible APIs, local CLIs, or a custom backend endpoint without changing business logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict TypeScript`}),` — full typing across configs, streaming events, structured outputs, tools, and usage metrics.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & Browser Safe`}),` — core clients (`,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiChat`}),`, `,c.jsx(t.code,{children:`AiEndpoint`}),`) run cleanly in browsers, Edge, and Node.js SSR without cross-request state leaks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Eager SDK Overhead`}),` — provider SDKs are imported dynamically only when invoked.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};