import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiRunner - Generation & Streaming Engine`}),`
`,c.jsx(n.h1,{id:`airunner-class`,children:`AiRunner Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiRunner`}),` class is the core `,c.jsx(n.strong,{children:`Generation & Streaming Execution Engine`}),` in `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. It coordinates lazy model resolution (`,c.jsx(n.code,{children:`AiModel`}),`), pre-request hooks (such as image compression), Vercel AI SDK `,c.jsx(n.code,{children:`generateText()`}),` and `,c.jsx(n.code,{children:`streamText()`}),` calls, native SDK `,c.jsx(n.code,{children:`maxRetries`}),` and `,c.jsx(n.code,{children:`timeout`}),` forwarding, combined `,c.jsx(n.code,{children:`AbortSignal`}),` linking via `,c.jsx(n.code,{children:`linkAbortSignals`}),`, unified streaming (`,c.jsx(n.code,{children:`generateStream()`}),` / `,c.jsx(n.code,{children:`generateFullStream()`}),`), cumulative token usage tracking, and diagnostic logging (`,c.jsx(n.code,{children:`AiLogger`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Execution Pipeline`}),` — powers stateless (`,c.jsx(n.code,{children:`AiSingle`}),`) and multi-turn (`,c.jsx(n.code,{children:`AiChat`}),`) text, structured-schema, tool-calling, text-stream, and typed event-stream requests through a shared `,c.jsx(n.code,{children:`executeStream()`}),` lifecycle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Native Vercel AI SDK Retries & Timeouts`}),` — forwards normalized `,c.jsx(n.code,{children:`maxRetries`}),` and `,c.jsx(n.code,{children:`timeoutMs`}),` (as `,c.jsx(n.code,{children:`timeout`}),`) directly to Vercel AI SDK `,c.jsx(n.code,{children:`generateText()`}),` and `,c.jsx(n.code,{children:`streamText()`}),`, preserving `,c.jsx(n.code,{children:`config.options`}),` overrides non-destructively.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Linked Abort Signals & Timeout Distinction`}),` — merges `,c.jsx(n.code,{children:`config.options.abortSignal`}),` and per-call `,c.jsx(n.code,{children:`abortSignal`}),` using `,c.jsx(n.code,{children:`linkAbortSignals`}),` with automatic listener cleanup in `,c.jsx(n.code,{children:`finally`}),`, cleanly distinguishing caller cancellation (`,c.jsx(n.code,{children:`status: 'aborted'`}),`) from SDK timeouts and provider errors (`,c.jsx(n.code,{children:`status: 'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Resilient Metadata & Defensive Snapshots`}),` — collects stream metadata (`,c.jsx(n.code,{children:`finishReason`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`toolCalls`}),`, `,c.jsx(n.code,{children:`toolResults`}),`, `,c.jsx(n.code,{children:`responseMessages`}),`) concurrently via `,c.jsx(n.code,{children:`Promise.allSettled`}),`, tracks cumulative totals in `,c.jsx(n.code,{children:`getTotalUsage()`}),`, and returns defensive shallow copies from `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiRunner(
  config: AiConfig,
  model: AiModel,
  logger: AiLogger
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — Client configuration manager supplying `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, headers, and call options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: AiModel`}),` — Language model manager resolving the active `,c.jsx(n.code,{children:`LanguageModel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger: AiLogger`}),` — Diagnostic logger instance.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`result--usage-state`,children:`Result & Usage State`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive shallow copy of the most recent completed, failed, or aborted result.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns a defensive copy of cumulative token usage (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`, `,c.jsx(n.code,{children:`totalTokens`}),`, `,c.jsx(n.code,{children:`requests`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTotalUsage(usage?: Partial<AiTotalUsage>): this`}),` — Restores or overwrites cumulative token usage statistics (normalizing invalid numbers to `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`execution`,children:`Execution`}),`
`,c.jsx(n.h4,{id:`generate`,children:c.jsx(n.code,{children:`generate`})}),`
`,c.jsxs(n.p,{children:[`Executes non-streaming generation via Vercel AI SDK `,c.jsx(n.code,{children:`generateText()`}),` with native `,c.jsx(n.code,{children:`maxRetries`}),` and `,c.jsx(n.code,{children:`timeout`}),` forwarding, optional structured `,c.jsx(n.code,{children:`output`}),`, tool parameters, linked abort signals, and full status/usage/error reporting.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — Callback constructing `,c.jsx(n.code,{children:`ModelMessage[]`}),` after `,c.jsx(n.code,{children:`onBeforeRequest`}),` finishes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerGenerateOptions<TOutput> = {}`}),` — Optional `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, `,c.jsx(n.code,{children:`exitOnError`}),`, and `,c.jsx(n.code,{children:`onBeforeRequest`}),` settings.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — Structured generation result with `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`completed`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, tool steps, `,c.jsx(n.code,{children:`responseMessages`}),`, and `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await runner.generate(
  () => [{ role: 'user', content: 'Summarize clean architecture.' }],
  { system: 'Answer in two sentences.' }
)
`})}),`
`,c.jsx(n.h4,{id:`generatefullstream`,children:c.jsx(n.code,{children:`generateFullStream`})}),`
`,c.jsxs(n.p,{children:[`Executes streaming generation via Vercel AI SDK `,c.jsx(n.code,{children:`streamText()`}),` (preferring `,c.jsx(n.code,{children:`result.stream`}),` and falling back to `,c.jsx(n.code,{children:`result.fullStream`}),` / `,c.jsx(n.code,{children:`result.textStream`}),`) and yields normalized `,c.jsx(n.code,{children:`AiStreamEvent`}),` objects (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — Callback constructing `,c.jsx(n.code,{children:`ModelMessage[]`}),` after `,c.jsx(n.code,{children:`onBeforeRequest`}),` finishes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerStreamOptions = {}`}),` — Optional `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, `,c.jsx(n.code,{children:`onBeforeRequest`}),`, `,c.jsx(n.code,{children:`onStart`}),`, and `,c.jsx(n.code,{children:`onError`}),` callbacks.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — Async generator yielding typed stream events and recording the final result.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'Solve 12 * 14' }])) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`generatestream`,children:c.jsx(n.code,{children:`generateStream`})}),`
`,c.jsxs(n.p,{children:[`Executes streaming generation via Vercel AI SDK `,c.jsx(n.code,{children:`streamText()`}),` through the unified stream lifecycle, yielding non-empty text chunks and recording final metadata in `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createMessages: () => ModelMessage[]`}),` — Callback constructing `,c.jsx(n.code,{children:`ModelMessage[]`}),` after `,c.jsx(n.code,{children:`onBeforeRequest`}),` finishes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: AiRunnerStreamOptions = {}`}),` — Optional stream execution settings and lifecycle hooks.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — Async generator yielding non-empty text deltas.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'Hello!' }])) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`airunnergenerateoptions`,children:`AiRunnerGenerateOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — Optional system prompt string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: AiToolCallParams`}),` — Optional resolved tool call parameters (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: OutputInterface<TOutput>`}),` — Optional Vercel AI SDK structured output specification.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal linked with `,c.jsx(n.code,{children:`config.options.abortSignal`}),` to cancel generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError?: boolean`}),` — Whether to call `,c.jsx(n.code,{children:`process.exit(1)`}),` after unrecoverable failure in Node.js.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — Optional async hook executed once before `,c.jsx(n.code,{children:`generateText()`}),` runs.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`airunnerstreamoptions`,children:`AiRunnerStreamOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — Optional system prompt string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: AiToolCallParams`}),` — Optional resolved tool call parameters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal linked with `,c.jsx(n.code,{children:`config.options.abortSignal`}),` to cancel the stream.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — Optional async hook executed before starting the stream.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onStart?: () => void`}),` — Optional callback invoked when `,c.jsx(n.code,{children:`streamText()`}),` begins.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onError?: (error: unknown) => void`}),` — Optional callback invoked once when the stream reports a non-abort error.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};