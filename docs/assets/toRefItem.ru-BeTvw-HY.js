import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/toRefItem - Нормализация реактивной переменной Ref`}),`
`,c.jsx(n.h1,{id:`torefitem`,children:c.jsx(n.code,{children:`toRefItem`})}),`
`,c.jsxs(n.p,{children:[`Утилитарная функция, которая гарантирует, что значение является реактивной переменной `,c.jsx(n.code,{children:`Ref`}),`. Если входное значение уже является `,c.jsx(n.code,{children:`Ref`}),`, оно возвращается как есть. Если входное значение является обычным значением, оно оборачивается в новую переменную `,c.jsx(n.code,{children:`Ref`}),`. Это полезно для функций, которые ожидают реактивную ссылку в качестве аргумента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: RefOrNormal<T>`}),` — Реактивная переменная (`,c.jsx(n.code,{children:`Ref`}),`) или обычное значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Ref<T>`}),` — Реактивная переменная `,c.jsx(n.code,{children:`Ref`}),`, содержащая значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { toRefItem } from '@dxtmisha/functional'

const existingRef = ref(10)
const ordinaryValue = 20

const normalized1 = toRefItem(existingRef)   // Возвращает исходный ref
const normalized2 = toRefItem(ordinaryValue) // Возвращает новый ref(20)

console.log(normalized1.value) // 10
console.log(normalized2.value) // 20
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};