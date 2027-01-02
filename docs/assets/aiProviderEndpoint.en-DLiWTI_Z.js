import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/aiProviderEndpoint - HTTP & SSE Endpoint Provider Factory`}),`
`,c.jsx(t.h1,{id:`aiproviderendpoint`,children:c.jsx(t.code,{children:`aiProviderEndpoint`})}),`
`,c.jsxs(t.p,{children:[`Browser-safe and SSR-safe provider wrapper for custom `,c.jsx(t.strong,{children:`HTTP/SSE backend endpoints`}),` (such as `,c.jsx(t.code,{children:`/api/chat`}),`). Instantiates `,c.jsx(t.code,{children:`AiEndpoint`}),` with `,c.jsx(t.code,{children:`AiConfigOptions & AiEndpointOptions`}),` and synchronously returns its `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` provider factory (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), allowing provider API keys and private system prompts to stay strictly on the server while exposing the full `,c.jsx(t.code,{children:`AiSingle`}),` and `,c.jsx(t.code,{children:`AiChat`}),` API on the client.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Creates an isolated `,c.jsx(t.code,{children:`AiEndpoint(options)`}),` instance per invocation and delegates to `,c.jsx(t.code,{children:`createFactory()`}),`, ensuring zero shared mutable state across calls or concurrent SSR requests.`]}),`
`,c.jsxs(t.li,{children:[`Runs purely on standard Web APIs (`,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`ReadableStream`}),`, `,c.jsx(t.code,{children:`TextDecoder`}),`) with zero Node.js globals, DOM dependencies, or optional SDK peer dependencies.`]}),`
`,c.jsxs(t.li,{children:[`Resolves the target URL in order: `,c.jsx(t.code,{children:`options.endpoint`}),` -> `,c.jsx(t.code,{children:`options.options.providerOptions.endpoint.endpoint`}),` -> `,c.jsx(t.code,{children:`options.baseURL`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Supports non-streaming `,c.jsx(t.code,{children:`doGenerate()`}),` (JSON, `,c.jsx(t.code,{children:`+json`}),`, plain text) and streaming `,c.jsx(t.code,{children:`doStream()`}),` (Server-Sent Events, chunked text, or JSON fallback), deduplicates headers case-insensitively, and filters prototype-polluting header keys.`]}),`
`,c.jsxs(t.li,{children:[`Conforms to `,c.jsx(t.code,{children:`AiProviderWrapper`}),` so it can be called directly or registered synchronously in `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions & AiEndpointOptions`}),` — Optional client configuration and endpoint overrides:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endpoint?: string`}),` — Backend endpoint URL (falls back to `,c.jsx(t.code,{children:`options.providerOptions.endpoint.endpoint`}),`, then `,c.jsx(t.code,{children:`baseURL`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Fallback endpoint URL when `,c.jsx(t.code,{children:`endpoint`}),` is not set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — HTTP method (defaults to `,c.jsx(t.code,{children:`'POST'`}),`; body and `,c.jsx(t.code,{children:`content-type`}),` are omitted for `,c.jsx(t.code,{children:`'GET'`}),` and `,c.jsx(t.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`credentials?: RequestCredentials`}),` — `,c.jsx(t.code,{children:`fetch`}),` credentials mode (e.g. `,c.jsx(t.code,{children:`'include'`}),` for session cookies).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP headers merged case-insensitively with defaults and per-call headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fetch?: typeof fetch`}),` — Custom `,c.jsx(t.code,{children:`fetch`}),` implementation (useful for SSR, middleware, or unit tests).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — Custom request body builder.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — Custom non-streaming JSON/text response parser.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — Custom SSE event parser.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Optional call settings, including nested `,c.jsx(t.code,{children:`providerOptions.endpoint`}),` overrides.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiProviderFactory`}),` — Synchronous provider factory `,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),` creating Vercel AI SDK v4 models bound to the configured endpoint.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};