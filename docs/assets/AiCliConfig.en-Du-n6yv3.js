import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCliConfig - Base CLI Configuration Manager`}),`
`,c.jsx(n.h1,{id:`aicliconfig-class`,children:`AiCliConfig Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCliConfig`}),` class is the `,c.jsx(n.strong,{children:`base configuration manager`}),` for CLI-backed AI providers. It extracts `,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),`, and `,c.jsx(n.code,{children:`timeoutMs`}),` from `,c.jsx(n.code,{children:`providerOptions[descriptor.optionsKey]`}),`, guards against invalid values and external mutations, and constructs shell-free argument vectors (`,c.jsx(n.code,{children:`toArgs`}),`) for `,c.jsx(n.code,{children:`node:child_process`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Descriptor-Driven Extraction`}),` — reads provider-specific settings using `,c.jsx(n.code,{children:`descriptor.optionsKey`}),` and falls back to `,c.jsx(n.code,{children:`descriptor.defaultCommand`}),` when `,c.jsx(n.code,{children:`command`}),` is empty or omitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Immutability`}),` — `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),`, and `,c.jsx(n.code,{children:`getEnv()`}),` return shallow copies so external modifications never mutate internal state or shared descriptor constants.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Normalization & Security`}),` — trims empty/whitespace `,c.jsx(n.code,{children:`command`}),` and `,c.jsx(n.code,{children:`cwd`}),`, validates positive finite `,c.jsx(n.code,{children:`timeoutMs`}),`, filters prototype keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) in `,c.jsx(n.code,{children:`env`}),`, and builds explicit `,c.jsx(n.code,{children:`string[]`}),` vectors without shell interpolation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extensible Format Hook`}),` — subclasses can override `,c.jsx(n.code,{children:`protected toFormatArgs(outputFormat)`}),` or `,c.jsx(n.code,{children:`toArgs(...)`}),` to customize CLI flags.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliConfig(
  descriptor: AiCliDescriptor,
  providerOptions?: AiCallOptions['providerOptions']
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — CLI provider metadata descriptor (`,c.jsx(n.code,{children:`providerId`}),`, `,c.jsx(n.code,{children:`displayName`}),`, `,c.jsx(n.code,{children:`optionsKey`}),`, `,c.jsx(n.code,{children:`defaultCommand`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — optional Vercel AI SDK provider options object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reading-configuration`,children:`Reading Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Returns a shallow copy of additional CLI arguments, if configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Returns the configured CLI executable command or path.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Returns the normalized working directory for spawning the CLI process, if set.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Returns a shallow copy of the CLI provider metadata descriptor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Returns a shallow copy of merged environment variables for the child process, if configured.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Returns the positive finite execution timeout in milliseconds, if set.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`updating-configuration`,children:`Updating Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Extracts and applies all CLI settings from `,c.jsx(n.code,{children:`providerOptions[descriptor.optionsKey]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Sets additional CLI arguments (filtering non-string elements) or clears them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Sets the CLI executable command (falling back to `,c.jsx(n.code,{children:`descriptor.defaultCommand`}),` on empty or non-string input).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Sets the working directory path (trimming and clearing empty/whitespace values).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Merges safe string environment variables with `,c.jsx(n.code,{children:`process.env`}),` or clears them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Sets a positive finite timeout in milliseconds or clears invalid values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets all CLI configuration properties back to their defaults.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`argument-building`,children:`Argument Building`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsx(n.p,{children:`Builds the ordered CLI argument vector for invoking the configured CLI executable.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — CLI output format (`,c.jsx(n.code,{children:`'json'`}),` or `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — Target model identifier (omits `,c.jsx(n.code,{children:`--model`}),` when empty or whitespace-only).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — Serialized prompt string passed after `,c.jsx(n.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Ordered CLI arguments array.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliConfig } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiclidescriptor`,children:`AiCliDescriptor`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerId: string`}),` — Provider identifier reported in Vercel AI SDK v4 metadata and `,c.jsx(n.code,{children:`ErrorCenter`}),` group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayName: string`}),` — Human-readable CLI display name used in error messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsKey: string`}),` — Key under `,c.jsx(n.code,{children:`providerOptions`}),` containing CLI-specific settings.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultCommand: string`}),` — Default CLI executable command.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};