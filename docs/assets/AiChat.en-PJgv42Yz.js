import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiChat - Multi-Turn Chat Client`}),`
`,c.jsx(n.h1,{id:`aichat-class`,children:`AiChat Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiChat`}),` class is the `,c.jsx(n.strong,{children:`Stateful Multi-Turn AI Chat Client`}),` in `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`. Extending `,c.jsx(n.code,{children:`AiBase`}),` with `,c.jsx(n.code,{children:`AiMessages`}),` conversation history management and `,c.jsx(n.code,{children:`AiChatLifecycle`}),` status/concurrency/abort coordination, it delivers transactional turn commits, schema-validated structured outputs, multi-step and client-side tool-calling history preservation, message editing and branching, regeneration, four concurrency policies (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, `,c.jsx(n.code,{children:`'allow'`}),`), headless UI lifecycle callbacks, partial-on-abort persistence, request cancellation (`,c.jsx(n.code,{children:`abort()`}),`), and lossless JSON session serialization (`,c.jsx(n.code,{children:`toJSON()`}),` / `,c.jsx(n.code,{children:`fromJSON()`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Transactional Multi-Turn History`}),` — appends user and assistant turns (including tool-call and tool-result steps) to `,c.jsx(n.code,{children:`AiMessages`}),` and clears per-turn attachments only upon successful completion (or partial abort when `,c.jsx(n.code,{children:`commitPartialOnAbort`}),` is enabled).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Regeneration & Branch Editing`}),` — `,c.jsx(n.code,{children:`regenerate*()`}),` and `,c.jsx(n.code,{children:`editMessage*()`}),` atomically rewrite or replace history from a target turn without corrupting existing messages if the request fails or is cancelled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configurable Concurrency Control`}),` — supports `,c.jsx(n.code,{children:`'reject'`}),` (default), `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` (FIFO execution), and `,c.jsx(n.code,{children:`'allow'`}),` for overlapping chat actions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Framework-Agnostic Lifecycle Hooks & Serialization`}),` — notifies `,c.jsx(n.code,{children:`AiChatCallbacks`}),` (`,c.jsx(n.code,{children:`onMessagesChange`}),`, `,c.jsx(n.code,{children:`onStatusChange`}),`, `,c.jsx(n.code,{children:`onToolCall`}),`, `,c.jsx(n.code,{children:`onToolResult`}),`, `,c.jsx(n.code,{children:`onFinish`}),`, `,c.jsx(n.code,{children:`onError`}),`) and serializes complete chat sessions via `,c.jsx(n.code,{children:`toJSON()`}),` and `,c.jsx(n.code,{children:`fromJSON()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiChat(config?: AiChatConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiChatConfigOptions = {}`}),` — Initial client, tool, history (`,c.jsx(n.code,{children:`messages`}),`, `,c.jsx(n.code,{children:`maxMessages`}),`, `,c.jsx(n.code,{children:`trimToUserStart`}),`), `,c.jsx(n.code,{children:`concurrency`}),`, `,c.jsx(n.code,{children:`commitPartialOnAbort`}),`, and `,c.jsx(n.code,{children:`callbacks`}),` options.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state--manager-accessors`,children:`State & Manager Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCommitPartialOnAbort(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when partial streamed text is committed to history on abort.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGenerating(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when at least one chat generation or stream is currently active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCallbacks(): AiChatCallbacks`}),` — Returns a shallow copy of registered lifecycle callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Returns the active concurrency policy (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, or `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiConfig`}),` — Returns the inherited `,c.jsx(n.code,{children:`AiConfig`}),` configuration manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): AiContents`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiContents`}),` static text manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFiles(): AiFiles`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiFiles`}),` file attachments manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImages`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiImages`}),` image attachments manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastResult(): AiGenerateResult<unknown> | undefined`}),` — Returns a defensive copy of the most recent generation or stream result.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLifecycle(): AiChatLifecycle`}),` — Returns the `,c.jsx(n.code,{children:`AiChatLifecycle`}),` manager controlling status, concurrency slots, and active abort controllers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLogger`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiLogger`}),` diagnostic logger.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessages(): AiMessages`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiMessages`}),` conversation history manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): AiModel`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiModel`}),` language model manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiPrompt`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiPrompt`}),` system prompt manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRunner(): AiRunner`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiRunner`}),` execution engine.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): AiChatStatus`}),` — Returns the current chat lifecycle status (`,c.jsx(n.code,{children:`'idle'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'streaming'`}),`, or `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTools(): AiTools`}),` — Lazily creates and returns the `,c.jsx(n.code,{children:`AiTools`}),` tool manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTotalUsage(): AiTotalUsage`}),` — Returns cumulative token usage statistics across completed requests.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-lifecycle--session-serialization`,children:`Configuration, Lifecycle & Session Serialization`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbacks(callbacks?: AiChatCallbacks): this`}),` — Replaces registered lifecycle callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommitPartialOnAbort(commitPartialOnAbort: boolean): this`}),` — Enables or disables committing partial streamed text when aborted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Updates the concurrency policy for overlapping requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears system prompt, per-turn attachments, and conversation message history.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetMessages(): this`}),` — Clears only conversation message history while preserving system prompt, tools, and configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetTotalUsage(): this`}),` — Resets cumulative token usage statistics to zero.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(reason?: unknown): this`}),` — Cancels all currently active `,c.jsx(n.code,{children:`send*()`}),`, `,c.jsx(n.code,{children:`regenerate*()`}),`, and `,c.jsx(n.code,{children:`editMessage*()`}),` requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): AiChatSnapshot`}),` — Exports system prompt, message entries with metadata, history limits, and cumulative token usage as a JSON-serializable snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fromJSON(snapshot: AiChatSnapshot): this`}),` — Restores session history, system prompt, and cumulative token usage (clearing stale prompt/usage when omitted in `,c.jsx(n.code,{children:`snapshot`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sending-messages`,children:`Sending Messages`}),`
`,c.jsx(n.h4,{id:`send`,children:c.jsx(n.code,{children:`send`})}),`
`,c.jsxs(n.p,{children:[`Sends a user message, commits the user/assistant turn to `,c.jsx(n.code,{children:`AiMessages`}),` on success, clears per-turn attachments, and returns the assistant reply string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user message text (optional when attachments/contents are queued).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — Assistant response text (or `,c.jsx(n.code,{children:`''`}),` on failure/abort).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const answer = await chat.send('Explain TypeScript conditional types.')
`})}),`
`,c.jsx(n.h4,{id:`sendresult`,children:c.jsx(n.code,{children:`sendResult`})}),`
`,c.jsxs(n.p,{children:[`Sends a user message and returns the full `,c.jsx(n.code,{children:`AiGenerateResult`}),` (`,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`finishReason`}),`, tool steps, and `,c.jsx(n.code,{children:`error`}),`), committing the turn on success.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult>`}),` — Full structured generation result.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const turn = await chat.sendResult('Check inventory for SKU-10.')
`})}),`
`,c.jsx(n.h4,{id:`sendobject`,children:c.jsx(n.code,{children:`sendObject`})}),`
`,c.jsxs(n.p,{children:[`Sends a user message, generates a schema-validated JSON object via `,c.jsx(n.code,{children:`Output.object()`}),`, commits the turn on success, and returns the parsed object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema (Zod, Standard Schema, AI SDK `,c.jsx(n.code,{children:`Schema`}),`, `,c.jsx(n.code,{children:`JSONSchema7`}),`, or `,c.jsx(n.code,{children:`AiSchemaOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TOutput | undefined>`}),` — Parsed object matching `,c.jsx(n.code,{children:`schema`}),`, or `,c.jsx(n.code,{children:`undefined`}),` on error/abort.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const summary = await chat.sendObject<{ action: string }>(
  {
    type: 'object',
    properties: { action: { type: 'string' } },
    required: ['action']
  },
  'Recommend next step.'
)
`})}),`
`,c.jsx(n.h4,{id:`sendobjectresult`,children:c.jsx(n.code,{children:`sendObjectResult`})}),`
`,c.jsxs(n.p,{children:[`Sends a user message, generates a schema-validated JSON object, commits the turn on success, and returns the full `,c.jsx(n.code,{children:`AiGenerateResult<TOutput>`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`schema: AiObjectSchema<TOutput>`}),` — Target validation schema or schema options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitOnError: boolean = false`}),` — Whether to terminate the process on unrecoverable failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiGenerateResult<TOutput>>`}),` — Full structured generation result including `,c.jsx(n.code,{children:`output`}),` and `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await chat.sendObjectResult<{ approved: boolean }>(
  {
    type: 'object',
    properties: { approved: { type: 'boolean' } },
    required: ['approved']
  },
  'Approve deployment?'
)
`})}),`
`,c.jsx(n.h4,{id:`sendstream`,children:c.jsx(n.code,{children:`sendStream`})}),`
`,c.jsx(n.p,{children:`Streams assistant response chunks incrementally and commits the completed turn once the stream finishes without errors.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<string>`}),` — Async generator yielding non-empty text chunks.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Write a haiku.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.h4,{id:`sendfullstream`,children:c.jsx(n.code,{children:`sendFullStream`})}),`
`,c.jsxs(n.p,{children:[`Streams typed `,c.jsx(n.code,{children:`AiStreamEvent`}),` objects (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`), dispatches tool callbacks, and commits the turn upon completion.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contents: string = ''`}),` — Dynamic user message text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional external abort signal.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AsyncGenerator<AiStreamEvent>`}),` — Async generator yielding typed stream events.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Analyze order #7.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  }
}
`})}),`
`,c.jsx(n.h3,{id:`regeneration--message-editing`,children:`Regeneration & Message Editing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerate(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Regenerates the assistant reply for the most recent `,c.jsx(n.code,{children:`'user'`}),` message and returns the text response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateResult(exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Regenerates the assistant reply for the most recent `,c.jsx(n.code,{children:`'user'`}),` message and returns the full `,c.jsx(n.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateStream(abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Streams a regenerated text response for the most recent `,c.jsx(n.code,{children:`'user'`}),` message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`regenerateFullStream(abortSignal?: AbortSignal): AsyncGenerator<AiStreamEvent>`}),` — Streams typed `,c.jsx(n.code,{children:`AiStreamEvent`}),` objects while regenerating the last assistant reply.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessage(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<string>`}),` — Updates the `,c.jsx(n.code,{children:`'user'`}),` message at `,c.jsx(n.code,{children:`index`}),`, truncates subsequent turns on success, and returns the new assistant reply.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessageResult(index: number, contents: string, exitOnError?: boolean, abortSignal?: AbortSignal): Promise<AiGenerateResult>`}),` — Updates the `,c.jsx(n.code,{children:`'user'`}),` message at `,c.jsx(n.code,{children:`index`}),` and returns the full `,c.jsx(n.code,{children:`AiGenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`editMessageStream(index: number, contents: string, abortSignal?: AbortSignal): AsyncGenerator<string>`}),` — Streams a new assistant response after editing the `,c.jsx(n.code,{children:`'user'`}),` message at `,c.jsx(n.code,{children:`index`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aichatconfigoptions`,children:`AiChatConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...AiBaseConfigOptions`}),` — All `,c.jsx(n.code,{children:`AiConfig`}),` and initial `,c.jsx(n.code,{children:`AiTools`}),` options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages?: ModelMessage[]`}),` — Initial conversation history.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — Optional sliding-window message limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — Whether trimming drops leading non-`,c.jsx(n.code,{children:`'user'`}),` turns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`concurrency?: AiChatConcurrency`}),` — Policy for overlapping requests (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),`, `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`commitPartialOnAbort?: boolean`}),` — Whether partial streamed text is saved on abort (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callbacks?: AiChatCallbacks`}),` — Optional lifecycle callbacks (`,c.jsx(n.code,{children:`onMessagesChange`}),`, `,c.jsx(n.code,{children:`onStatusChange`}),`, `,c.jsx(n.code,{children:`onToolCall`}),`, `,c.jsx(n.code,{children:`onToolResult`}),`, `,c.jsx(n.code,{children:`onFinish`}),`, `,c.jsx(n.code,{children:`onError`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatsnapshot`,children:`AiChatSnapshot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`version: 1`}),` — Snapshot schema version.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`system?: string`}),` — Optional system prompt text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: AiMessageEntry[]`}),` — Stored message entries with `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`usage`}),`, and `,c.jsx(n.code,{children:`model`}),` metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — Optional sliding-window message limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — Optional user-start trimming flag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`totalUsage?: AiTotalUsage`}),` — Optional cumulative session token usage.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};