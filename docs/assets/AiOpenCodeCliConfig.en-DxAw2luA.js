import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiOpenCodeCliConfig - OpenCode CLI Configuration Manager`}),`
`,c.jsx(t.h1,{id:`aiopencodecliconfig-class`,children:`AiOpenCodeCliConfig Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiOpenCodeCliConfig`}),` class extends `,c.jsx(t.code,{children:`AiCliConfig`}),` to manage execution settings for the OpenCode CLI (`,c.jsx(t.code,{children:`opencode`}),`) subprocess (`,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),`, and `,c.jsx(t.code,{children:`timeoutMs`}),`) extracted from `,c.jsx(t.code,{children:`providerOptions.openCodeCli`}),`, building `,c.jsx(t.code,{children:`opencode run --format json`}),` argument vectors with an end-of-options `,c.jsx(t.code,{children:`--`}),` separator before the positional prompt.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pre-Bound OpenCode CLI Descriptor`}),` — binds `,c.jsx(t.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'opencode-cli'`}),`, `,c.jsx(t.code,{children:`optionsKey: 'openCodeCli'`}),`, `,c.jsx(t.code,{children:`defaultCommand: 'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`OpenCode Run Argument Builder`}),` — overrides `,c.jsx(t.code,{children:`toArgs()`}),` to emit `,c.jsx(t.code,{children:`['run', '--format', 'json', ...]`}),` for both `,c.jsx(t.code,{children:`'json'`}),` and `,c.jsx(t.code,{children:`'stream-json'`}),` formats, inserting `,c.jsx(t.code,{children:`--`}),` before `,c.jsx(t.code,{children:`promptText`}),` (without duplicating `,c.jsx(t.code,{children:`--`}),` when already present in custom `,c.jsx(t.code,{children:`args`}),`) so prompts starting with `,c.jsx(t.code,{children:`-`}),` or `,c.jsx(t.code,{children:`--`}),` are never misparsed as CLI flags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Normalization & Defensive Immutability`}),` — inherits trimmed `,c.jsx(t.code,{children:`command`}),`/`,c.jsx(t.code,{children:`cwd`}),`, string-filtered `,c.jsx(t.code,{children:`args`}),`, prototype-safe `,c.jsx(t.code,{children:`env`}),` merging, positive finite `,c.jsx(t.code,{children:`timeoutMs`}),` validation, and shallow copies from `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),`, and `,c.jsx(t.code,{children:`getEnv()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Injection-Safe Argument Vector`}),` — `,c.jsx(t.code,{children:`toArgs()`}),` builds an explicit `,c.jsx(t.code,{children:`string[]`}),` array without shell interpolation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiOpenCodeCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — optional Vercel AI SDK provider options containing an `,c.jsx(t.code,{children:`openCodeCli`}),` configuration block.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reading-configuration`,children:`Reading Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Returns a shallow copy of additional CLI arguments, if configured.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Returns the configured `,c.jsx(t.code,{children:`opencode`}),` executable command or path (defaults to `,c.jsx(t.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Returns the normalized working directory for spawning the CLI process, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Returns a shallow copy of `,c.jsx(t.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Returns a shallow copy of merged environment variables for the child process, if configured.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Returns the positive finite execution timeout in milliseconds, if set.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`updating-configuration`,children:`Updating Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Extracts and applies settings from `,c.jsx(t.code,{children:`providerOptions.openCodeCli`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Sets additional CLI arguments (filtering non-string elements) or clears them.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Sets the CLI executable command (falling back to `,c.jsx(t.code,{children:`'opencode'`}),` when empty or non-string).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Sets the working directory path (trimming and clearing empty/whitespace values).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Merges safe string environment variables with `,c.jsx(t.code,{children:`process.env`}),` or clears them.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Sets a positive finite execution timeout in milliseconds or clears invalid values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets all CLI configuration properties back to their defaults.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`argument-building`,children:`Argument Building`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsxs(t.p,{children:[`Builds the complete CLI argument vector for invoking `,c.jsx(t.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_outputFormat: AiCliOutputFormat`}),` — CLI output format (`,c.jsx(t.code,{children:`'json'`}),` or `,c.jsx(t.code,{children:`'stream-json'`}),`; OpenCode uses `,c.jsx(t.code,{children:`--format json`}),` for both).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — Target model identifier in `,c.jsx(t.code,{children:`provider/model`}),` format (omits `,c.jsx(t.code,{children:`--model`}),` when empty or whitespace-only).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — Serialized prompt string passed as a positional argument after `,c.jsx(t.code,{children:`--`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string[]`}),` — Ordered CLI arguments array.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiOpenCodeCliConfig } from '@dxtmisha/ai'

const config = new AiOpenCodeCliConfig({
  openCodeCli: {
    cwd: '/workspace/app',
    args: ['--agent', 'build'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'anthropic/claude-sonnet-4-5', '- Fix lint errors')
// ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--agent', 'build', '--', '- Fix lint errors']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};