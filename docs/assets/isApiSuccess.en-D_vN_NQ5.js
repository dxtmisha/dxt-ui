import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isApiSuccess - Check if API response is successful`}),`
`,c.jsx(t.h1,{id:`isapisuccess`,children:c.jsx(t.code,{children:`isApiSuccess`})}),`
`,c.jsx(t.p,{children:`Checks if the API response is successful.`}),`
`,c.jsx(t.p,{children:`The check is performed according to the following strict priority rules:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`If the data is an array, it is considered a success (`,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[`If the data is null, undefined, or not an object, it returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit Failure Priority:`}),` If explicit failure indicators are present (`,c.jsx(t.code,{children:`success === false`}),`, `,c.jsx(t.code,{children:`status === 'error'`}),`, `,c.jsx(t.code,{children:`status === 'warning'`}),`, or `,c.jsx(t.code,{children:`errorObject`}),`), the function returns `,c.jsx(t.code,{children:`false`}),` (even if the HTTP status is 200).`]}),`
`,c.jsxs(t.li,{children:[`If explicit success indicators are present (`,c.jsx(t.code,{children:`status === 'success'`}),` or `,c.jsx(t.code,{children:`success === true`}),`), it returns `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[`If the `,c.jsx(t.code,{children:`statusObject`}),` field is present, success is determined by the HTTP status code (2xx range: 200 to 299).`]}),`
`,c.jsxs(t.li,{children:[`If none of the status fields are present, success is determined by the global API status (`,c.jsx(t.code,{children:`Api.getStatus().getStatus()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T | ApiData<T> (T = unknown)`}),` — a value to check or an API response wrapper.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the response is successful, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isApiSuccess } from '@dxtmisha/functional-basic'

// Arrays and explicit success
console.log(isApiSuccess([])) // true
console.log(isApiSuccess({ status: 'success' })) // true
console.log(isApiSuccess({ success: true })) // true

// Successful HTTP 2xx status in statusObject
console.log(isApiSuccess({ statusObject: { status: 200 } })) // true

// Failure priority over HTTP 200 status
console.log(isApiSuccess({ success: false, statusObject: { status: 200 } })) // false
console.log(isApiSuccess({ status: 'error', statusObject: { status: 200 } })) // false

// Invalid / empty values
console.log(isApiSuccess(null)) // false
console.log(isApiSuccess(undefined)) // false
`})}),`
`,c.jsxs(t.p,{children:[`Numeric HTTP status strings are converted with `,c.jsx(t.code,{children:`Number()`}),`. The presence of a `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`success`}),`, or `,c.jsx(t.code,{children:`statusObject`}),` key, even with an `,c.jsx(t.code,{children:`undefined`}),` value, disables fallback to the current `,c.jsx(t.code,{children:`Api`}),` status. A local `,c.jsx(t.code,{children:`statusObject.status`}),` is evaluated independently of that global status. Arrays are considered successful under this function's separate array contract.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};