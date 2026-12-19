import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/# About the Library`}),`
`,c.jsx(n.h1,{id:`dxtmishaai`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`@dxtmisha/ai`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` is a modular TypeScript library for working with AI models on top of the `,c.jsx(n.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(n.code,{children:`ai`}),`). It provides a unified API for single-turn generation, multi-turn chat conversations, structured JSON outputs, tool calling, multimodal attachments, local CLI/Agent providers, and browser-safe server proxy endpoints.`]}),`
`,c.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(n.p,{children:[`Install the core package together with the `,c.jsx(n.code,{children:`ai`}),` peer/runtime dependency and only the provider SDKs you actually need:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/ai ai
`})}),`
`,c.jsx(n.p,{children:`Optional provider SDKs (install only what you use):`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`# Cloud API providers
npm i @ai-sdk/openai
npm i @ai-sdk/anthropic
npm i @ai-sdk/google
npm i @ai-sdk/xai

# Claude Agent SDK (Node.js)
npm i @anthropic-ai/claude-agent-sdk

# Optional design.config.json integration (Node.js, via @dxtmisha/ai/config)
npm i @dxtmisha/config
`})}),`
`,c.jsx(n.h2,{id:`why-this-library`,children:`Why this library?`}),`
`,c.jsx(n.p,{children:`Working directly with multiple LLM vendors often leads to repetitive boilerplate: switching SDKs, normalizing token usage, managing chat history, preventing concurrent stream races, compressing images, or hiding API keys behind a backend proxy.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` wraps these tasks into predictable, strictly typed classes while keeping every provider SDK lazily loaded and tree-shakeable.`]}),`
`,c.jsx(n.h2,{id:`whats-inside`,children:`What's inside?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Single-Request Client (`,c.jsx(n.code,{children:`AiSingle`}),`)`]}),` — stateless text generation, streaming, schema-validated JSON output (`,c.jsx(n.code,{children:`Output.object()`}),`), tool calling, prompt/context builders, and automatic image compression.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Multi-Turn Chat (`,c.jsx(n.code,{children:`AiChat`}),`)`]}),` — conversation history management, rolling history trimming, streaming turns, abort support, and configurable concurrency policies (`,c.jsx(n.code,{children:`reject`}),`, `,c.jsx(n.code,{children:`queue`}),`, `,c.jsx(n.code,{children:`abort-previous`}),`, `,c.jsx(n.code,{children:`allow`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lazy Provider Registry (`,c.jsx(n.code,{children:`AiProviders`}),`)`]}),` — register only the providers you need with built-in LRU caching for initialized provider clients.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cloud API Wrappers`}),` — OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Groq, OpenRouter, Qwen (DashScope), xAI (Grok), and Z.ai (GLM) with isolated per-provider environment keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Local CLI & Agent Providers (Node.js)`}),` — integrate local CLI tools (`,c.jsx(n.code,{children:`agy`}),`, `,c.jsx(n.code,{children:`claude`}),`, `,c.jsx(n.code,{children:`codex`}),`, `,c.jsx(n.code,{children:`copilot`}),`, `,c.jsx(n.code,{children:`agent`}),`, `,c.jsx(n.code,{children:`gemini`}),`, `,c.jsx(n.code,{children:`opencode`}),`, `,c.jsx(n.code,{children:`qwen`}),`) and `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` as standard Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` providers.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Browser-Safe Backend Proxy (`,c.jsx(n.code,{children:`AiEndpoint`}),` / `,c.jsx(n.code,{children:`aiProviderEndpoint`}),`)`]}),` — route `,c.jsx(n.code,{children:`AiSingle`}),` and `,c.jsx(n.code,{children:`AiChat`}),` calls through your own `,c.jsx(n.code,{children:`/api/chat`}),` JSON/SSE endpoint so API keys never reach browser bundles.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Config Entry Point (`,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`)`]}),` — dedicated Node-only entry exporting `,c.jsx(n.code,{children:`createAiByConfig()`}),` to initialize `,c.jsx(n.code,{children:`AiSingle`}),` from `,c.jsx(n.code,{children:`design.config.json`}),` without pulling `,c.jsx(n.code,{children:`node:fs`}),` into browser bundles.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`principles`,children:`Principles`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Provider Agnostic`}),` — switch between OpenAI, Claude, Gemini, OpenAI-compatible APIs, local CLIs, or a custom backend endpoint without changing business logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict TypeScript`}),` — full typing across configs, streaming events, structured outputs, tools, and usage metrics.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR & Browser Safe`}),` — core clients (`,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiChat`}),`, `,c.jsx(n.code,{children:`AiEndpoint`}),`) run cleanly in browsers, Edge, and Node.js SSR without cross-request state leaks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Eager SDK Overhead`}),` — provider SDKs are imported dynamically only when invoked.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};