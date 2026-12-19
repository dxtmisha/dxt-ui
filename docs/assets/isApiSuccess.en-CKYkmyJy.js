import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Types & Checks/isApiSuccess - Check if API response is successful`}),`
`,c.jsx(n.h1,{id:`isapisuccess`,children:c.jsx(n.code,{children:`isApiSuccess`})}),`
`,c.jsx(n.p,{children:`Checks if the API response is successful.`}),`
`,c.jsx(n.p,{children:`The check is performed according to the following strict priority rules:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`If the data is an array, it is considered a success (`,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[`If the data is null, undefined, or not an object, it returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit Failure Priority:`}),` If explicit failure indicators are present (`,c.jsx(n.code,{children:`success === false`}),`, `,c.jsx(n.code,{children:`status === 'error'`}),`, `,c.jsx(n.code,{children:`status === 'warning'`}),`, or `,c.jsx(n.code,{children:`errorObject`}),`), the function returns `,c.jsx(n.code,{children:`false`}),` (even if the HTTP status is 200).`]}),`
`,c.jsxs(n.li,{children:[`If explicit success indicators are present (`,c.jsx(n.code,{children:`status === 'success'`}),` or `,c.jsx(n.code,{children:`success === true`}),`), it returns `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[`If the `,c.jsx(n.code,{children:`statusObject`}),` field is present, success is determined by the HTTP status code (2xx range: 200 to 299).`]}),`
`,c.jsxs(n.li,{children:[`If none of the status fields are present, success is determined by the global API status (`,c.jsx(n.code,{children:`Api.getStatus().getStatus()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: T | ApiData<T> (T = unknown)`}),` — a value to check or an API response wrapper.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the response is successful, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isApiSuccess } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.p,{children:[`Numeric HTTP status strings are converted with `,c.jsx(n.code,{children:`Number()`}),`. The presence of a `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`success`}),`, or `,c.jsx(n.code,{children:`statusObject`}),` key, even with an `,c.jsx(n.code,{children:`undefined`}),` value, disables fallback to the current `,c.jsx(n.code,{children:`Api`}),` status. A local `,c.jsx(n.code,{children:`statusObject.status`}),` is evaluated independently of that global status. Arrays are considered successful under this function's separate array contract.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};