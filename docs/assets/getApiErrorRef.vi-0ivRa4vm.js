import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/getApiErrorRef - Trích xuất lỗi API`}),`
`,c.jsx(t.h1,{id:`getapierrorref`,children:c.jsx(t.code,{children:`getApiErrorRef`})}),`
`,c.jsxs(t.p,{children:[`Một hàm tiện ích trả về một tham chiếu được tính toán (`,c.jsx(t.code,{children:`ComputedRef`}),`) đến đối tượng lỗi `,c.jsx(t.code,{children:`ApiErrorItem`}),` từ dữ liệu phản hồi API phản ứng. Nếu phản hồi API thành công hoặc thiếu dữ liệu, hàm sẽ trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: RefType<ApiData<R> | undefined> | { readonly value: unknown }`}),` — Dữ liệu phản hồi API phản ứng (`,c.jsx(t.code,{children:`Ref`}),` hoặc `,c.jsx(t.code,{children:`ComputedRef`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ComputedRef<ApiErrorItem | undefined>`}),` — Tham chiếu được tính toán đến `,c.jsx(t.code,{children:`ApiErrorItem`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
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