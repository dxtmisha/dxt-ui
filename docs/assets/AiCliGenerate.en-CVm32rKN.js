import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCliGenerate - Non-Streaming CLI Executor`}),`
`,c.jsx(t.h1,{id:`aicligenerate-class`,children:`AiCliGenerate Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCliGenerate`}),` class executes non-streaming CLI generation requests (`,c.jsx(t.code,{children:`--output-format json`}),`), streaming-decodes multi-byte UTF-8 `,c.jsx(t.code,{children:`stdout`}),`/`,c.jsx(t.code,{children:`stderr`}),` buffers, enforces abort and timeout lifecycle guards, and delegates final output parsing to an `,c.jsx(t.code,{children:`AiCliParser`}),` implementation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Streaming UTF-8 Decoding`}),` — uses stateful `,c.jsx(t.code,{children:`TextDecoder('utf-8')`}),` instances with `,c.jsx(t.code,{children:`{ stream: true }`}),` across `,c.jsx(t.code,{children:`Buffer`}),`, `,c.jsx(t.code,{children:`Uint8Array`}),`, and `,c.jsx(t.code,{children:`string`}),` chunks, with a final flush on `,c.jsx(t.code,{children:`close`}),` so multi-byte Cyrillic, Vietnamese, CJK, and Emoji characters split across chunks are never corrupted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pre-Spawn Abort Guard`}),` — validates `,c.jsx(t.code,{children:`abortSignal`}),` both before and after `,c.jsx(t.code,{children:`processManager.ensureSpawn()`}),` so aborted calls never spawn child processes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Idempotent Settlement & Concurrency Isolation`}),` — allocates isolated per-call `,c.jsx(t.code,{children:`AiCliGenerateState`}),`, cleans up abort/timeout hooks on settlement (`,c.jsx(t.code,{children:`close`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`abort`}),`, or `,c.jsx(t.code,{children:`timeout`}),`), suppresses late events, and guards against unhandled child-process `,c.jsx(t.code,{children:`'error'`}),` events on synchronously settled spawns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Delegated Error Telemetry`}),` — routes `,c.jsx(t.code,{children:`aborted`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`processError`}),`, and `,c.jsx(t.code,{children:`exit`}),` errors through `,c.jsx(t.code,{children:`AiCliProcess`}),`, and status errors through `,c.jsx(t.code,{children:`AiCliParser`}),` into `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliGenerate(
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
`,c.jsxs(t.p,{children:[`Runs a non-streaming generation call via CLI `,c.jsx(t.code,{children:`--output-format json`}),` and resolves to a standardized Vercel AI SDK v4 `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolvedModelId: string`}),` — Resolved CLI model identifier passed to `,c.jsx(t.code,{children:`--model`}),` (empty string uses the CLI default).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — Model identifier reported in response metadata (for example `,c.jsx(t.code,{children:`'default'`}),` when called via `,c.jsx(t.code,{children:`AiCli.createModel()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callOptions: AiCliCallOptions`}),` — Vercel AI SDK v4 call options (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<AiCliGenerateResult>`}),` — Parsed generation result.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  AiAntigravityCliConfig,
  AiAntigravityCliParser,
  AiCliGenerate,
  AiCliProcess,
  AiCliPrompt
} from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig()
const generator = new AiCliGenerate(
  new AiCliPrompt(),
  new AiCliProcess(config),
  new AiAntigravityCliParser(),
  AI_ANTIGRAVITY_CLI_DESCRIPTOR
)

const result = await generator.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Explain async iterators' }] }]
})
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aicligeneratestate`,children:`AiCliGenerateState`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — Model identifier reported in response metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutText: string`}),` — Captured `,c.jsx(t.code,{children:`stdout`}),` output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText: string`}),` — Captured `,c.jsx(t.code,{children:`stderr`}),` output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`settled: boolean`}),` — Whether the generation promise has already settled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolve: (value: AiCliGenerateResult) => void`}),` — Promise resolve callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reject: (reason: Error) => void`}),` — Promise reject callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutDecoder?: TextDecoder`}),` — Streaming UTF-8 decoder for `,c.jsx(t.code,{children:`stdout`}),` chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrDecoder?: TextDecoder`}),` — Streaming UTF-8 decoder for `,c.jsx(t.code,{children:`stderr`}),` chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup?: () => void`}),` — Cleanup callback removing abort listeners and timeout timers.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};