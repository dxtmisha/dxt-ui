import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCliGenerate - Non-Streaming CLI Executor`}),`
`,c.jsx(n.h1,{id:`aicligenerate-class`,children:`AiCliGenerate Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCliGenerate`}),` class executes non-streaming CLI generation requests (`,c.jsx(n.code,{children:`--output-format json`}),`), streaming-decodes multi-byte UTF-8 `,c.jsx(n.code,{children:`stdout`}),`/`,c.jsx(n.code,{children:`stderr`}),` buffers, enforces abort and timeout lifecycle guards, and delegates final output parsing to an `,c.jsx(n.code,{children:`AiCliParser`}),` implementation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Streaming UTF-8 Decoding`}),` — uses stateful `,c.jsx(n.code,{children:`TextDecoder('utf-8')`}),` instances with `,c.jsx(n.code,{children:`{ stream: true }`}),` across `,c.jsx(n.code,{children:`Buffer`}),`, `,c.jsx(n.code,{children:`Uint8Array`}),`, and `,c.jsx(n.code,{children:`string`}),` chunks, with a final flush on `,c.jsx(n.code,{children:`close`}),` so multi-byte Cyrillic, Vietnamese, CJK, and Emoji characters split across chunks are never corrupted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pre-Spawn Abort Guard`}),` — validates `,c.jsx(n.code,{children:`abortSignal`}),` both before and after `,c.jsx(n.code,{children:`processManager.ensureSpawn()`}),` so aborted calls never spawn child processes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Idempotent Settlement & Concurrency Isolation`}),` — allocates isolated per-call `,c.jsx(n.code,{children:`AiCliGenerateState`}),`, cleans up abort/timeout hooks on settlement (`,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`abort`}),`, or `,c.jsx(n.code,{children:`timeout`}),`), suppresses late events, and guards against unhandled child-process `,c.jsx(n.code,{children:`'error'`}),` events on synchronously settled spawns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Delegated Error Telemetry`}),` — routes `,c.jsx(n.code,{children:`aborted`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`processError`}),`, and `,c.jsx(n.code,{children:`exit`}),` errors through `,c.jsx(n.code,{children:`AiCliProcess`}),`, and status errors through `,c.jsx(n.code,{children:`AiCliParser`}),` into `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliGenerate(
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
`,c.jsxs(n.p,{children:[`Runs a non-streaming generation call via CLI `,c.jsx(n.code,{children:`--output-format json`}),` and resolves to a standardized Vercel AI SDK v4 `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolvedModelId: string`}),` — Resolved CLI model identifier passed to `,c.jsx(n.code,{children:`--model`}),` (empty string uses the CLI default).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — Model identifier reported in response metadata (for example `,c.jsx(n.code,{children:`'default'`}),` when called via `,c.jsx(n.code,{children:`AiCli.createModel()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callOptions: AiCliCallOptions`}),` — Vercel AI SDK v4 call options (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<AiCliGenerateResult>`}),` — Parsed generation result.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aicligeneratestate`,children:`AiCliGenerateState`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — Model identifier reported in response metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutText: string`}),` — Captured `,c.jsx(n.code,{children:`stdout`}),` output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText: string`}),` — Captured `,c.jsx(n.code,{children:`stderr`}),` output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`settled: boolean`}),` — Whether the generation promise has already settled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolve: (value: AiCliGenerateResult) => void`}),` — Promise resolve callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reject: (reason: Error) => void`}),` — Promise reject callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutDecoder?: TextDecoder`}),` — Streaming UTF-8 decoder for `,c.jsx(n.code,{children:`stdout`}),` chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrDecoder?: TextDecoder`}),` — Streaming UTF-8 decoder for `,c.jsx(n.code,{children:`stderr`}),` chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup?: () => void`}),` — Cleanup callback removing abort listeners and timeout timers.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};