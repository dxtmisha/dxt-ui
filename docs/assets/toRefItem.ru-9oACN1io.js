import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/toRefItem - Нормализация реактивной переменной Ref`}),`
`,c.jsx(r.h1,{id:`torefitem`,children:c.jsx(r.code,{children:`toRefItem`})}),`
`,c.jsxs(r.p,{children:[`Утилитарная функция, которая гарантирует, что значение является реактивной переменной `,c.jsx(r.code,{children:`Ref`}),`. Если входное значение уже является `,c.jsx(r.code,{children:`Ref`}),`, оно возвращается как есть. Если входное значение является обычным значением, оно оборачивается в новую переменную `,c.jsx(r.code,{children:`Ref`}),`. Это полезно для функций, которые ожидают реактивную ссылку в качестве аргумента.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`item: RefOrNormal<T>`}),` — Реактивная переменная (`,c.jsx(r.code,{children:`Ref`}),`) или обычное значение.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`Ref<T>`}),` — Реактивная переменная `,c.jsx(r.code,{children:`Ref`}),`, содержащая значение.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Возвращает исходный ref
const normalized2 = toRefItem(ordinaryValue) // Возвращает новый ref(20)

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};