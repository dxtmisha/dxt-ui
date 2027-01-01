import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getApiErrorRef - API Error Extraction`}),`
`,c.jsx(n.h1,{id:`getapierrorref`,children:c.jsx(n.code,{children:`getApiErrorRef`})}),`
`,c.jsxs(n.p,{children:[`A utility function that returns a computed reference (`,c.jsx(n.code,{children:`ComputedRef`}),`) to the `,c.jsx(n.code,{children:`ApiErrorItem`}),` from a reactive API response data wrapper. If the API response was successful or data is missing, it returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: RefType<ApiData<R> | undefined> | { readonly value: unknown }`}),` — Reactive API response data (`,c.jsx(n.code,{children:`Ref`}),` or `,c.jsx(n.code,{children:`ComputedRef`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ComputedRef<ApiErrorItem | undefined>`}),` — A computed reference to the `,c.jsx(n.code,{children:`ApiErrorItem`}),` or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};