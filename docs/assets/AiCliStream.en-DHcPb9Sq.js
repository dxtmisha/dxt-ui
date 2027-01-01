import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCliStream - Streaming NDJSON CLI Executor`}),`
`,c.jsx(t.h1,{id:`aiclistream-class`,children:`AiCliStream Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCliStream`}),` class executes streaming CLI requests (`,c.jsx(t.code,{children:`--output-format stream-json`}),`), decodes incremental UTF-8 `,c.jsx(t.code,{children:`stdout`}),` and `,c.jsx(t.code,{children:`stderr`}),` chunks into NDJSON lines, converts parsed `,c.jsx(t.code,{children:`AiCliStreamAction`}),` events into a Vercel AI SDK v4 `,c.jsx(t.code,{children:`ReadableStream<AiCliStreamPart>`}),`, and terminates child processes cleanly on consumer cancellation, abort, timeout, or parser/process failure.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vercel AI SDK v4 Stream Protocol`}),` — emits ordered `,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),` (omitting empty `,c.jsx(t.code,{children:`id`}),` values), `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, and `,c.jsx(t.code,{children:`finish`}),` chunks (with `,c.jsx(t.code,{children:`usage`}),` and `,c.jsx(t.code,{children:`finishReason`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mid-Byte UTF-8 & Line Buffering`}),` — uses stateful `,c.jsx(t.code,{children:`TextDecoder('utf-8')`}),` decoders for both `,c.jsx(t.code,{children:`stdout`}),` and `,c.jsx(t.code,{children:`stderr`}),` along with incremental line buffering, preventing corruption when multi-byte characters or NDJSON lines split across `,c.jsx(t.code,{children:`Buffer`}),` chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Plain-Text, Fallback & Partial-Text Resilience`}),` — treats unrecognized non-JSON lines as plain text deltas, falls back to `,c.jsx(t.code,{children:`result.response`}),` when no incremental deltas arrived, and preserves already streamed text when a trailing `,c.jsx(t.code,{children:`result`}),` event reports an error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fault-Isolated & Leak-Free Teardown`}),` — wraps `,c.jsx(t.code,{children:`parser.parseStreamLine()`}),` calls in exception guards, stops iterating buffered lines immediately once closed, cleans up abort/timeout hooks idempotently, releases active process references, terminates child processes (`,c.jsx(t.code,{children:`SIGTERM`}),`), and suppresses late events.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliStream(
  prompt: AiCliPrompt,
  processManager: AiCliProcess,
  parser: AiCliParser,
  descriptor: AiCliDescriptor
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: AiCliPrompt`}),` — CLI prompt serializer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`processManager: AiCliProcess`}),` — CLI child process lifecycle manager.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parser: AiCliParser`}),` — Provider-specific CLI output parser.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`execute`,children:c.jsx(t.code,{children:`execute`})}),`
`,c.jsxs(t.p,{children:[`Runs a streaming generation call via CLI `,c.jsx(t.code,{children:`--output-format stream-json`}),`, checks `,c.jsx(t.code,{children:`abortSignal`}),` before and after lazily loading `,c.jsx(t.code,{children:`spawn`}),`, and returns a Web `,c.jsx(t.code,{children:`ReadableStream<AiCliStreamPart>`}),` wrapped in `,c.jsx(t.code,{children:`AiCliStreamResult`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolvedModelId: string`}),` — Resolved CLI model identifier passed to `,c.jsx(t.code,{children:`--model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — Model identifier reported in `,c.jsx(t.code,{children:`response-metadata`}),` chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callOptions: AiCliCallOptions`}),` — Vercel AI SDK v4 call options (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiCliStreamResult>`}),` — Stream result containing `,c.jsx(t.code,{children:`{ stream }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  AiAntigravityCliConfig,
  AiAntigravityCliParser,
  AiCliProcess,
  AiCliPrompt,
  AiCliStream
} from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig()
const streamer = new AiCliStream(
  new AiCliPrompt(),
  new AiCliProcess(config),
  new AiAntigravityCliParser(),
  AI_ANTIGRAVITY_CLI_DESCRIPTOR
)

const { stream } = await streamer.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Stream an architectural summary' }] }]
})
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiclistreamresult`,children:`AiCliStreamResult`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stream: ReadableStream<AiCliStreamPart>`}),` — Web stream emitting normalized Vercel AI SDK v4 stream parts.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Union of Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` stream chunk objects emitted by `,c.jsx(t.code,{children:`doStream()`}),` (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`finish`}),`, and related parts).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclistreamstate`,children:`AiCliStreamState`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — Active Web stream controller.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — Model identifier reported in `,c.jsx(t.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textBlockId: string`}),` — Text block identifier (`,c.jsx(t.code,{children:`'text-0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lineBuffer: string`}),` — Buffered incomplete NDJSON line awaiting a newline or process close.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText: string`}),` — Captured UTF-8 `,c.jsx(t.code,{children:`stderr`}),` text used for non-zero exit errors.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textStarted: boolean`}),` — Whether `,c.jsx(t.code,{children:`text-start`}),` has been emitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEmittedText: boolean`}),` — Whether at least one non-empty text delta has been emitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closed: boolean`}),` — Whether the stream has been closed, cancelled, or errored.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutDecoder?: TextDecoder`}),` — Stateful UTF-8 decoder for incremental `,c.jsx(t.code,{children:`stdout`}),` chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrDecoder?: TextDecoder`}),` — Stateful UTF-8 decoder for incremental `,c.jsx(t.code,{children:`stderr`}),` chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishStatus?: string`}),` — Raw finish status captured from a `,c.jsx(t.code,{children:`result`}),` event.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCliUsage`}),` — Normalized token usage metrics captured from a `,c.jsx(t.code,{children:`result`}),` event.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeProcess?: ChildProcess`}),` — Active spawned child process reference (cleared on teardown).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeCleanup?: () => void`}),` — Cleanup callback removing abort listeners and timeout timers (cleared on teardown).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};