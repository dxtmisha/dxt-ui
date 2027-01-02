import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCliProcess - CLI Child Process Manager`}),`
`,c.jsx(t.h1,{id:`aicliprocess-class`,children:`AiCliProcess Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCliProcess`}),` class manages the complete lifecycle of CLI child processes: lazily loading `,c.jsx(t.code,{children:`node:child_process`}),`, verifying abort state before spawning, spawning processes without shell interpolation, coordinating mutually exclusive `,c.jsx(t.code,{children:`AbortSignal`}),` and `,c.jsx(t.code,{children:`timeoutMs`}),` cancellation hooks, sending `,c.jsx(t.code,{children:`SIGTERM`}),`, and routing abort, exit, timeout, and process errors through `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lazy & Deduplicated `,c.jsx(t.code,{children:`node:child_process`}),` Import`]}),` — `,c.jsx(t.code,{children:`ensureSpawn()`}),` loads `,c.jsx(t.code,{children:`spawn`}),` on demand, validates function availability, and deduplicates concurrent initialization calls, keeping module import SSR- and bundle-safe.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mutually Exclusive Abort & Timeout Cleanup`}),` — firing either `,c.jsx(t.code,{children:`AbortSignal`}),` or `,c.jsx(t.code,{children:`timeoutMs`}),` immediately cleans up the other hook and skips timer creation if `,c.jsx(t.code,{children:`abortSignal`}),` is already aborted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Idempotent Termination`}),` — `,c.jsx(t.code,{children:`terminate()`}),` sends `,c.jsx(t.code,{children:`SIGTERM`}),` only when the process has not been killed and has neither `,c.jsx(t.code,{children:`exitCode`}),` nor `,c.jsx(t.code,{children:`signalCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Telemetry`}),` — routes `,c.jsx(t.code,{children:`spawnNotInitialized`}),`, `,c.jsx(t.code,{children:`spawnUnavailable`}),`, `,c.jsx(t.code,{children:`aborted`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`processError`}),`, and `,c.jsx(t.code,{children:`exit`}),` errors through `,c.jsx(t.code,{children:`ErrorCenter`}),` under `,c.jsx(t.code,{children:`descriptor.providerId`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliProcess(config: AiCliConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiCliConfig`}),` — CLI configuration manager supplying command, arguments, working directory, environment variables, timeout, and provider descriptor.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`assertnotaborted`,children:c.jsx(t.code,{children:`assertNotAborted`})}),`
`,c.jsxs(t.p,{children:[`Throws and reports an `,c.jsx(t.code,{children:`aborted`}),` error via `,c.jsx(t.code,{children:`ErrorCenter`}),` if `,c.jsx(t.code,{children:`abortSignal`}),` is already aborted.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal to check before launching a child process.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`processManager.assertNotAborted(callOptions.abortSignal)
`})}),`
`,c.jsx(t.h3,{id:`createexiterror`,children:c.jsx(t.code,{children:`createExitError`})}),`
`,c.jsxs(t.p,{children:[`Creates a descriptive `,c.jsx(t.code,{children:`Error`}),` and logs an `,c.jsx(t.code,{children:`exit`}),` event to `,c.jsx(t.code,{children:`ErrorCenter`}),` when a CLI child process exits with a non-zero status (preferring trimmed `,c.jsx(t.code,{children:`stderr`}),` over `,c.jsx(t.code,{children:`stdout`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitCode?: number | null`}),` — Process exit code (formatted as `,c.jsx(t.code,{children:`'unknown'`}),` when `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText?: string`}),` — Captured stderr output (defaults to `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutText?: string`}),` — Captured stdout output (defaults to `,c.jsx(t.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Error`}),` — Formatted error instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const error = processManager.createExitError(1, 'Authentication failed', '')
`})}),`
`,c.jsx(t.h3,{id:`ensurespawn`,children:c.jsx(t.code,{children:`ensureSpawn`})}),`
`,c.jsxs(t.p,{children:[`Lazily imports, validates, and caches `,c.jsx(t.code,{children:`spawn`}),` from `,c.jsx(t.code,{children:`node:child_process`}),`, deduplicating concurrent calls and clearing the pending promise on settlement so failed loads can be retried.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<typeof nodeSpawn>`}),` — Cached Node.js `,c.jsx(t.code,{children:`spawn`}),` function.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await processManager.ensureSpawn()
`})}),`
`,c.jsx(t.h3,{id:`reportprocesserror`,children:c.jsx(t.code,{children:`reportProcessError`})}),`
`,c.jsxs(t.p,{children:[`Reports a child process spawn or runtime error via `,c.jsx(t.code,{children:`ErrorCenter`}),` under `,c.jsx(t.code,{children:`code: 'processError'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — Child process error instance or unknown failure payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`childProcess.on('error', (error) => {
  processManager.reportProcessError(error)
})
`})}),`
`,c.jsx(t.h3,{id:`spawn`,children:c.jsx(t.code,{children:`spawn`})}),`
`,c.jsxs(t.p,{children:[`Spawns the CLI child process using `,c.jsx(t.code,{children:`config.toArgs(...)`}),` and attaches mutually exclusive `,c.jsx(t.code,{children:`abortSignal`}),` and `,c.jsx(t.code,{children:`timeoutMs`}),` cancellation hooks. Requires `,c.jsx(t.code,{children:`ensureSpawn()`}),` to have resolved beforehand.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — CLI output format (`,c.jsx(t.code,{children:`'json'`}),` or `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — Resolved model identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — Serialized prompt text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onCancel?: (error: unknown) => void`}),` — Optional cancellation callback invoked on abort or timeout.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliSpawnedProcess`}),` — Handle containing `,c.jsx(t.code,{children:`childProcess`}),` and `,c.jsx(t.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliConfig, AiCliProcess } from '@dxtmisha/ai'

const config = new AiCliConfig(descriptor, { customCli: { timeoutMs: 30000 } })
const processManager = new AiCliProcess(config)
await processManager.ensureSpawn()

const { childProcess, cleanup } = processManager.spawn('json', 'model-1', 'Ping', undefined, (error) => {
  processManager.reportProcessError(error)
})
childProcess.on('close', () => cleanup())
`})}),`
`,c.jsx(t.h3,{id:`terminate`,children:c.jsx(t.code,{children:`terminate`})}),`
`,c.jsxs(t.p,{children:[`Terminates a running child process gracefully via `,c.jsx(t.code,{children:`SIGTERM`}),` if it has not already been killed or exited.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childProcess: ChildProcess`}),` — Spawned child process handle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`processManager.terminate(childProcess)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiclioutputformat`,children:`AiCliOutputFormat`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'json' | 'stream-json'`}),` — Output format supported by CLI providers.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclispawnedprocess`,children:`AiCliSpawnedProcess`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childProcess: ChildProcess`}),` — Spawned Node.js child process instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Cleanup callback removing abort listeners and clearing timeout timers.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};