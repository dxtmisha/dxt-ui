import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCliProcess - CLI Child Process Manager`}),`
`,c.jsx(n.h1,{id:`aicliprocess-class`,children:`AiCliProcess Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCliProcess`}),` class manages the complete lifecycle of CLI child processes: lazily loading `,c.jsx(n.code,{children:`node:child_process`}),`, verifying abort state before spawning, spawning processes without shell interpolation, coordinating mutually exclusive `,c.jsx(n.code,{children:`AbortSignal`}),` and `,c.jsx(n.code,{children:`timeoutMs`}),` cancellation hooks, sending `,c.jsx(n.code,{children:`SIGTERM`}),`, and routing abort, exit, timeout, and process errors through `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Lazy & Deduplicated `,c.jsx(n.code,{children:`node:child_process`}),` Import`]}),` — `,c.jsx(n.code,{children:`ensureSpawn()`}),` loads `,c.jsx(n.code,{children:`spawn`}),` on demand, validates function availability, and deduplicates concurrent initialization calls, keeping module import SSR- and bundle-safe.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mutually Exclusive Abort & Timeout Cleanup`}),` — firing either `,c.jsx(n.code,{children:`AbortSignal`}),` or `,c.jsx(n.code,{children:`timeoutMs`}),` immediately cleans up the other hook and skips timer creation if `,c.jsx(n.code,{children:`abortSignal`}),` is already aborted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Idempotent Termination`}),` — `,c.jsx(n.code,{children:`terminate()`}),` sends `,c.jsx(n.code,{children:`SIGTERM`}),` only when the process has not been killed and has neither `,c.jsx(n.code,{children:`exitCode`}),` nor `,c.jsx(n.code,{children:`signalCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Telemetry`}),` — routes `,c.jsx(n.code,{children:`spawnNotInitialized`}),`, `,c.jsx(n.code,{children:`spawnUnavailable`}),`, `,c.jsx(n.code,{children:`aborted`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`processError`}),`, and `,c.jsx(n.code,{children:`exit`}),` errors through `,c.jsx(n.code,{children:`ErrorCenter`}),` under `,c.jsx(n.code,{children:`descriptor.providerId`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliProcess(config: AiCliConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiCliConfig`}),` — CLI configuration manager supplying command, arguments, working directory, environment variables, timeout, and provider descriptor.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`assertnotaborted`,children:c.jsx(n.code,{children:`assertNotAborted`})}),`
`,c.jsxs(n.p,{children:[`Throws and reports an `,c.jsx(n.code,{children:`aborted`}),` error via `,c.jsx(n.code,{children:`ErrorCenter`}),` if `,c.jsx(n.code,{children:`abortSignal`}),` is already aborted.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal to check before launching a child process.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`processManager.assertNotAborted(callOptions.abortSignal)
`})}),`
`,c.jsx(n.h3,{id:`createexiterror`,children:c.jsx(n.code,{children:`createExitError`})}),`
`,c.jsxs(n.p,{children:[`Creates a descriptive `,c.jsx(n.code,{children:`Error`}),` and logs an `,c.jsx(n.code,{children:`exit`}),` event to `,c.jsx(n.code,{children:`ErrorCenter`}),` when a CLI child process exits with a non-zero status (preferring trimmed `,c.jsx(n.code,{children:`stderr`}),` over `,c.jsx(n.code,{children:`stdout`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitCode?: number | null`}),` — Process exit code (formatted as `,c.jsx(n.code,{children:`'unknown'`}),` when `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText?: string`}),` — Captured stderr output (defaults to `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutText?: string`}),` — Captured stdout output (defaults to `,c.jsx(n.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Error`}),` — Formatted error instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const error = processManager.createExitError(1, 'Authentication failed', '')
`})}),`
`,c.jsx(n.h3,{id:`ensurespawn`,children:c.jsx(n.code,{children:`ensureSpawn`})}),`
`,c.jsxs(n.p,{children:[`Lazily imports, validates, and caches `,c.jsx(n.code,{children:`spawn`}),` from `,c.jsx(n.code,{children:`node:child_process`}),`, deduplicating concurrent calls and clearing the pending promise on settlement so failed loads can be retried.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<typeof nodeSpawn>`}),` — Cached Node.js `,c.jsx(n.code,{children:`spawn`}),` function.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await processManager.ensureSpawn()
`})}),`
`,c.jsx(n.h3,{id:`reportprocesserror`,children:c.jsx(n.code,{children:`reportProcessError`})}),`
`,c.jsxs(n.p,{children:[`Reports a child process spawn or runtime error via `,c.jsx(n.code,{children:`ErrorCenter`}),` under `,c.jsx(n.code,{children:`code: 'processError'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — Child process error instance or unknown failure payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`childProcess.on('error', (error) => {
  processManager.reportProcessError(error)
})
`})}),`
`,c.jsx(n.h3,{id:`spawn`,children:c.jsx(n.code,{children:`spawn`})}),`
`,c.jsxs(n.p,{children:[`Spawns the CLI child process using `,c.jsx(n.code,{children:`config.toArgs(...)`}),` and attaches mutually exclusive `,c.jsx(n.code,{children:`abortSignal`}),` and `,c.jsx(n.code,{children:`timeoutMs`}),` cancellation hooks. Requires `,c.jsx(n.code,{children:`ensureSpawn()`}),` to have resolved beforehand.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — CLI output format (`,c.jsx(n.code,{children:`'json'`}),` or `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — Resolved model identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — Serialized prompt text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — Optional abort signal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onCancel?: (error: unknown) => void`}),` — Optional cancellation callback invoked on abort or timeout.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliSpawnedProcess`}),` — Handle containing `,c.jsx(n.code,{children:`childProcess`}),` and `,c.jsx(n.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliConfig, AiCliProcess } from '@dxtmisha/ai'

const config = new AiCliConfig(descriptor, { customCli: { timeoutMs: 30000 } })
const processManager = new AiCliProcess(config)
await processManager.ensureSpawn()

const { childProcess, cleanup } = processManager.spawn('json', 'model-1', 'Ping', undefined, (error) => {
  processManager.reportProcessError(error)
})
childProcess.on('close', () => cleanup())
`})}),`
`,c.jsx(n.h3,{id:`terminate`,children:c.jsx(n.code,{children:`terminate`})}),`
`,c.jsxs(n.p,{children:[`Terminates a running child process gracefully via `,c.jsx(n.code,{children:`SIGTERM`}),` if it has not already been killed or exited.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childProcess: ChildProcess`}),` — Spawned child process handle.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`processManager.terminate(childProcess)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiclioutputformat`,children:`AiCliOutputFormat`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'json' | 'stream-json'`}),` — Output format supported by CLI providers.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclispawnedprocess`,children:`AiCliSpawnedProcess`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childProcess: ChildProcess`}),` — Spawned Node.js child process instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Cleanup callback removing abort listeners and clearing timeout timers.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};