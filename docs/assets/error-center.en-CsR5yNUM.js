import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/6. Error Center`}),`
`,c.jsx(t.h1,{id:`error-center`,children:`Error Center`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ErrorCenter`}),` module provides a centralized, robust system for managing application errors. It allows you to create dictionary-style mappings of error codes to user-friendly messages, categorize errors into groups, and deploy targeted listeners to handle them exactly where needed.`]}),`
`,c.jsx(t.h2,{id:`quick-start`,children:`Quick Start`}),`
`,c.jsxs(t.p,{children:[`The fastest way to get started is by using the static `,c.jsx(t.code,{children:`ErrorCenter`}),` class, which acts as a global singleton across your entire application.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

// 1. Add your error definitions
ErrorCenter.add({
  group: 'network',
  code: '503',
  label: 'Service Unavailable',
  message: 'The server is currently unable to handle the request.'
})

// 2. Attach a listener to specific error groups
ErrorCenter.addHandler('network', (cause) => {
  // Execute your UI reaction (e.g., showing a notification)
  alert(\`[NETWORK ERROR] \${cause.label}: \${cause.message}\`)
})

// 3. Trigger the error anywhere in your app code
ErrorCenter.on({ group: 'network', code: '503' })
`})}),`
`,c.jsxs(t.h2,{id:`architecture-errorcenter-vs-errorcenterinstance`,children:[`Architecture: `,c.jsx(t.code,{children:`ErrorCenter`}),` vs `,c.jsx(t.code,{children:`ErrorCenterInstance`})]}),`
`,c.jsx(t.p,{children:`The module is built on two primary layers: a static bridge wrapper and an instantiable core engine. Understanding which one to use is crucial for maintaining a clean architecture.`}),`
`,c.jsxs(t.h3,{id:`when-to-use-errorcenter-static-wrapper`,children:[`When to use `,c.jsx(t.code,{children:`ErrorCenter`}),` (Static Wrapper)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenter`}),` is a globally accessible static class that manages errors at the application level. It automatically initializes a singleton `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` internally.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Use cases:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Network Requests:`}),` Catching unhandled HTTP status codes (`,c.jsx(t.code,{children:`401`}),`, `,c.jsx(t.code,{children:`403`}),`, `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Application Initialization:`}),` Registering core auth boundaries or session expirations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Micro-frontend Synchronization:`}),` Sharing error contexts globally without needing to pass down props or inject dependencies.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`when-to-use-new-errorcenterinstance`,children:[`When to use `,c.jsx(t.code,{children:`new ErrorCenterInstance()`})]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterInstance`}),` is the underlying engine that actually manages the states and handlers. You can instantiate it directly to create `,c.jsx(t.strong,{children:`isolated`}),` error management zones.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Use cases:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Complex Forms & Validations:`}),` A specific form component wants to track and react exactly to its local validation failures without polluting the global error logs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Modular Sub-systems:`}),` Independent plugins, widgets, or third-party integrations running within the app.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unit Testing:`}),` Safely mocking and verifying error handler behaviors without side effects bleeding between test suites.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

// Isolated error environment for a specific module
const formErrorCenter = new ErrorCenterInstance()

formErrorCenter.add({
  group: 'validation',
  code: 'missing_field',
  message: 'This field is required.'
})

formErrorCenter.addHandler('validation', (cause) => {
  // Updates local UI state specifically for this form
  showLocalFieldError(cause)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};