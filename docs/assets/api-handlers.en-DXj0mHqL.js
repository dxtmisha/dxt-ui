import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/6. API Handlers & Errors`}),`
`,c.jsx(t.h1,{id:`api-handlers--errors`,children:`API Handlers & Errors`}),`
`,c.jsxs(t.p,{children:[`All API endpoints in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` follow a unified response envelope and centralized error handling.`]}),`
`,c.jsxs(t.h2,{id:`standard-response-envelope-executecmsapi`,children:[`Standard Response Envelope (`,c.jsx(t.code,{children:`executeCmsApi`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`executeCmsApi`}),` wraps any synchronous or asynchronous operation and guarantees a predictable `,c.jsx(t.code,{children:`CmsApiResponse<T>`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Success`}),`: `,c.jsx(t.code,{children:`{ status: 'success', data }`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Error`}),`: `,c.jsx(t.code,{children:`{ status: 'error', code, message, retryAfterMs? }`}),` (converted via `,c.jsx(t.code,{children:`toApiErrorResponse`}),`)`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { executeCmsApi } from '@dxtmisha/cms-api'

export async function getStatus() {
  return await executeCmsApi(async () => ({ ok: true }))
}
`})}),`
`,c.jsx(t.h2,{id:`generic-crud-executors`,children:`Generic CRUD Executors`}),`
`,c.jsxs(t.p,{children:[`Reusable executors in `,c.jsx(t.code,{children:`functions/api/common/`}),` eliminate boilerplate when building new endpoints:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiList`}),` — paginated, searchable, sortable list queries`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin`}),` — list queries scoped by `,c.jsx(t.code,{children:`createdOriginId`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiGet`}),` / `,c.jsx(t.code,{children:`executeCmsApiGetByCode`}),` — single record lookup by `,c.jsx(t.code,{children:`id`}),` or `,c.jsx(t.code,{children:`code`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiCreate`}),` — record creation`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiUpdate`}),` — record update`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiDelete`}),` — record deletion`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`error-registration-registercmserrorcauses`,children:[`Error Registration (`,c.jsx(t.code,{children:`registerCmsErrorCauses`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`registerCmsErrorCauses()`}),` registers all CMS error groups (`,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`permission`}),`, `,c.jsx(t.code,{children:`role`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`verification`}),`, `,c.jsx(t.code,{children:`createdOrigin`}),`) with `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};