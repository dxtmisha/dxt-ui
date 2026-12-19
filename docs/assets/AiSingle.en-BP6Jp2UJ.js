import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiSingle - Main AI Client`}),`
`,c.jsx(n.h1,{id:`aisingle-class`,children:`AiSingle Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiSingle`}),` class is the `,c.jsx(n.strong,{children:`Primary Single-Request AI Client`}),` in `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`, built on top of the Vercel AI SDK (`,c.jsx(n.code,{children:`generateText`}),`, `,c.jsx(n.code,{children:`streamText`}),`, `,c.jsx(n.code,{children:`Output.object`}),`). Designed specifically for stateless one-shot generation workflows, it lazily composes `,c.jsx(n.code,{children:`AiConfig`}),`, `,c.jsx(n.code,{children:`AiLogger`}),`, `,c.jsx(n.code,{children:`AiModel`}),`, `,c.jsx(n.code,{children:`AiRunner`}),`, `,c.jsx(n.code,{children:`AiTools`}),`, `,c.jsx(n.code,{children:`AiImages`}),`, `,c.jsx(n.code,{children:`AiFiles`}),`, `,c.jsx(n.code,{children:`AiContents`}),`, and `,c.jsx(n.code,{children:`AiPrompt`}),` to support multimodal request assembly, structured JSON schema generation, multi-step tool calling (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`), automatic image compression, provider caching via `,c.jsx(n.code,{children:`AiProviders`}),`, native Vercel AI SDK retries and timeouts (`,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`), and rich status/token-usage metadata inspection.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Stateless Single-Request Execution`}),` — sends a clean one-shot request without retaining multi-turn chat history; call `,c.jsx(n.code,{children:`reset()`}),` to clear accumulated prompt and attachments while preserving the initialized model and tools.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Transparent Status, Error & Usage Metadata`}),` — `,c.jsx(n.code,{children:`generateResult()`}),`, `,c.jsx(n.code,{children:`generateObjectResult()`}),`, and `,c.jsx(n.code,{children:`getLastResult()`}),` expose `,c.jsx(n.code,{children:`{ status, completed, text, output, usage, finishReason, toolCalls, toolResults, responseMessages, error }`}),` without swallowing errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Schema-Validated Structured Output`}),` — `,c.jsx(n.code,{children:`generateObject()`}),` and `,c.jsx(n.code,{children:`generateObjectResult()`}),` guarantee typed JSON output matching Zod, Standard Schema, AI SDK `,c.jsx(n.code,{children:`Schema`}),`, or raw `,c.jsx(n.code,{children:`JSONSchema7`}),` definitions via `,c.jsx(n.code,{children:`Output.object()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tools & Multi-Step Loop (`,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`)`]}),` — manages callable tools via `,c.jsx(n.code,{children:`getTools()`}),` or constructor options, automatically applying multi-step execution (`,c.jsx(n.code,{children:`stepCountIs(5)`}),` by default when tools are active).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Native SDK Retries, Timeouts, Streaming & Compression`}),` — forwards `,c.jsx(n.code,{children:`maxRetries`}),` and `,c.jsx(n.code,{children:`timeoutMs`}),` (as `,c.jsx(n.code,{children:`timeout`}),`) natively to Vercel AI SDK `,c.jsx(n.code,{children:`generateText()`}),` and `,c.jsx(n.code,{children:`streamText()`}),`, streams text or typed events via `,c.jsx(n.code,{children:`generateStream()`}),` and `,c.jsx(n.code,{children:`generateFullStream()`}),`, and compresses queued images when `,c.jsx(n.code,{children:`compress`}),` is enabled.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiSingle(config?: AiBaseConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiBaseConfigOptions = {}`}),` — Initial AI client configuration options (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, `,c.jsx(n.code,{children:`stopWhen`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`manager-accessors`,children:`Manager Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Returns the `,c.jsx(n.code,{children:`AiConfig`}),` manager for reading and updating client settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiContents`}),` text context manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiFiles`}),` file attachments manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiImages`}),` image attachments and compression manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive snapshot of the most recent generation or stream result (`,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, `,c.jsx(n.code,{children:`error`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiLogger`}),` diagnostic logger.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiModel`}),` language model manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiPrompt`}),` system prompt manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiRunner`}),` execution engine.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Lazily initializes and returns the `,c.jsx(n.code,{children:`AiTools`}),` manager for `,c.jsx(n.code,{children:`tools`}),`, `,c.jsx(n.code,{children:`toolChoice`}),`, and `,c.jsx(n.code,{children:`stopWhen`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns cumulative token usage statistics across completed requests on this client.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears all accumulated prompt, images, files, and text contents and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generation`,children:`Generation`}),`
`,c.jsx(n.h4,{id:`generate`,children:c.jsx(n.code,{children:`generate`})}),`
`,c.jsxs(n.p,{children:[`Executes a single-shot AI generation request via `,c.jsx(n.code,{children:`generateText()`}),` with native Vercel AI SDK `,c.jsx(n.code,{children:`maxRetries`}),` and `,c.jsx(n.code,{children:`timeout`}),` forwarding, and returns the generated text string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = true`}),` — Whether to terminate the Node.js process (`,c.jsx(n.code,{children:`process.exit(1)`}),`) on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — Generated response text (or `,c.jsx(n.code,{children:`''`}),` when aborted, unconfigured, or failed with `,c.jsx(n.code,{children:`exitOnError = false`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const reply = await ai.generate('Summarize the architecture.', false)
`})}),`
`,c.jsx(n.h4,{id:`generatefullstream`,children:c.jsx(n.code,{children:`generateFullStream`})}),`
`,c.jsxs(n.p,{children:[`Streams typed generation events (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`) via `,c.jsx(n.code,{children:`streamText()`}),`, forwarding configured tools and recording final metadata in `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling streaming.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — Async generator yielding typed stream events.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Compute and explain.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`generateobject`,children:c.jsx(n.code,{children:`generateObject`})}),`
`,c.jsxs(n.p,{children:[`Generates a schema-validated structured JSON object via Vercel AI SDK `,c.jsx(n.code,{children:`Output.object()`}),` and returns the parsed object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema (Zod, Standard Schema, AI SDK `,c.jsx(n.code,{children:`Schema`}),`, raw `,c.jsx(n.code,{children:`JSONSchema7`}),`, or `,c.jsx(n.code,{children:`{ schema, name?, description? }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TOutput | undefined>`}),` — Parsed structured object matching `,c.jsx(n.code,{children:`schema`}),`, or `,c.jsx(n.code,{children:`undefined`}),` on failure/abort.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const lead = await ai.generateObject<{ name: string, urgent: boolean }>(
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
`,c.jsx(n.h4,{id:`generateobjectresult`,children:c.jsx(n.code,{children:`generateObjectResult`})}),`
`,c.jsxs(n.p,{children:[`Generates a schema-validated structured object and returns the full `,c.jsx(n.code,{children:`AiGenerateResult<TOutput>`}),` including `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, tool metadata, and `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema or schema options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — Full structured generation result.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const objectResult = await ai.generateObjectResult<{ category: string }>(
  {
    type: 'object',
    properties: { category: { type: 'string' } },
    required: ['category']
  },
  'Where is my refund?'
)
`})}),`
`,c.jsx(n.h4,{id:`generateresult`,children:c.jsx(n.code,{children:`generateResult`})}),`
`,c.jsxs(n.p,{children:[`Executes single-shot AI generation and returns the full `,c.jsx(n.code,{children:`AiGenerateResult`}),` object containing `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, tool execution metadata, and `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling generation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult>`}),` — Structured generation result with status, metadata, and error details.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Classify this ticket.')
if (result.status === 'success') {
  console.log(result.text, result.usage?.totalTokens, result.finishReason)
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsx(n.h4,{id:`generatestream`,children:c.jsx(n.code,{children:`generateStream`})}),`
`,c.jsxs(n.p,{children:[`Streams non-empty generated text chunks incrementally for a single-shot request via `,c.jsx(n.code,{children:`streamText()`}),`, forwarding configured tools and recording final metadata in `,c.jsx(n.code,{children:`getLastResult()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user input string (optional when context or attachments are already populated via managers).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal cancelling streaming.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — Async generator yielding non-empty text chunks.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('List 3 improvements.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aibaseconfigoptions`,children:`AiBaseConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Optional unique identifier for provider instance caching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — Provider name registered in `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Provider API key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Model identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Custom provider API base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Custom HTTP headers for provider requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Image compression options or toggle (`,c.jsx(n.code,{children:`true`}),` for defaults, `,c.jsx(n.code,{children:`false`}),` to disable).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxRetries?: number`}),` — Maximum number of retry attempts forwarded to Vercel AI SDK (defaults to `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Optional request timeout in milliseconds forwarded as Vercel AI SDK `,c.jsx(n.code,{children:`timeout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger?: AiLoggerOption`}),` — Logger toggle or custom handler (`,c.jsx(n.code,{children:`true`}),` by default, `,c.jsx(n.code,{children:`false`}),` to disable).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Additional Vercel AI SDK provider and generation options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — Initial registered tools available to the model.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — Initial tool selection strategy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — Initial multi-step tool loop stop condition or step count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigenerateresult`,children:`AiGenerateResult`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: AiGenerateStatus`}),` — Execution outcome (`,c.jsx(n.code,{children:`'success' | 'error' | 'aborted' | 'no-model'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`completed: boolean`}),` — Whether generation completed successfully (`,c.jsx(n.code,{children:`status === 'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — Generated response text (empty string if aborted or failed).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: TOutput`}),` — Parsed structured object when schema generation succeeds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishReason?: FinishReason`}),` — Unified reason why model generation finished.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Aggregated token usage statistics across all steps.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolCalls?: Array<TypedToolCall<ToolSet>>`}),` — Tool calls executed across all steps, when present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolResults?: Array<TypedToolResult<ToolSet>>`}),` — Tool execution results across all steps, when present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseMessages?: ModelMessage[]`}),` — Response messages generated across all steps, when present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — Captured error or abort reason when generation did not succeed.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};