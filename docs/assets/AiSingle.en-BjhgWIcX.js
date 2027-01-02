import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiSingle - Main AI Client`}),`
`,c.jsx(t.h1,{id:`aisingle-class`,children:`AiSingle Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiSingle`}),` class is the `,c.jsx(t.strong,{children:`Primary Single-Request AI Client`}),` in `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`, built on top of the Vercel AI SDK (`,c.jsx(t.code,{children:`generateText`}),`, `,c.jsx(t.code,{children:`streamText`}),`, `,c.jsx(t.code,{children:`Output.object`}),`). Designed specifically for stateless one-shot generation workflows, it lazily composes `,c.jsx(t.code,{children:`AiConfig`}),`, `,c.jsx(t.code,{children:`AiLogger`}),`, `,c.jsx(t.code,{children:`AiModel`}),`, `,c.jsx(t.code,{children:`AiRunner`}),`, `,c.jsx(t.code,{children:`AiTools`}),`, `,c.jsx(t.code,{children:`AiImages`}),`, `,c.jsx(t.code,{children:`AiFiles`}),`, `,c.jsx(t.code,{children:`AiContents`}),`, and `,c.jsx(t.code,{children:`AiPrompt`}),` to support multimodal request assembly, structured JSON schema generation, multi-step tool calling (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`), automatic image compression, provider caching via `,c.jsx(t.code,{children:`AiProviders`}),`, native Vercel AI SDK retries and timeouts (`,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`), and rich status/token-usage metadata inspection.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Stateless Single-Request Execution`}),` — sends a clean one-shot request without retaining multi-turn chat history; call `,c.jsx(t.code,{children:`reset()`}),` to clear accumulated prompt and attachments while preserving the initialized model and tools.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Transparent Status, Error & Usage Metadata`}),` — `,c.jsx(t.code,{children:`generateResult()`}),`, `,c.jsx(t.code,{children:`generateObjectResult()`}),`, and `,c.jsx(t.code,{children:`getLastResult()`}),` expose `,c.jsx(t.code,{children:`{ status, completed, text, output, usage, finishReason, toolCalls, toolResults, responseMessages, error }`}),` without swallowing errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Schema-Validated Structured Output`}),` — `,c.jsx(t.code,{children:`generateObject()`}),` and `,c.jsx(t.code,{children:`generateObjectResult()`}),` guarantee typed JSON output matching Zod, Standard Schema, AI SDK `,c.jsx(t.code,{children:`Schema`}),`, or raw `,c.jsx(t.code,{children:`JSONSchema7`}),` definitions via `,c.jsx(t.code,{children:`Output.object()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tools & Multi-Step Loop (`,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`)`]}),` — manages callable tools via `,c.jsx(t.code,{children:`getTools()`}),` or constructor options, automatically applying multi-step execution (`,c.jsx(t.code,{children:`stepCountIs(5)`}),` by default when tools are active).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Native SDK Retries, Timeouts, Streaming & Compression`}),` — forwards `,c.jsx(t.code,{children:`maxRetries`}),` and `,c.jsx(t.code,{children:`timeoutMs`}),` (as `,c.jsx(t.code,{children:`timeout`}),`) natively to Vercel AI SDK `,c.jsx(t.code,{children:`generateText()`}),` and `,c.jsx(t.code,{children:`streamText()`}),`, streams text or typed events via `,c.jsx(t.code,{children:`generateStream()`}),` and `,c.jsx(t.code,{children:`generateFullStream()`}),`, and compresses queued images when `,c.jsx(t.code,{children:`compress`}),` is enabled.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiSingle(config?: AiBaseConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiBaseConfigOptions = {}`}),` — Initial AI client configuration options (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, `,c.jsx(t.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Returns the `,c.jsx(t.code,{children:`AiConfig`}),` manager for reading and updating client settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiContents`}),` text context manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiFiles`}),` file attachments manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiImages`}),` image attachments and compression manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive snapshot of the most recent generation or stream result (`,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, `,c.jsx(t.code,{children:`error`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiLogger`}),` diagnostic logger.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiModel`}),` language model manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiPrompt`}),` system prompt manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiRunner`}),` execution engine.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Lazily initializes and returns the `,c.jsx(t.code,{children:`AiTools`}),` manager for `,c.jsx(t.code,{children:`tools`}),`, `,c.jsx(t.code,{children:`toolChoice`}),`, and `,c.jsx(t.code,{children:`stopWhen`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns cumulative token usage statistics across completed requests on this client.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears all accumulated prompt, images, files, and text contents and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsx(t.h4,{id:`generate`,children:c.jsx(t.code,{children:`generate`})}),`
`,c.jsxs(t.p,{children:[`Executes a single-shot AI generation request via `,c.jsx(t.code,{children:`generateText()`}),` with native Vercel AI SDK `,c.jsx(t.code,{children:`maxRetries`}),` and `,c.jsx(t.code,{children:`timeout`}),` forwarding, and returns the generated text string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = true`}),` — Whether to terminate the Node.js process (`,c.jsx(t.code,{children:`process.exit(1)`}),`) on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — Generated response text (or `,c.jsx(t.code,{children:`''`}),` when aborted, unconfigured, or failed with `,c.jsx(t.code,{children:`exitOnError = false`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const reply = await ai.generate('Summarize the architecture.', false)
`})}),`
`,c.jsx(t.h4,{id:`generatefullstream`,children:c.jsx(t.code,{children:`generateFullStream`})}),`
`,c.jsxs(t.p,{children:[`Streams typed generation events (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`) via `,c.jsx(t.code,{children:`streamText()`}),`, forwarding configured tools and recording final metadata in `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling streaming.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — Async generator yielding typed stream events.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Compute and explain.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`generateobject`,children:c.jsx(t.code,{children:`generateObject`})}),`
`,c.jsxs(t.p,{children:[`Generates a schema-validated structured JSON object via Vercel AI SDK `,c.jsx(t.code,{children:`Output.object()`}),` and returns the parsed object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema (Zod, Standard Schema, AI SDK `,c.jsx(t.code,{children:`Schema`}),`, raw `,c.jsx(t.code,{children:`JSONSchema7`}),`, or `,c.jsx(t.code,{children:`{ schema, name?, description? }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TOutput | undefined>`}),` — Parsed structured object matching `,c.jsx(t.code,{children:`schema`}),`, or `,c.jsx(t.code,{children:`undefined`}),` on failure/abort.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const lead = await ai.generateObject<{ name: string, urgent: boolean }>(
  {
    type: 'object',
    properties: {
      name: { type: 'string' },
      urgent: { type: 'boolean' }
    },
    required: ['name', 'urgent']
  },
  'Hi, I am Alex and my server is down!'
)
`})}),`
`,c.jsx(t.h4,{id:`generateobjectresult`,children:c.jsx(t.code,{children:`generateObjectResult`})}),`
`,c.jsxs(t.p,{children:[`Generates a schema-validated structured object and returns the full `,c.jsx(t.code,{children:`AiGenerateResult<TOutput>`}),` including `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, tool metadata, and `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema or schema options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — Full structured generation result.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const objectResult = await ai.generateObjectResult<{ category: string }>(
  {
    type: 'object',
    properties: { category: { type: 'string' } },
    required: ['category']
  },
  'Where is my refund?'
)
`})}),`
`,c.jsx(t.h4,{id:`generateresult`,children:c.jsx(t.code,{children:`generateResult`})}),`
`,c.jsxs(t.p,{children:[`Executes single-shot AI generation and returns the full `,c.jsx(t.code,{children:`AiGenerateResult`}),` object containing `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, tool execution metadata, and `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult>`}),` — Structured generation result with status, metadata, and error details.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Classify this ticket.')
if (result.status === 'success') {
  console.log(result.text, result.usage?.totalTokens, result.finishReason)
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsx(t.h4,{id:`generatestream`,children:c.jsx(t.code,{children:`generateStream`})}),`
`,c.jsxs(t.p,{children:[`Streams non-empty generated text chunks incrementally for a single-shot request via `,c.jsx(t.code,{children:`streamText()`}),`, forwarding configured tools and recording final metadata in `,c.jsx(t.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling streaming.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — Async generator yielding non-empty text chunks.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('List 3 improvements.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Optional unique identifier for provider instance caching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — Provider name registered in `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Provider API key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Model identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Custom provider API base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP headers for provider requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Image compression options or toggle (`,c.jsx(t.code,{children:`true`}),` for defaults, `,c.jsx(t.code,{children:`false`}),` to disable).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxRetries?: number`}),` — Maximum number of retry attempts forwarded to Vercel AI SDK (defaults to `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Optional request timeout in milliseconds forwarded as Vercel AI SDK `,c.jsx(t.code,{children:`timeout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger?: AiLoggerOption`}),` — Logger toggle or custom handler (`,c.jsx(t.code,{children:`true`}),` by default, `,c.jsx(t.code,{children:`false`}),` to disable).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Additional Vercel AI SDK provider and generation options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — Initial registered tools available to the model.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — Initial tool selection strategy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — Initial multi-step tool loop stop condition or step count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigenerateresult`,children:`AiGenerateResult`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: AiGenerateStatus`}),` — Execution outcome (`,c.jsx(t.code,{children:`'success' | 'error' | 'aborted' | 'no-model'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`completed: boolean`}),` — Whether generation completed successfully (`,c.jsx(t.code,{children:`status === 'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — Generated response text (empty string if aborted or failed).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: TOutput`}),` — Parsed structured object when schema generation succeeds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishReason?: FinishReason`}),` — Unified reason why model generation finished.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Aggregated token usage statistics across all steps.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolCalls?: Array<TypedToolCall<ToolSet>>`}),` — Tool calls executed across all steps, when present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolResults?: Array<TypedToolResult<ToolSet>>`}),` — Tool execution results across all steps, when present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseMessages?: ModelMessage[]`}),` — Response messages generated across all steps, when present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — Captured error or abort reason when generation did not succeed.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};