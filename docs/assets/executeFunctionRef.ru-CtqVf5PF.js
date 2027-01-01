import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/executeFunctionRef - Разрешение функции и ссылки`}),`
`,c.jsx(r.h1,{id:`executefunctionref`,children:c.jsx(r.code,{children:`executeFunctionRef`})}),`
`,c.jsxs(r.p,{children:[`Утилитарная функция, которая выполняет аргумент, если он является функцией, и распаковывает полученную Vue-переменную `,c.jsx(r.code,{children:`Ref`}),`, если она реактивна. Если аргумент представляет собой реактивную ссылку `,c.jsx(r.code,{children:`Ref`}),` или обычное значение, она распаковывает или возвращает его напрямую. Это крайне полезно для получения конечного значения, которое может быть статическим, реактивным или динамически возвращаться функцией-геттером.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`data: RefOrNormalOrFunction<T>`}),` — Реактивная переменная (`,c.jsx(r.code,{children:`Ref`}),`), обычное значение или функция, возвращающая их.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Возвращает:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`T`}),` — Полностью разрешенное и распакованное значение.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeFunctionRef } from '@dxtmisha/functional'

const count = ref(10)
const normalValue = 20
const getter = () => ref(30)

console.log(executeFunctionRef(count))       // 10
console.log(executeFunctionRef(normalValue)) // 20
console.log(executeFunctionRef(getter))      // 30
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};