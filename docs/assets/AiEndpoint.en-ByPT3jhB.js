import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiEndpoint - HTTP & SSE Backend Proxy Provider`}),`
`,c.jsx(n.h1,{id:`aiendpoint-class`,children:`AiEndpoint Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiEndpoint`}),` class is a browser-safe and SSR-safe HTTP/SSE backend proxy provider implementing the Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` contract. It routes non-streaming (`,c.jsx(n.code,{children:`generateText()`}),`) and streaming (`,c.jsx(n.code,{children:`streamText()`}),`) requests through a custom application backend endpoint (such as `,c.jsx(n.code,{children:`/api/chat`}),`) so provider API keys and private prompts never leak into browser bundles.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Browser & SSR Safe`}),` — built strictly on standard `,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`ReadableStream`}),`, and `,c.jsx(n.code,{children:`TextDecoder`}),` with zero Node.js or DOM globals.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Vercel AI SDK v4 Contract`}),` — produces `,c.jsx(n.code,{children:`LanguageModel`}),` instances supporting both `,c.jsx(n.code,{children:`doGenerate()`}),` (JSON / `,c.jsx(n.code,{children:`+json`}),` / plain text) and `,c.jsx(n.code,{children:`doStream()`}),` (SSE / chunked text / JSON fallback).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Header & Option Merging`}),` — resolves `,c.jsx(n.code,{children:`endpoint`}),` / `,c.jsx(n.code,{children:`providerOptions.endpoint`}),` / `,c.jsx(n.code,{children:`baseURL`}),` non-destructively, deduplicates HTTP headers case-insensitively, and filters forbidden prototype keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clean Stream Cancellation`}),` — marks `,c.jsx(n.code,{children:`AiStreamWriter`}),` closed and cancels/releases the upstream body reader on consumer abort without `,c.jsx(n.code,{children:`ERR_INVALID_STATE`}),` errors or truncated SSE frame parsing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Customizable Protocol Hooks`}),` — supports custom `,c.jsx(n.code,{children:`fetch`}),`, `,c.jsx(n.code,{children:`buildBody`}),`, `,c.jsx(n.code,{children:`parseResponse`}),`, and `,c.jsx(n.code,{children:`parseSseEvent`}),` hooks via `,c.jsx(n.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiEndpoint(config?: AiConfigOptions & AiEndpointOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfigOptions & AiEndpointOptions = {}`}),` — client configuration and endpoint overrides (supports nested `,c.jsx(n.code,{children:`options.providerOptions.endpoint`}),` and `,c.jsx(n.code,{children:`baseURL`}),` fallback).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`parser--model-factory`,children:`Parser & Model Factory`}),`
`,c.jsx(n.h4,{id:`getparser`,children:c.jsx(n.code,{children:`getParser`})}),`
`,c.jsxs(n.p,{children:[`Lazily initializes and returns the `,c.jsx(n.code,{children:`AiEndpointParser`}),` instance bound to the endpoint's `,c.jsx(n.code,{children:`parseResponse`}),` and `,c.jsx(n.code,{children:`parseSseEvent`}),` hooks.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiEndpointParser`}),` — cached endpoint response and SSE parser instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({ endpoint: '/api/chat' })
const parser = endpoint.getParser()
`})}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Returns a Vercel AI SDK provider factory function (`,c.jsx(n.code,{children:`AiProviderFactory`}),`) that creates `,c.jsx(n.code,{children:`LanguageModel`}),` instances bound to this endpoint.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiProviderFactory`}),` — callable provider factory `,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  credentials: 'include'
})
const provider = endpoint.createFactory()
const model = provider('support-bot')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Creates a Vercel AI SDK v4 compatible `,c.jsx(n.code,{children:`LanguageModel`}),` (`,c.jsx(n.code,{children:`AiCliLanguageModel`}),`) bound to the specified model identifier, defaulting to `,c.jsx(n.code,{children:`'default'`}),` when omitted or blank.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string = ''`}),` — target model identifier (falls back to `,c.jsx(n.code,{children:`'default'`}),` if empty or whitespace-only).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — Vercel AI SDK v4 language model implementing `,c.jsx(n.code,{children:`doGenerate()`}),` and `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const endpoint = new AiEndpoint({
  endpoint: '/api/chat',
  headers: { 'x-csrf': 'token-1' }
})
const model = endpoint.createModel('chat-v1')
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiendpointoptions`,children:c.jsx(n.code,{children:`AiEndpointOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`endpoint?: string`}),` — backend endpoint URL (falls back to `,c.jsx(n.code,{children:`options.providerOptions.endpoint.endpoint`}),`, then `,c.jsx(n.code,{children:`AiConfigOptions.baseURL`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — HTTP method (defaults to `,c.jsx(n.code,{children:`'POST'`}),`; body is omitted for `,c.jsx(n.code,{children:`'GET'`}),` and `,c.jsx(n.code,{children:`'HEAD'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`credentials?: RequestCredentials`}),` — `,c.jsx(n.code,{children:`fetch`}),` credentials mode (e.g., `,c.jsx(n.code,{children:`'include'`}),` for session cookies).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — additional HTTP headers merged case-insensitively with defaults and call-level headers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fetch?: typeof fetch`}),` — custom `,c.jsx(n.code,{children:`fetch`}),` implementation for SSR, middleware, or unit testing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`buildBody?: (payload: AiEndpointRequestPayload) => unknown`}),` — custom request payload transformer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseResponse?: (data: unknown) => AiEndpointResponsePayload`}),` — custom non-streaming / JSON fallback response parser.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined`}),` — custom SSE event parser.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiendpointrequestpayload`,children:c.jsx(n.code,{children:`AiEndpointRequestPayload`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — resolved model identifier (`,c.jsx(n.code,{children:`'default'`}),` if omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stream: boolean`}),` — `,c.jsx(n.code,{children:`true`}),` for `,c.jsx(n.code,{children:`doStream()`}),`, `,c.jsx(n.code,{children:`false`}),` for `,c.jsx(n.code,{children:`doGenerate()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: unknown[]`}),` — serialized prompt messages in Vercel AI SDK v4 format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Record<string, unknown>`}),` — defined call-level generation settings (excluding `,c.jsx(n.code,{children:`abortSignal`}),` and `,c.jsx(n.code,{children:`headers`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};