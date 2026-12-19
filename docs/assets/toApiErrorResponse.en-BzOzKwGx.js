import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/toApiErrorResponse - Error Payload Normalization`}),`
`,c.jsx(n.h1,{id:`toapierrorresponse`,children:c.jsx(n.code,{children:`toApiErrorResponse`})}),`
`,c.jsxs(n.p,{children:[`Converts any thrown error or arbitrary rejection value into a standardized `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) object compatible with `,c.jsx(n.code,{children:`ApiDataValidation`}),` and `,c.jsx(n.code,{children:`isApiSuccess()`}),` in `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Preserves domain error codes and messages from `,c.jsx(n.code,{children:`ErrorCenterError`}),`, uses `,c.jsx(n.code,{children:`error.message`}),` for standard `,c.jsx(n.code,{children:`Error`}),` instances, accepts non-empty error strings directly, and safely masks objects or empty values with `,c.jsx(n.code,{children:`'SERVER_ERROR'`}),` / `,c.jsx(n.code,{children:`'Internal server error'`}),` without leaking stack traces or internal details.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — Optional caught error or thrown value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` — Normalized API error payload:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: 'error'`}),` — Semantic error status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string | number`}),` — Domain code from `,c.jsx(n.code,{children:`ErrorCenterError`}),`, or `,c.jsx(n.code,{children:`'SERVER_ERROR'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: string`}),` — Human-readable error message or `,c.jsx(n.code,{children:`'Internal server error'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from '@dxtmisha/cms-api'

toApiErrorResponse(new ErrorCenterError({ group: 'cms-user', code: 'notFound' }))
// { status: 'error', code: 'notFound', message: 'notFound' }

toApiErrorResponse(new Error('Database timeout'))
// { status: 'error', code: 'SERVER_ERROR', message: 'Database timeout' }

toApiErrorResponse()
// { status: 'error', code: 'SERVER_ERROR', message: 'Internal server error' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};