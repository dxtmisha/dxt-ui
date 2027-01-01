import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/toRefItem - Нормализация реактивной переменной Ref`}),`
`,c.jsx(t.h1,{id:`torefitem`,children:c.jsx(t.code,{children:`toRefItem`})}),`
`,c.jsxs(t.p,{children:[`Утилитарная функция, которая гарантирует, что значение является реактивной переменной `,c.jsx(t.code,{children:`Ref`}),`. Если входное значение уже является `,c.jsx(t.code,{children:`Ref`}),`, оно возвращается как есть. Если входное значение является обычным значением, оно оборачивается в новую переменную `,c.jsx(t.code,{children:`Ref`}),`. Это полезно для функций, которые ожидают реактивную ссылку в качестве аргумента.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: RefOrNormal<T>`}),` — Реактивная переменная (`,c.jsx(t.code,{children:`Ref`}),`) или обычное значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Ref<T>`}),` — Реактивная переменная `,c.jsx(t.code,{children:`Ref`}),`, содержащая значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Возвращает исходный ref
const normalized2 = toRefItem(ordinaryValue) // Возвращает новый ref(20)

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};