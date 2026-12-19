import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/registerCmsErrorCauses - Error Cause Registration`}),`
`,c.jsx(n.h1,{id:`registercmserrorcauses`,children:c.jsx(n.code,{children:`registerCmsErrorCauses`})}),`
`,c.jsxs(n.p,{children:[`Registers CMS domain error cause definitions (`,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`) into the target `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` without overwriting previously registered entries. Checks `,c.jsx(n.code,{children:`errorCenter.has(cause.code, cause.group)`}),` before calling `,c.jsx(n.code,{children:`errorCenter.add(cause)`}),`, making repeated initialization idempotent and allowing applications to customize messages prior to registration.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter: ErrorCenterInstance = ErrorCenter.getItem()`}),` — Target `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` (defaults to the global `,c.jsx(n.code,{children:`ErrorCenter`}),` singleton).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes: ErrorCenterCauseList = cmsErrorCauseList`}),` — List of error cause definitions to register (defaults to the combined CMS error causes across created origins, DB operations, permissions, roles, users, and verification).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// Register all default CMS error causes in the global ErrorCenter
registerCmsErrorCauses()

// Or register inside an isolated ErrorCenterInstance
const customCenter = new ErrorCenterInstance()
registerCmsErrorCauses(customCenter)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};