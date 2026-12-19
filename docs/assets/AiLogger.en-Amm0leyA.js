import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiLogger - Diagnostic Logger`}),`
`,c.jsx(n.h1,{id:`ailogger-class`,children:`AiLogger Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiLogger`}),` class manages diagnostic logging (`,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`log`}),`) for `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` based on the live `,c.jsx(n.code,{children:`logger`}),` configuration in `,c.jsx(n.code,{children:`AiConfig`}),`. It prefixes messages with `,c.jsx(n.code,{children:`[Ai]`}),` and dispatches entries to `,c.jsx(n.code,{children:`console`}),`, a custom `,c.jsx(n.code,{children:`AiLoggerHandler`}),`, or suppresses output when disabled.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dynamic Configuration Binding`}),` — reads `,c.jsx(n.code,{children:`config.getLogger()`}),` on every call so toggling `,c.jsx(n.code,{children:`logger`}),` at runtime takes effect immediately.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Pluggable Output Handler`}),` — supports `,c.jsx(n.code,{children:`true`}),` (default `,c.jsx(n.code,{children:`console.log`}),` / `,c.jsx(n.code,{children:`console.error`}),`), `,c.jsx(n.code,{children:`false`}),` (silent), or a custom `,c.jsx(n.code,{children:`(level, message, ...args) => void`}),` handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consistent Prefixing`}),` — automatically prepends `,c.jsx(n.code,{children:`[Ai]`}),` to all diagnostic messages while forwarding extra arguments untouched.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphic`}),` — zero browser-specific dependencies, listeners, or global state.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiLogger(config: AiConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — AI client configuration manager supplying the active `,c.jsx(n.code,{children:`logger`}),` setting.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error(message: string, ...args: unknown[]): void`}),` — Writes an error log entry (level `,c.jsx(n.code,{children:`'error'`}),`) when logging is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`log(message: string, ...args: unknown[]): void`}),` — Writes an informational log entry (level `,c.jsx(n.code,{children:`'log'`}),`) when logging is enabled.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`ailoglevel`,children:`AiLogLevel`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'log' | 'error'`}),` — Supported diagnostic log levels.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailoggerhandler`,children:`AiLoggerHandler`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(level: AiLogLevel, message: string, ...args: unknown[]) => void`}),` — Custom log output callback signature.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailoggeroption`,children:`AiLoggerOption`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean | AiLoggerHandler`}),` — Enables default console logging (`,c.jsx(n.code,{children:`true`}),`), disables logging (`,c.jsx(n.code,{children:`false`}),`), or sets a custom handler.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};