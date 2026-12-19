import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiOpenCodeCliConfig - OpenCode CLI Configuration Manager`}),`
`,c.jsx(n.h1,{id:`aiopencodecliconfig-class`,children:`AiOpenCodeCliConfig Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiOpenCodeCliConfig`}),` class extends `,c.jsx(n.code,{children:`AiCliConfig`}),` to manage execution settings for the OpenCode CLI (`,c.jsx(n.code,{children:`opencode`}),`) subprocess (`,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),`, and `,c.jsx(n.code,{children:`timeoutMs`}),`) extracted from `,c.jsx(n.code,{children:`providerOptions.openCodeCli`}),`, building `,c.jsx(n.code,{children:`opencode run --format json`}),` argument vectors with an end-of-options `,c.jsx(n.code,{children:`--`}),` separator before the positional prompt.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pre-Bound OpenCode CLI Descriptor`}),` — binds `,c.jsx(n.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'opencode-cli'`}),`, `,c.jsx(n.code,{children:`optionsKey: 'openCodeCli'`}),`, `,c.jsx(n.code,{children:`defaultCommand: 'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`OpenCode Run Argument Builder`}),` — overrides `,c.jsx(n.code,{children:`toArgs()`}),` to emit `,c.jsx(n.code,{children:`['run', '--format', 'json', ...]`}),` for both `,c.jsx(n.code,{children:`'json'`}),` and `,c.jsx(n.code,{children:`'stream-json'`}),` formats, inserting `,c.jsx(n.code,{children:`--`}),` before `,c.jsx(n.code,{children:`promptText`}),` (without duplicating `,c.jsx(n.code,{children:`--`}),` when already present in custom `,c.jsx(n.code,{children:`args`}),`) so prompts starting with `,c.jsx(n.code,{children:`-`}),` or `,c.jsx(n.code,{children:`--`}),` are never misparsed as CLI flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Normalization & Defensive Immutability`}),` — inherits trimmed `,c.jsx(n.code,{children:`command`}),`/`,c.jsx(n.code,{children:`cwd`}),`, string-filtered `,c.jsx(n.code,{children:`args`}),`, prototype-safe `,c.jsx(n.code,{children:`env`}),` merging, positive finite `,c.jsx(n.code,{children:`timeoutMs`}),` validation, and shallow copies from `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),`, and `,c.jsx(n.code,{children:`getEnv()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Injection-Safe Argument Vector`}),` — `,c.jsx(n.code,{children:`toArgs()`}),` builds an explicit `,c.jsx(n.code,{children:`string[]`}),` array without shell interpolation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiOpenCodeCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — optional Vercel AI SDK provider options containing an `,c.jsx(n.code,{children:`openCodeCli`}),` configuration block.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reading-configuration`,children:`Reading Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Returns a shallow copy of additional CLI arguments, if configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Returns the configured `,c.jsx(n.code,{children:`opencode`}),` executable command or path (defaults to `,c.jsx(n.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Returns the normalized working directory for spawning the CLI process, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Returns a shallow copy of `,c.jsx(n.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Returns a shallow copy of merged environment variables for the child process, if configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Returns the positive finite execution timeout in milliseconds, if set.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`updating-configuration`,children:`Updating Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Extracts and applies settings from `,c.jsx(n.code,{children:`providerOptions.openCodeCli`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Sets additional CLI arguments (filtering non-string elements) or clears them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Sets the CLI executable command (falling back to `,c.jsx(n.code,{children:`'opencode'`}),` when empty or non-string).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Sets the working directory path (trimming and clearing empty/whitespace values).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Merges safe string environment variables with `,c.jsx(n.code,{children:`process.env`}),` or clears them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Sets a positive finite execution timeout in milliseconds or clears invalid values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets all CLI configuration properties back to their defaults.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`argument-building`,children:`Argument Building`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsxs(n.p,{children:[`Builds the complete CLI argument vector for invoking `,c.jsx(n.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_outputFormat: AiCliOutputFormat`}),` — CLI output format (`,c.jsx(n.code,{children:`'json'`}),` or `,c.jsx(n.code,{children:`'stream-json'`}),`; OpenCode uses `,c.jsx(n.code,{children:`--format json`}),` for both).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — Target model identifier in `,c.jsx(n.code,{children:`provider/model`}),` format (omits `,c.jsx(n.code,{children:`--model`}),` when empty or whitespace-only).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — Serialized prompt string passed as a positional argument after `,c.jsx(n.code,{children:`--`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Ordered CLI arguments array.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenCodeCliConfig } from '@dxtmisha/ai'

const config = new AiOpenCodeCliConfig({
  openCodeCli: {
    cwd: '/workspace/app',
    args: ['--agent', 'build'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'anthropic/claude-sonnet-4-5', '- Fix lint errors')
// ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--agent', 'build', '--', '- Fix lint errors']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};