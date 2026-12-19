import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/6. Error Center`}),`
`,c.jsx(n.h1,{id:`error-center`,children:`Error Center`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ErrorCenter`}),` module provides a centralized, robust system for managing application errors. It allows you to create dictionary-style mappings of error codes to user-friendly messages, categorize errors into groups, and deploy targeted listeners to handle them exactly where needed.`]}),`
`,c.jsx(n.h2,{id:`quick-start`,children:`Quick Start`}),`
`,c.jsxs(n.p,{children:[`The fastest way to get started is by using the static `,c.jsx(n.code,{children:`ErrorCenter`}),` class, which acts as a global singleton across your entire application.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.h2,{id:`architecture-errorcenter-vs-errorcenterinstance`,children:[`Architecture: `,c.jsx(n.code,{children:`ErrorCenter`}),` vs `,c.jsx(n.code,{children:`ErrorCenterInstance`})]}),`
`,c.jsx(n.p,{children:`The module is built on two primary layers: a static bridge wrapper and an instantiable core engine. Understanding which one to use is crucial for maintaining a clean architecture.`}),`
`,c.jsxs(n.h3,{id:`when-to-use-errorcenter-static-wrapper`,children:[`When to use `,c.jsx(n.code,{children:`ErrorCenter`}),` (Static Wrapper)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenter`}),` is a globally accessible static class that manages errors at the application level. It automatically initializes a singleton `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` internally.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Use cases:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Network Requests:`}),` Catching unhandled HTTP status codes (`,c.jsx(n.code,{children:`401`}),`, `,c.jsx(n.code,{children:`403`}),`, `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Application Initialization:`}),` Registering core auth boundaries or session expirations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Micro-frontend Synchronization:`}),` Sharing error contexts globally without needing to pass down props or inject dependencies.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`when-to-use-new-errorcenterinstance`,children:[`When to use `,c.jsx(n.code,{children:`new ErrorCenterInstance()`})]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterInstance`}),` is the underlying engine that actually manages the states and handlers. You can instantiate it directly to create `,c.jsx(n.strong,{children:`isolated`}),` error management zones.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Use cases:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Complex Forms & Validations:`}),` A specific form component wants to track and react exactly to its local validation failures without polluting the global error logs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Modular Sub-systems:`}),` Independent plugins, widgets, or third-party integrations running within the app.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unit Testing:`}),` Safely mocking and verifying error handler behaviors without side effects bleeding between test suites.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};