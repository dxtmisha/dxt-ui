import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/aiProviderEndpoint - HTTP & SSE Endpoint Provider Factory`}),`
`,c.jsx(n.h1,{id:`aiproviderendpoint`,children:c.jsx(n.code,{children:`aiProviderEndpoint`})}),`
`,c.jsxs(n.p,{children:[`Browser-safe and SSR-safe provider wrapper for custom `,c.jsx(n.strong,{children:`HTTP/SSE backend endpoints`}),` (such as `,c.jsx(n.code,{children:`/api/chat`}),`). Instantiates `,c.jsx(n.code,{children:`AiEndpoint`}),` with `,c.jsx(n.code,{children:`AiConfigOptions & AiEndpointOptions`}),` and synchronously returns its `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), allowing provider API keys and private system prompts to stay strictly on the server while exposing the full `,c.jsx(n.code,{children:`AiSingle`}),` and `,c.jsx(n.code,{children:`AiChat`}),` API on the client.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Creates an isolated `,c.jsx(n.code,{children:`AiEndpoint(options)`}),` instance per invocation and delegates to `,c.jsx(n.code,{children:`createFactory()`}),`, ensuring zero shared mutable state across calls or concurrent SSR requests.`]}),`
`,c.jsxs(n.li,{children:[`Runs purely on standard Web APIs (`,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`ReadableStream`}),`, `,c.jsx(n.code,{children:`TextDecoder`}),`) with zero Node.js globals, DOM dependencies, or optional SDK peer dependencies.`]}),`
`,c.jsxs(n.li,{children:[`Resolves the target URL in order: `,c.jsx(n.code,{children:`options.endpoint`}),` -> `,c.jsx(n.code,{children:`options.options.providerOptions.endpoint.endpoint`}),` -> `,c.jsx(n.code,{children:`options.baseURL`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Supports non-streaming `,c.jsx(n.code,{children:`doGenerate()`}),` (JSON, `,c.jsx(n.code,{children:`+json`}),`, plain text) and streaming `,c.jsx(n.code,{children:`doStream()`}),` (Server-Sent Events, chunked text, or JSON fallback), deduplicates headers case-insensitively, and filters prototype-polluting header keys.`]}),`
`,c.jsxs(n.li,{children:[`Conforms to `,c.jsx(n.code,{children:`AiProviderWrapper`}),` so it can be called directly or registered synchronously in `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions & AiEndpointOptions`}),` — Optional client configuration and endpoint overrides:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endpoint?: string`}),` — Backend endpoint URL (falls back to `,c.jsx(n.code,{children:`options.providerOptions.endpoint.endpoint`}),`, then `,c.jsx(n.code,{children:`baseURL`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Fallback endpoint URL when `,c.jsx(n.code,{children:`endpoint`}),` is not set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — HTTP method (defaults to `,c.jsx(n.code,{children:`'POST'`}),`; body and `,c.jsx(n.code,{children:`content-type`}),` are omitted for `,c.jsx(n.code,{children:`'GET'`}),` and `,c.jsx(n.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`credentials?: RequestCredentials`}),` — `,c.jsx(n.code,{children:`fetch`}),` credentials mode (e.g. `,c.jsx(n.code,{children:`'include'`}),` for session cookies).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP headers merged case-insensitively with defaults and per-call headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fetch?: typeof fetch`}),` — Custom `,c.jsx(n.code,{children:`fetch`}),` implementation (useful for SSR, middleware, or unit tests).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — Custom request body builder.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — Custom non-streaming JSON/text response parser.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — Custom SSE event parser.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Optional call settings, including nested `,c.jsx(n.code,{children:`providerOptions.endpoint`}),` overrides.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiProviderFactory`}),` — Synchronous provider factory `,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),` creating Vercel AI SDK v4 models bound to the configured endpoint.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

// Direct factory usage
const factory = aiProviderEndpoint({
  endpoint: '/api/chat',
  credentials: 'include',
  headers: { 'x-csrf-token': 'token-123' }
})

const model = factory('support-bot')

// Registering in AiProviders for use with Ai / AiChat
AiProviders.add('endpoint', aiProviderEndpoint)

const ai = new AiSingle({
  provider: 'endpoint',
  baseURL: '/api/chat',
  model: 'support-bot',
  headers: { 'x-csrf-token': 'token-123' }
})

const reply = await ai.generate('Hello from the browser!')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};