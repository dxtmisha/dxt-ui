import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/registerCmsErrorCauses - Error Cause Registration`}),`
`,c.jsx(t.h1,{id:`registercmserrorcauses`,children:c.jsx(t.code,{children:`registerCmsErrorCauses`})}),`
`,c.jsxs(t.p,{children:[`Registers CMS domain error cause definitions (`,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`) into the target `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` without overwriting previously registered entries. Checks `,c.jsx(t.code,{children:`errorCenter.has(cause.code, cause.group)`}),` before calling `,c.jsx(t.code,{children:`errorCenter.add(cause)`}),`, making repeated initialization idempotent and allowing applications to customize messages prior to registration.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter: ErrorCenterInstance = ErrorCenter.getItem()`}),` — Target `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (defaults to the global `,c.jsx(t.code,{children:`ErrorCenter`}),` singleton).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes: ErrorCenterCauseList = cmsErrorCauseList`}),` — List of error cause definitions to register (defaults to the combined CMS error causes across created origins, DB operations, permissions, roles, users, and verification).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// Register all default CMS error causes in the global ErrorCenter
registerCmsErrorCauses()

// Or register inside an isolated ErrorCenterInstance
const customCenter = new ErrorCenterInstance()
registerCmsErrorCauses(customCenter)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};