import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getApiErrorRef - Trích xuất lỗi API`}),`
`,c.jsx(n.h1,{id:`getapierrorref`,children:c.jsx(n.code,{children:`getApiErrorRef`})}),`
`,c.jsxs(n.p,{children:[`Một hàm tiện ích trả về một tham chiếu được tính toán (`,c.jsx(n.code,{children:`ComputedRef`}),`) đến đối tượng lỗi `,c.jsx(n.code,{children:`ApiErrorItem`}),` từ dữ liệu phản hồi API phản ứng. Nếu phản hồi API thành công hoặc thiếu dữ liệu, hàm sẽ trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: RefType<ApiData<R> | undefined> | { readonly value: unknown }`}),` — Dữ liệu phản hồi API phản ứng (`,c.jsx(n.code,{children:`Ref`}),` hoặc `,c.jsx(n.code,{children:`ComputedRef`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ComputedRef<ApiErrorItem | undefined>`}),` — Tham chiếu được tính toán đến `,c.jsx(n.code,{children:`ApiErrorItem`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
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