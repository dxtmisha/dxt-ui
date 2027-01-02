import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiEndpoint - HTTP & SSE Backend Proxy Provider`}),`
`,c.jsx(t.h1,{id:`aiendpoint-class`,children:`AiEndpoint Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiEndpoint`}),` class is a browser-safe and SSR-safe HTTP/SSE backend proxy provider implementing the Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` contract. It routes non-streaming (`,c.jsx(t.code,{children:`generateText()`}),`) and streaming (`,c.jsx(t.code,{children:`streamText()`}),`) requests through a custom application backend endpoint (such as `,c.jsx(t.code,{children:`/api/chat`}),`) so provider API keys and private prompts never leak into browser bundles.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Browser & SSR Safe`}),` — built strictly on standard `,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`ReadableStream`}),`, and `,c.jsx(t.code,{children:`TextDecoder`}),` with zero Node.js or DOM globals.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Vercel AI SDK v4 Contract`}),` — produces `,c.jsx(t.code,{children:`LanguageModel`}),` instances supporting both `,c.jsx(t.code,{children:`doGenerate()`}),` (JSON / `,c.jsx(t.code,{children:`+json`}),` / plain text) and `,c.jsx(t.code,{children:`doStream()`}),` (SSE / chunked text / JSON fallback).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Header & Option Merging`}),` — resolves `,c.jsx(t.code,{children:`endpoint`}),` / `,c.jsx(t.code,{children:`providerOptions.endpoint`}),` / `,c.jsx(t.code,{children:`baseURL`}),` non-destructively, deduplicates HTTP headers case-insensitively, and filters forbidden prototype keys.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clean Stream Cancellation`}),` — marks `,c.jsx(t.code,{children:`AiStreamWriter`}),` closed and cancels/releases the upstream body reader on consumer abort without `,c.jsx(t.code,{children:`ERR_INVALID_STATE`}),` errors or truncated SSE frame parsing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Customizable Protocol Hooks`}),` — supports custom `,c.jsx(t.code,{children:`fetch`}),`, `,c.jsx(t.code,{children:`buildBody`}),`, `,c.jsx(t.code,{children:`parseResponse`}),`, and `,c.jsx(t.code,{children:`parseSseEvent`}),` hooks via `,c.jsx(t.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiEndpoint(config?: AiConfigOptions & AiEndpointOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfigOptions & AiEndpointOptions = {}`}),` — client configuration and endpoint overrides (supports nested `,c.jsx(t.code,{children:`options.providerOptions.endpoint`}),` and `,c.jsx(t.code,{children:`baseURL`}),` fallback).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`parser--model-factory`,children:`Parser & Model Factory`}),`
`,c.jsx(t.h4,{id:`getparser`,children:c.jsx(t.code,{children:`getParser`})}),`
`,c.jsxs(t.p,{children:[`Lazily initializes and returns the `,c.jsx(t.code,{children:`AiEndpointParser`}),` instance bound to the endpoint's `,c.jsx(t.code,{children:`parseResponse`}),` and `,c.jsx(t.code,{children:`parseSseEvent`}),` hooks.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiEndpointParser`}),` — cached endpoint response and SSE parser instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
const parser = endpoint.getParser()
`})}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Returns a Vercel AI SDK provider factory function (`,c.jsx(t.code,{children:`AiProviderFactory`}),`) that creates `,c.jsx(t.code,{children:`LanguageModel`}),` instances bound to this endpoint.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiProviderFactory`}),` — callable provider factory `,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  credentials: 'include'
})
const provider = endpoint.createFactory()
const model = provider('support-bot')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Creates a Vercel AI SDK v4 compatible `,c.jsx(t.code,{children:`LanguageModel`}),` (`,c.jsx(t.code,{children:`AiCliLanguageModel`}),`) bound to the specified model identifier, defaulting to `,c.jsx(t.code,{children:`'default'`}),` when omitted or blank.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string = ''`}),` — target model identifier (falls back to `,c.jsx(t.code,{children:`'default'`}),` if empty or whitespace-only).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 language model implementing `,c.jsx(t.code,{children:`doGenerate()`}),` and `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  headers: { 'x-csrf': 'token-1' }
})
const model = endpoint.createModel('chat-v1')
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiendpointoptions`,children:c.jsx(t.code,{children:`AiEndpointOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endpoint?: string`}),` — backend endpoint URL (falls back to `,c.jsx(t.code,{children:`options.providerOptions.endpoint.endpoint`}),`, then `,c.jsx(t.code,{children:`AiConfigOptions.baseURL`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — HTTP method (defaults to `,c.jsx(t.code,{children:`'POST'`}),`; body is omitted for `,c.jsx(t.code,{children:`'GET'`}),` and `,c.jsx(t.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`credentials?: RequestCredentials`}),` — `,c.jsx(t.code,{children:`fetch`}),` credentials mode (e.g., `,c.jsx(t.code,{children:`'include'`}),` for session cookies).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — additional HTTP headers merged case-insensitively with defaults and call-level headers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fetch?: typeof fetch`}),` — custom `,c.jsx(t.code,{children:`fetch`}),` implementation for SSR, middleware, or unit testing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — custom request payload transformer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — custom non-streaming / JSON fallback response parser.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — custom SSE event parser.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiendpointrequestpayload`,children:c.jsx(t.code,{children:`AiEndpointRequestPayload`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — resolved model identifier (`,c.jsx(t.code,{children:`'default'`}),` if omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stream: boolean`}),` — `,c.jsx(t.code,{children:`true`}),` for `,c.jsx(t.code,{children:`doStream()`}),`, `,c.jsx(t.code,{children:`false`}),` for `,c.jsx(t.code,{children:`doGenerate()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: unknown[]`}),` — serialized prompt messages in Vercel AI SDK v4 format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Record<string, unknown>`}),` — defined call-level generation settings (excluding `,c.jsx(t.code,{children:`abortSignal`}),` and `,c.jsx(t.code,{children:`headers`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};