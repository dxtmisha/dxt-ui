import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getApiErrorRef - Извлечение ошибки API`}),`
`,c.jsx(n.h1,{id:`getapierrorref`,children:c.jsx(n.code,{children:`getApiErrorRef`})}),`
`,c.jsxs(n.p,{children:[`Возвращает вычисляемую ссылку (`,c.jsx(n.code,{children:`ComputedRef`}),`) на объект ошибки `,c.jsx(n.code,{children:`ApiErrorItem`}),` из реактивного ответа API. Если ответ API завершился успешно или данные отсутствуют, возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: RefType<ApiData<R> | undefined> | { readonly value: unknown }`}),` — Реактивные данные ответа API (`,c.jsx(n.code,{children:`Ref`}),` или `,c.jsx(n.code,{children:`ComputedRef`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ComputedRef<ApiErrorItem | undefined>`}),` — Вычисляемая ссылка на элемент ошибки `,c.jsx(n.code,{children:`ApiErrorItem`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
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