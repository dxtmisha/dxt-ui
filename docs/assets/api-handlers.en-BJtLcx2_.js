import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/6. API Handlers & Errors`}),`
`,c.jsx(n.h1,{id:`api-handlers--errors`,children:`API Handlers & Errors`}),`
`,c.jsxs(n.p,{children:[`All API endpoints in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` follow a unified response envelope and centralized error handling.`]}),`
`,c.jsxs(n.h2,{id:`standard-response-envelope-executecmsapi`,children:[`Standard Response Envelope (`,c.jsx(n.code,{children:`executeCmsApi`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`executeCmsApi`}),` wraps any synchronous or asynchronous operation and guarantees a predictable `,c.jsx(n.code,{children:`CmsApiResponse<T>`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Success`}),`: `,c.jsx(n.code,{children:`{ status: 'success', data }`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Error`}),`: `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` (converted via `,c.jsx(n.code,{children:`toApiErrorResponse`}),`)`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { executeCmsApi } from '@dxtmisha/cms-api'

export async function getStatus() {
  return await executeCmsApi(async () => ({ ok: true }))
}
`})}),`
`,c.jsx(n.h2,{id:`generic-crud-executors`,children:`Generic CRUD Executors`}),`
`,c.jsxs(n.p,{children:[`Reusable executors in `,c.jsx(n.code,{children:`functions/api/common/`}),` eliminate boilerplate when building new endpoints:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiList`}),` — paginated, searchable, sortable list queries`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin`}),` — list queries scoped by `,c.jsx(n.code,{children:`createdOriginId`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiGet`}),` / `,c.jsx(n.code,{children:`executeCmsApiGetByCode`}),` — single record lookup by `,c.jsx(n.code,{children:`id`}),` or `,c.jsx(n.code,{children:`code`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiCreate`}),` — record creation`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiUpdate`}),` — record update`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiDelete`}),` — record deletion`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`error-registration-registercmserrorcauses`,children:[`Error Registration (`,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`registerCmsErrorCauses()`}),` registers all CMS error groups (`,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`permission`}),`, `,c.jsx(n.code,{children:`role`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`verification`}),`, `,c.jsx(n.code,{children:`createdOrigin`}),`) with `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};