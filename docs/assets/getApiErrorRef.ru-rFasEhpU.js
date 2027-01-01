import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getApiErrorRef - Извлечение ошибки API`}),`
`,c.jsx(t.h1,{id:`getapierrorref`,children:c.jsx(t.code,{children:`getApiErrorRef`})}),`
`,c.jsxs(t.p,{children:[`Возвращает вычисляемую ссылку (`,c.jsx(t.code,{children:`ComputedRef`}),`) на объект ошибки `,c.jsx(t.code,{children:`ApiErrorItem`}),` из реактивного ответа API. Если ответ API завершился успешно или данные отсутствуют, возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: RefType<ApiData<R> | undefined> | { readonly value: unknown }`}),` — Реактивные данные ответа API (`,c.jsx(t.code,{children:`Ref`}),` или `,c.jsx(t.code,{children:`ComputedRef`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ComputedRef<ApiErrorItem | undefined>`}),` — Вычисляемая ссылка на элемент ошибки `,c.jsx(t.code,{children:`ApiErrorItem`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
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