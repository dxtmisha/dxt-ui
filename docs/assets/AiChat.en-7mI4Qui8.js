import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiChat - Multi-Turn Chat Client`}),`
`,c.jsx(t.h1,{id:`aichat-class`,children:`AiChat Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiChat`}),` class is the `,c.jsx(t.strong,{children:`Stateful Multi-Turn AI Chat Client`}),` in `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`. Extending `,c.jsx(t.code,{children:`AiBase`}),` with `,c.jsx(t.code,{children:`AiMessages`}),` conversation history management and `,c.jsx(t.code,{children:`AiChatLifecycle`}),` status/concurrency/abort coordination, it delivers transactional turn commits, schema-validated structured outputs, multi-step and client-side tool-calling history preservation, message editing and branching, regeneration, four concurrency policies (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, `,c.jsx(t.code,{children:`'allow'`}),`), headless UI lifecycle callbacks, partial-on-abort persistence, request cancellation (`,c.jsx(t.code,{children:`abort()`}),`), and lossless JSON session serialization (`,c.jsx(t.code,{children:`toJSON()`}),` / `,c.jsx(t.code,{children:`fromJSON()`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Transactional Multi-Turn History`}),` — appends user and assistant turns (including tool-call and tool-result steps) to `,c.jsx(t.code,{children:`AiMessages`}),` and clears per-turn attachments only upon successful completion (or partial abort when `,c.jsx(t.code,{children:`commitPartialOnAbort`}),` is enabled).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Regeneration & Branch Editing`}),` — `,c.jsx(t.code,{children:`regenerate*()`}),` and `,c.jsx(t.code,{children:`editMessage*()`}),` atomically rewrite or replace history from a target turn without corrupting existing messages if the request fails or is cancelled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Configurable Concurrency Control`}),` — supports `,c.jsx(t.code,{children:`'reject'`}),` (default), `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` (FIFO execution), and `,c.jsx(t.code,{children:`'allow'`}),` for overlapping chat actions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Framework-Agnostic Lifecycle Hooks & Serialization`}),` — notifies `,c.jsx(t.code,{children:`AiChatCallbacks`}),` (`,c.jsx(t.code,{children:`onMessagesChange`}),`, `,c.jsx(t.code,{children:`onStatusChange`}),`, `,c.jsx(t.code,{children:`onToolCall`}),`, `,c.jsx(t.code,{children:`onToolResult`}),`, `,c.jsx(t.code,{children:`onFinish`}),`, `,c.jsx(t.code,{children:`onError`}),`) and serializes complete chat sessions via `,c.jsx(t.code,{children:`toJSON()`}),` and `,c.jsx(t.code,{children:`fromJSON()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiChat(config?: AiChatConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiChatConfigOptions = {}`}),` — Initial client, tool, history (`,c.jsx(t.code,{children:`messages`}),`, `,c.jsx(t.code,{children:`maxMessages`}),`, `,c.jsx(t.code,{children:`trimToUserStart`}),`), `,c.jsx(t.code,{children:`concurrency`}),`, `,c.jsx(t.code,{children:`commitPartialOnAbort`}),`, and `,c.jsx(t.code,{children:`callbacks`}),` options.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state--manager-accessors`,children:`State & Manager Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCommitPartialOnAbort(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when partial streamed text is committed to history on abort.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGenerating(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when at least one chat generation or stream is currently active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCallbacks(): AiChatCallbacks`}),` — Returns a shallow copy of registered lifecycle callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Returns the active concurrency policy (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, or `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiConfig`}),` — Returns the inherited `,c.jsx(t.code,{children:`AiConfig`}),` configuration manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): AiContents`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiContents`}),` static text manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFiles(): AiFiles`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiFiles`}),` file attachments manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImages`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiImages`}),` image attachments manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive copy of the most recent generation or stream result.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLifecycle(): AiChatLifecycle`}),` — Returns the `,c.jsx(t.code,{children:`AiChatLifecycle`}),` manager controlling status, concurrency slots, and active abort controllers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLogger`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiLogger`}),` diagnostic logger.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessages(): AiMessages`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiMessages`}),` conversation history manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): AiModel`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiModel`}),` language model manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiPrompt`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiPrompt`}),` system prompt manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRunner(): AiRunner`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiRunner`}),` execution engine.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): AiChatStatus`}),` — Returns the current chat lifecycle status (`,c.jsx(t.code,{children:`'idle'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'streaming'`}),`, or `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTools(): AiTools`}),` — Lazily creates and returns the `,c.jsx(t.code,{children:`AiTools`}),` tool manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns cumulative token usage statistics across completed requests.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-lifecycle--session-serialization`,children:`Configuration, Lifecycle & Session Serialization`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbacks(callbacks?: AiChatCallbacks): this`}),` — Replaces registered lifecycle callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommitPartialOnAbort(commitPartialOnAbort: boolean): this`}),` — Enables or disables committing partial streamed text when aborted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Updates the concurrency policy for overlapping requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears system prompt, per-turn attachments, and conversation message history.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetMessages(): this`}),` — Clears only conversation message history while preserving system prompt, tools, and configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(reason?: unknown): this`}),` — Cancels all currently active `,c.jsx(t.code,{children:`send*()`}),`, `,c.jsx(t.code,{children:`regenerate*()`}),`, and `,c.jsx(t.code,{children:`editMessage*()`}),` requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): AiChatSnapshot`}),` — Exports system prompt, message entries with metadata, history limits, and cumulative token usage as a JSON-serializable snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fromJSON(snapshot: AiChatSnapshot): this`}),` — Restores session history, system prompt, and cumulative token usage (clearing stale prompt/usage when omitted in `,c.jsx(t.code,{children:`snapshot`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sending-messages`,children:`Sending Messages`}),`
`,c.jsx(t.h4,{id:`send`,children:c.jsx(t.code,{children:`send`})}),`
`,c.jsxs(t.p,{children:[`Sends a user message, commits the user/assistant turn to `,c.jsx(t.code,{children:`AiMessages`}),` on success, clears per-turn attachments, and returns the assistant reply string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user message text (optional when attachments/contents are queued).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — Assistant response text (or `,c.jsx(t.code,{children:`''`}),` on failure/abort).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const answer = await chat.send('Explain TypeScript conditional types.')
`})}),`
`,c.jsx(t.h4,{id:`sendresult`,children:c.jsx(t.code,{children:`sendResult`})}),`
`,c.jsxs(t.p,{children:[`Sends a user message and returns the full `,c.jsx(t.code,{children:`AiGenerateResult`}),` (`,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`finishReason`}),`, tool steps, and `,c.jsx(t.code,{children:`error`}),`), committing the turn on success.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult>`}),` — Full structured generation result.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const turn = await chat.sendResult('Check inventory for SKU-10.')
`})}),`
`,c.jsx(t.h4,{id:`sendobject`,children:c.jsx(t.code,{children:`sendObject`})}),`
`,c.jsxs(t.p,{children:[`Sends a user message, generates a schema-validated JSON object via `,c.jsx(t.code,{children:`Output.object()`}),`, commits the turn on success, and returns the parsed object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema (Zod, Standard Schema, AI SDK `,c.jsx(t.code,{children:`Schema`}),`, `,c.jsx(t.code,{children:`JSONSchema7`}),`, or `,c.jsx(t.code,{children:`AiSchemaOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TOutput | undefined>`}),` — Parsed object matching `,c.jsx(t.code,{children:`schema`}),`, or `,c.jsx(t.code,{children:`undefined`}),` on error/abort.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const summary = await chat.sendObject<{ action: string }>(
  {
    type: 'object',
    properties: { action: { type: 'string' } },
    required: ['action']
  },
  'Recommend next step.'
)
`})}),`
`,c.jsx(t.h4,{id:`sendobjectresult`,children:c.jsx(t.code,{children:`sendObjectResult`})}),`
`,c.jsxs(t.p,{children:[`Sends a user message, generates a schema-validated JSON object, commits the turn on success, and returns the full `,c.jsx(t.code,{children:`AiGenerateResult<TOutput>`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema or schema options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — Full structured generation result including `,c.jsx(t.code,{children:`output`}),` and `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await chat.sendObjectResult<{ approved: boolean }>(
  {
    type: 'object',
    properties: { approved: { type: 'boolean' } },
    required: ['approved']
  },
  'Approve deployment?'
)
`})}),`
`,c.jsx(t.h4,{id:`sendstream`,children:c.jsx(t.code,{children:`sendStream`})}),`
`,c.jsx(t.p,{children:`Streams assistant response chunks incrementally and commits the completed turn once the stream finishes without errors.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<string>`}),` — Async generator yielding non-empty text chunks.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Write a haiku.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.h4,{id:`sendfullstream`,children:c.jsx(t.code,{children:`sendFullStream`})}),`
`,c.jsxs(t.p,{children:[`Streams typed `,c.jsx(t.code,{children:`AiStreamEvent`}),` objects (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`), dispatches tool callbacks, and commits the turn upon completion.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — Async generator yielding typed stream events.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Analyze order #7.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(t.h3,{id:`regeneration--message-editing`,children:`Regeneration & Message Editing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Regenerates the assistant reply for the most recent `,c.jsx(t.code,{children:`'user'`}),` message and returns the text response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Regenerates the assistant reply for the most recent `,c.jsx(t.code,{children:`'user'`}),` message and returns the full `,c.jsx(t.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Streams a regenerated text response for the most recent `,c.jsx(t.code,{children:`'user'`}),` message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>`}),` — Streams typed `,c.jsx(t.code,{children:`AiStreamEvent`}),` objects while regenerating the last assistant reply.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Updates the `,c.jsx(t.code,{children:`'user'`}),` message at `,c.jsx(t.code,{children:`index`}),`, truncates subsequent turns on success, and returns the new assistant reply.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Updates the `,c.jsx(t.code,{children:`'user'`}),` message at `,c.jsx(t.code,{children:`index`}),` and returns the full `,c.jsx(t.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Streams a new assistant response after editing the `,c.jsx(t.code,{children:`'user'`}),` message at `,c.jsx(t.code,{children:`index`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aichatconfigoptions`,children:`AiChatConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...AiBaseConfigOptions`}),` — All `,c.jsx(t.code,{children:`AiConfig`}),` and initial `,c.jsx(t.code,{children:`AiTools`}),` options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages?: ModelMessage[]`}),` — Initial conversation history.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — Optional sliding-window message limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — Whether trimming drops leading non-`,c.jsx(t.code,{children:`'user'`}),` turns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`concurrency?: AiChatConcurrency`}),` — Policy for overlapping requests (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),`, `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`commitPartialOnAbort?: boolean`}),` — Whether partial streamed text is saved on abort (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callbacks?: AiChatCallbacks`}),` — Optional lifecycle callbacks (`,c.jsx(t.code,{children:`onMessagesChange`}),`, `,c.jsx(t.code,{children:`onStatusChange`}),`, `,c.jsx(t.code,{children:`onToolCall`}),`, `,c.jsx(t.code,{children:`onToolResult`}),`, `,c.jsx(t.code,{children:`onFinish`}),`, `,c.jsx(t.code,{children:`onError`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatsnapshot`,children:`AiChatSnapshot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`version: 1`}),` — Snapshot schema version.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`system?: string`}),` — Optional system prompt text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: AiMessageEntry[]`}),` — Stored message entries with `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`usage`}),`, and `,c.jsx(t.code,{children:`model`}),` metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — Optional sliding-window message limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — Optional user-start trimming flag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`totalUsage?: AiTotalUsage`}),` — Optional cumulative session token usage.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};