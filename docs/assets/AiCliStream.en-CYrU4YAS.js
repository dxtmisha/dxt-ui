import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCliStream - Streaming NDJSON CLI Executor`}),`
`,c.jsx(n.h1,{id:`aiclistream-class`,children:`AiCliStream Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCliStream`}),` class executes streaming CLI requests (`,c.jsx(n.code,{children:`--output-format stream-json`}),`), decodes incremental UTF-8 `,c.jsx(n.code,{children:`stdout`}),` and `,c.jsx(n.code,{children:`stderr`}),` chunks into NDJSON lines, converts parsed `,c.jsx(n.code,{children:`AiCliStreamAction`}),` events into a Vercel AI SDK v4 `,c.jsx(n.code,{children:`ReadableStream<AiCliStreamPart>`}),`, and terminates child processes cleanly on consumer cancellation, abort, timeout, or parser/process failure.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vercel AI SDK v4 Stream Protocol`}),` — emits ordered `,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),` (omitting empty `,c.jsx(n.code,{children:`id`}),` values), `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, and `,c.jsx(n.code,{children:`finish`}),` chunks (with `,c.jsx(n.code,{children:`usage`}),` and `,c.jsx(n.code,{children:`finishReason`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mid-Byte UTF-8 & Line Buffering`}),` — uses stateful `,c.jsx(n.code,{children:`TextDecoder('utf-8')`}),` decoders for both `,c.jsx(n.code,{children:`stdout`}),` and `,c.jsx(n.code,{children:`stderr`}),` along with incremental line buffering, preventing corruption when multi-byte characters or NDJSON lines split across `,c.jsx(n.code,{children:`Buffer`}),` chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Plain-Text, Fallback & Partial-Text Resilience`}),` — treats unrecognized non-JSON lines as plain text deltas, falls back to `,c.jsx(n.code,{children:`result.response`}),` when no incremental deltas arrived, and preserves already streamed text when a trailing `,c.jsx(n.code,{children:`result`}),` event reports an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fault-Isolated & Leak-Free Teardown`}),` — wraps `,c.jsx(n.code,{children:`parser.parseStreamLine()`}),` calls in exception guards, stops iterating buffered lines immediately once closed, cleans up abort/timeout hooks idempotently, releases active process references, terminates child processes (`,c.jsx(n.code,{children:`SIGTERM`}),`), and suppresses late events.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliStream(
  prompt: AiCliPrompt,
  processManager: AiCliProcess,
  parser: AiCliParser,
  descriptor: AiCliDescriptor
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: AiCliPrompt`}),` — CLI prompt serializer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`processManager: AiCliProcess`}),` — CLI child process lifecycle manager.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parser: AiCliParser`}),` — Provider-specific CLI output parser.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`execute`,children:c.jsx(n.code,{children:`execute`})}),`
`,c.jsxs(n.p,{children:[`Runs a streaming generation call via CLI `,c.jsx(n.code,{children:`--output-format stream-json`}),`, checks `,c.jsx(n.code,{children:`abortSignal`}),` before and after lazily loading `,c.jsx(n.code,{children:`spawn`}),`, and returns a Web `,c.jsx(n.code,{children:`ReadableStream<AiCliStreamPart>`}),` wrapped in `,c.jsx(n.code,{children:`AiCliStreamResult`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolvedModelId: string`}),` — Resolved CLI model identifier passed to `,c.jsx(n.code,{children:`--model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — Model identifier reported in `,c.jsx(n.code,{children:`response-metadata`}),` chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callOptions: AiCliCallOptions`}),` — Vercel AI SDK v4 call options (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiCliStreamResult>`}),` — Stream result containing `,c.jsx(n.code,{children:`{ stream }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiclistreamresult`,children:`AiCliStreamResult`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stream: ReadableStream<AiCliStreamPart>`}),` — Web stream emitting normalized Vercel AI SDK v4 stream parts.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Union of Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` stream chunk objects emitted by `,c.jsx(n.code,{children:`doStream()`}),` (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, `,c.jsx(n.code,{children:`finish`}),`, and related parts).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclistreamstate`,children:`AiCliStreamState`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — Active Web stream controller.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — Model identifier reported in `,c.jsx(n.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textBlockId: string`}),` — Text block identifier (`,c.jsx(n.code,{children:`'text-0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lineBuffer: string`}),` — Buffered incomplete NDJSON line awaiting a newline or process close.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText: string`}),` — Captured UTF-8 `,c.jsx(n.code,{children:`stderr`}),` text used for non-zero exit errors.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textStarted: boolean`}),` — Whether `,c.jsx(n.code,{children:`text-start`}),` has been emitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEmittedText: boolean`}),` — Whether at least one non-empty text delta has been emitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closed: boolean`}),` — Whether the stream has been closed, cancelled, or errored.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutDecoder?: TextDecoder`}),` — Stateful UTF-8 decoder for incremental `,c.jsx(n.code,{children:`stdout`}),` chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrDecoder?: TextDecoder`}),` — Stateful UTF-8 decoder for incremental `,c.jsx(n.code,{children:`stderr`}),` chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishStatus?: string`}),` — Raw finish status captured from a `,c.jsx(n.code,{children:`result`}),` event.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCliUsage`}),` — Normalized token usage metrics captured from a `,c.jsx(n.code,{children:`result`}),` event.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeProcess?: ChildProcess`}),` — Active spawned child process reference (cleared on teardown).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeCleanup?: () => void`}),` — Cleanup callback removing abort listeners and timeout timers (cleared on teardown).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};