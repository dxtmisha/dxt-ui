import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/toApiErrorResponse - Error Payload Normalization`}),`
`,c.jsx(t.h1,{id:`toapierrorresponse`,children:c.jsx(t.code,{children:`toApiErrorResponse`})}),`
`,c.jsxs(t.p,{children:[`Converts any thrown error or arbitrary rejection value into a standardized `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) object compatible with `,c.jsx(t.code,{children:`ApiDataValidation`}),` and `,c.jsx(t.code,{children:`isApiSuccess()`}),` in `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Preserves domain error codes and messages from `,c.jsx(t.code,{children:`ErrorCenterError`}),`, uses `,c.jsx(t.code,{children:`error.message`}),` for standard `,c.jsx(t.code,{children:`Error`}),` instances, accepts non-empty error strings directly, and safely masks objects or empty values with `,c.jsx(t.code,{children:`'SERVER_ERROR'`}),` / `,c.jsx(t.code,{children:`'Internal server error'`}),` without leaking stack traces or internal details.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — Optional caught error or thrown value.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` — Normalized API error payload:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: 'error'`}),` — Semantic error status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string | number`}),` — Domain code from `,c.jsx(t.code,{children:`ErrorCenterError`}),`, or `,c.jsx(t.code,{children:`'SERVER_ERROR'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: string`}),` — Human-readable error message or `,c.jsx(t.code,{children:`'Internal server error'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from '@dxtmisha/cms-api'

toApiErrorResponse(new ErrorCenterError({ group: 'cms-user', code: 'notFound' }))
// { status: 'error', code: 'notFound', message: 'notFound' }

toApiErrorResponse(new Error('Database timeout'))
// { status: 'error', code: 'SERVER_ERROR', message: 'Database timeout' }

toApiErrorResponse()
// { status: 'error', code: 'SERVER_ERROR', message: 'Internal server error' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};