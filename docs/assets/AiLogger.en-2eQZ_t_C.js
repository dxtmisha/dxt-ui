import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiLogger - Diagnostic Logger`}),`
`,c.jsx(t.h1,{id:`ailogger-class`,children:`AiLogger Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiLogger`}),` class manages diagnostic logging (`,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`log`}),`) for `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` based on the live `,c.jsx(t.code,{children:`logger`}),` configuration in `,c.jsx(t.code,{children:`AiConfig`}),`. It prefixes messages with `,c.jsx(t.code,{children:`[Ai]`}),` and dispatches entries to `,c.jsx(t.code,{children:`console`}),`, a custom `,c.jsx(t.code,{children:`AiLoggerHandler`}),`, or suppresses output when disabled.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dynamic Configuration Binding`}),` — reads `,c.jsx(t.code,{children:`config.getLogger()`}),` on every call so toggling `,c.jsx(t.code,{children:`logger`}),` at runtime takes effect immediately.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Pluggable Output Handler`}),` — supports `,c.jsx(t.code,{children:`true`}),` (default `,c.jsx(t.code,{children:`console.log`}),` / `,c.jsx(t.code,{children:`console.error`}),`), `,c.jsx(t.code,{children:`false`}),` (silent), or a custom `,c.jsx(t.code,{children:`(level, message, ...args) => void`}),` handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consistent Prefixing`}),` — automatically prepends `,c.jsx(t.code,{children:`[Ai]`}),` to all diagnostic messages while forwarding extra arguments untouched.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphic`}),` — zero browser-specific dependencies, listeners, or global state.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiLogger(config: AiConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — AI client configuration manager supplying the active `,c.jsx(t.code,{children:`logger`}),` setting.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error(message: string, ...args: unknown[]): void`}),` — Writes an error log entry (level `,c.jsx(t.code,{children:`'error'`}),`) when logging is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`log(message: string, ...args: unknown[]): void`}),` — Writes an informational log entry (level `,c.jsx(t.code,{children:`'log'`}),`) when logging is enabled.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger } from '@dxtmisha/ai'

const config = new AiConfig({
  logger: (level, message, ...args) => {
    console[level](\`[Custom:\${level}] \${message}\`, ...args)
  }
})

const logger = new AiLogger(config)
logger.log('Initialized client')
logger.error('Request failed', { status: 500 })

config.setLogger(false)
logger.log('This message is suppressed')
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`ailoglevel`,children:`AiLogLevel`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'log' | 'error'`}),` — Supported diagnostic log levels.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailoggerhandler`,children:`AiLoggerHandler`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(level: AiLogLevel, message: string, ...args: unknown[]) => void`}),` — Custom log output callback signature.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailoggeroption`,children:`AiLoggerOption`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean | AiLoggerHandler`}),` — Enables default console logging (`,c.jsx(t.code,{children:`true`}),`), disables logging (`,c.jsx(t.code,{children:`false`}),`), or sets a custom handler.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};