import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getApiErrorRef - API Error Extraction`}),`
`,c.jsx(t.h1,{id:`getapierrorref`,children:c.jsx(t.code,{children:`getApiErrorRef`})}),`
`,c.jsxs(t.p,{children:[`A utility function that returns a computed reference (`,c.jsx(t.code,{children:`ComputedRef`}),`) to the `,c.jsx(t.code,{children:`ApiErrorItem`}),` from a reactive API response data wrapper. If the API response was successful or data is missing, it returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: RefType<ApiData<R> | undefined> | { readonly value: unknown }`}),` — Reactive API response data (`,c.jsx(t.code,{children:`Ref`}),` or `,c.jsx(t.code,{children:`ComputedRef`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ComputedRef<ApiErrorItem | undefined>`}),` — A computed reference to the `,c.jsx(t.code,{children:`ApiErrorItem`}),` or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getApiErrorRef } from '@dxtmisha/functional'

const apiData = ref({
  status: 'error',
  errorObject: {
    getCode: () => 'AUTH_REQUIRED',
    getMessage: () => 'Authentication is required',
    getStatus: () => 401
  }
})

const error = getApiErrorRef(apiData)
console.log(error.value?.getCode())    // 'AUTH_REQUIRED'
console.log(error.value?.getMessage()) // 'Authentication is required'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};