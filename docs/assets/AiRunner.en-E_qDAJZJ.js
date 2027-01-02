import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiRunner - Generation & Streaming Engine`}),`
`,c.jsx(t.h1,{id:`airunner-class`,children:`AiRunner Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiRunner`}),` class is the core `,c.jsx(t.strong,{children:`Generation & Streaming Execution Engine`}),` in `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. It coordinates lazy model resolution (`,c.jsx(t.code,{children:`AiModel`}),`), pre-request hooks (such as image compression), Vercel AI SDK `,c.jsx(t.code,{children:`generateText()`}),` and `,c.jsx(t.code,{children:`streamText()`}),` calls, native SDK `,c.jsx(t.code,{children:`maxRetries`}),` and `,c.jsx(t.code,{children:`timeout`}),` forwarding, combined `,c.jsx(t.code,{children:`AbortSignal`}),` linking via `,c.jsx(t.code,{children:`linkAbortSignals`}),`, unified streaming (`,c.jsx(t.code,{children:`generateStream()`}),` / `,c.jsx(t.code,{children:`generateFullStream()`}),`), cumulative token usage tracking, and diagnostic logging (`,c.jsx(t.code,{children:`AiLogger`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Execution Pipeline`}),` — powers stateless (`,c.jsx(t.code,{children:`AiSingle`}),`) and multi-turn (`,c.jsx(t.code,{children:`AiChat`}),`) text, structured-schema, tool-calling, text-stream, and typed event-stream requests through a shared `,c.jsx(t.code,{children:`executeStream()`}),` lifecycle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Native Vercel AI SDK Retries & Timeouts`}),` — forwards normalized `,c.jsx(t.code,{children:`maxRetries`}),` and `,c.jsx(t.code,{children:`timeoutMs`}),` (as `,c.jsx(t.code,{children:`timeout`}),`) directly to Vercel AI SDK `,c.jsx(t.code,{children:`generateText()`}),` and `,c.jsx(t.code,{children:`streamText()`}),`, preserving `,c.jsx(t.code,{children:`config.options`}),` overrides non-destructively.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Linked Abort Signals & Timeout Distinction`}),` — merges `,c.jsx(t.code,{children:`config.options.abortSignal`}),` and per-call `,c.jsx(t.code,{children:`abortSignal`}),` using `,c.jsx(t.code,{children:`linkAbortSignals`}),` with automatic listener cleanup in `,c.jsx(t.code,{children:`finally`}),`, cleanly distinguishing caller cancellation (`,c.jsx(t.code,{children:`status: 'aborted'`}),`) from SDK timeouts and provider errors (`,c.jsx(t.code,{children:`status: 'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Resilient Metadata & Defensive Snapshots`}),` — collects stream metadata (`,c.jsx(t.code,{children:`finishReason`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`toolCalls`}),`, `,c.jsx(t.code,{children:`toolResults`}),`, `,c.jsx(t.code,{children:`responseMessages`}),`) concurrently via `,c.jsx(t.code,{children:`Promise.allSettled`}),`, tracks cumulative totals in `,c.jsx(t.code,{children:`getTotalUsage()`}),`, and returns defensive shallow copies from `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiRunner(
  config: AiConfig,
  model: AiModel,
  logger: AiLogger
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — Client configuration manager supplying `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, headers, and call options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: AiModel`}),` — Language model manager resolving the active `,c.jsx(t.code,{children:`LanguageModel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger: AiLogger`}),` — Diagnostic logger instance.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`result--usage-state`,children:`Result & Usage State`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive shallow copy of the most recent completed, failed, or aborted result.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns a defensive copy of cumulative token usage (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`, `,c.jsx(t.code,{children:`totalTokens`}),`, `,c.jsx(t.code,{children:`requests`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTotalUsage(usage?: Partial<AiTotalUsage>): this`}),` — Restores or overwrites cumulative token usage statistics (normalizing invalid numbers to `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`execution`,children:`Execution`}),`
`,c.jsx(t.h4,{id:`generate`,children:c.jsx(t.code,{children:`generate`})}),`
`,c.jsxs(t.p,{children:[`Executes non-streaming generation via Vercel AI SDK `,c.jsx(t.code,{children:`generateText()`}),` with native `,c.jsx(t.code,{children:`maxRetries`}),` and `,c.jsx(t.code,{children:`timeout`}),` forwarding, optional structured `,c.jsx(t.code,{children:`output`}),`, tool parameters, linked abort signals, and full status/usage/error reporting.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — Callback constructing `,c.jsx(t.code,{children:`ModelMessage[]`}),` after `,c.jsx(t.code,{children:`onBeforeRequest`}),` finishes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerGenerateOptions<TOutput> = {}`}),` — Optional `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, `,c.jsx(t.code,{children:`exitOnError`}),`, and `,c.jsx(t.code,{children:`onBeforeRequest`}),` settings.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — Structured generation result with `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`completed`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, tool steps, `,c.jsx(t.code,{children:`responseMessages`}),`, and `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await runner.generate(
  () => [{ role: 'user', content: 'Summarize clean architecture.' }],
  { system: 'Answer in two sentences.' }
)
`})}),`
`,c.jsx(t.h4,{id:`generatefullstream`,children:c.jsx(t.code,{children:`generateFullStream`})}),`
`,c.jsxs(t.p,{children:[`Executes streaming generation via Vercel AI SDK `,c.jsx(t.code,{children:`streamText()`}),` (preferring `,c.jsx(t.code,{children:`result.stream`}),` and falling back to `,c.jsx(t.code,{children:`result.fullStream`}),` / `,c.jsx(t.code,{children:`result.textStream`}),`) and yields normalized `,c.jsx(t.code,{children:`AiStreamEvent`}),` objects (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — Callback constructing `,c.jsx(t.code,{children:`ModelMessage[]`}),` after `,c.jsx(t.code,{children:`onBeforeRequest`}),` finishes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerStreamOptions = {}`}),` — Optional `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, `,c.jsx(t.code,{children:`onBeforeRequest`}),`, `,c.jsx(t.code,{children:`onStart`}),`, and `,c.jsx(t.code,{children:`onError`}),` callbacks.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — Async generator yielding typed stream events and recording the final result.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of runner.generateFullStream(() => [{ role: 'user', content: 'Solve 12 * 14' }])) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`generatestream`,children:c.jsx(t.code,{children:`generateStream`})}),`
`,c.jsxs(t.p,{children:[`Executes streaming generation via Vercel AI SDK `,c.jsx(t.code,{children:`streamText()`}),` through the unified stream lifecycle, yielding non-empty text chunks and recording final metadata in `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createMessages: () => ModelMessage[]`}),` — Callback constructing `,c.jsx(t.code,{children:`ModelMessage[]`}),` after `,c.jsx(t.code,{children:`onBeforeRequest`}),` finishes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: AiRunnerStreamOptions = {}`}),` — Optional stream execution settings and lifecycle hooks.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — Async generator yielding non-empty text deltas.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of runner.generateStream(() => [{ role: 'user', content: 'Hello!' }])) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`airunnergenerateoptions`,children:`AiRunnerGenerateOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — Optional system prompt string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: AiToolCallParams`}),` — Optional resolved tool call parameters (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: OutputInterface<TOutput>`}),` — Optional Vercel AI SDK structured output specification.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal linked with `,c.jsx(t.code,{children:`config.options.abortSignal`}),` to cancel generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError?: boolean`}),` — Whether to call `,c.jsx(t.code,{children:`process.exit(1)`}),` after unrecoverable failure in Node.js.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — Optional async hook executed once before `,c.jsx(t.code,{children:`generateText()`}),` runs.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`airunnerstreamoptions`,children:`AiRunnerStreamOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — Optional system prompt string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: AiToolCallParams`}),` — Optional resolved tool call parameters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal linked with `,c.jsx(t.code,{children:`config.options.abortSignal`}),` to cancel the stream.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBeforeRequest?: () => Promise<void>`}),` — Optional async hook executed before starting the stream.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onStart?: () => void`}),` — Optional callback invoked when `,c.jsx(t.code,{children:`streamText()`}),` begins.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onError?: (error: unknown) => void`}),` — Optional callback invoked once when the stream reports a non-abort error.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};