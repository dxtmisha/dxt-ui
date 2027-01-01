import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCliConfig - Base CLI Configuration Manager`}),`
`,c.jsx(t.h1,{id:`aicliconfig-class`,children:`AiCliConfig Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCliConfig`}),` class is the `,c.jsx(t.strong,{children:`base configuration manager`}),` for CLI-backed AI providers. It extracts `,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),`, and `,c.jsx(t.code,{children:`timeoutMs`}),` from `,c.jsx(t.code,{children:`providerOptions[descriptor.optionsKey]`}),`, guards against invalid values and external mutations, and constructs shell-free argument vectors (`,c.jsx(t.code,{children:`toArgs`}),`) for `,c.jsx(t.code,{children:`node:child_process`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Descriptor-Driven Extraction`}),` — reads provider-specific settings using `,c.jsx(t.code,{children:`descriptor.optionsKey`}),` and falls back to `,c.jsx(t.code,{children:`descriptor.defaultCommand`}),` when `,c.jsx(t.code,{children:`command`}),` is empty or omitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Defensive Immutability`}),` — `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),`, and `,c.jsx(t.code,{children:`getEnv()`}),` return shallow copies so external modifications never mutate internal state or shared descriptor constants.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Normalization & Security`}),` — trims empty/whitespace `,c.jsx(t.code,{children:`command`}),` and `,c.jsx(t.code,{children:`cwd`}),`, validates positive finite `,c.jsx(t.code,{children:`timeoutMs`}),`, filters prototype keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) in `,c.jsx(t.code,{children:`env`}),`, and builds explicit `,c.jsx(t.code,{children:`string[]`}),` vectors without shell interpolation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extensible Format Hook`}),` — subclasses can override `,c.jsx(t.code,{children:`protected toFormatArgs(outputFormat)`}),` or `,c.jsx(t.code,{children:`toArgs(...)`}),` to customize CLI flags.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliConfig(
  descriptor: AiCliDescriptor,
  providerOptions?: AiCallOptions['providerOptions']
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor (`,c.jsx(t.code,{children:`providerId`}),`, `,c.jsx(t.code,{children:`displayName`}),`, `,c.jsx(t.code,{children:`optionsKey`}),`, `,c.jsx(t.code,{children:`defaultCommand`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — optional Vercel AI SDK provider options object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reading-configuration`,children:`Reading Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Returns a shallow copy of additional CLI arguments, if configured.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Returns the configured CLI executable command or path.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Returns the normalized working directory for spawning the CLI process, if set.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Returns a shallow copy of the CLI provider metadata descriptor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Returns a shallow copy of merged environment variables for the child process, if configured.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Returns the positive finite execution timeout in milliseconds, if set.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`updating-configuration`,children:`Updating Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Extracts and applies all CLI settings from `,c.jsx(t.code,{children:`providerOptions[descriptor.optionsKey]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Sets additional CLI arguments (filtering non-string elements) or clears them.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Sets the CLI executable command (falling back to `,c.jsx(t.code,{children:`descriptor.defaultCommand`}),` on empty or non-string input).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Sets the working directory path (trimming and clearing empty/whitespace values).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Merges safe string environment variables with `,c.jsx(t.code,{children:`process.env`}),` or clears them.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Sets a positive finite timeout in milliseconds or clears invalid values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets all CLI configuration properties back to their defaults.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`argument-building`,children:`Argument Building`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsx(t.p,{children:`Builds the ordered CLI argument vector for invoking the configured CLI executable.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — CLI output format (`,c.jsx(t.code,{children:`'json'`}),` or `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — Target model identifier (omits `,c.jsx(t.code,{children:`--model`}),` when empty or whitespace-only).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — Serialized prompt string passed after `,c.jsx(t.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string[]`}),` — Ordered CLI arguments array.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliConfig } from '@dxtmisha/ai'

const config = new AiCliConfig(
  {
    providerId: 'custom-cli',
    displayName: 'Custom CLI',
    optionsKey: 'customCli',
    defaultCommand: 'custom-cli'
  },
  {
    customCli: {
      cwd: '/workspace/app',
      args: ['--no-color'],
      timeoutMs: 30000
    }
  }
)

const argv = config.toArgs('json', 'model-v1', 'Summarize changes')
// ['--output-format', 'json', '--model', 'model-v1', '--no-color', '-p', 'Summarize changes']
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiclidescriptor`,children:`AiCliDescriptor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerId: string`}),` — Provider identifier reported in Vercel AI SDK v4 metadata and `,c.jsx(t.code,{children:`ErrorCenter`}),` group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayName: string`}),` — Human-readable CLI display name used in error messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`optionsKey: string`}),` — Key under `,c.jsx(t.code,{children:`providerOptions`}),` containing CLI-specific settings.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultCommand: string`}),` — Default CLI executable command.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};