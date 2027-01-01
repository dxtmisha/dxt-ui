import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/toShallowRefItem - Нормализация поверхностной реактивной переменной ShallowRef`}),`
`,c.jsx(n.h1,{id:`toshallowrefitem`,children:c.jsx(n.code,{children:`toShallowRefItem`})}),`
`,c.jsxs(n.p,{children:[`Утилитарная функция, которая гарантирует, что значение является поверхностной реактивной переменной `,c.jsx(n.code,{children:`ShallowRef`}),`. Если входное значение уже является `,c.jsx(n.code,{children:`Ref`}),` или `,c.jsx(n.code,{children:`ShallowRef`}),`, оно возвращается как есть. Если входное значение является обычным значением, оно оборачивается в новый `,c.jsx(n.code,{children:`shallowRef`}),` без глубокого проксирования вложенных свойств объекта.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: RefOrNormal<T>`}),` — Реактивная переменная (`,c.jsx(n.code,{children:`Ref`}),`), поверхностная ссылка (`,c.jsx(n.code,{children:`ShallowRef`}),`) или обычное значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ShallowRef<T>`}),` — Поверхностная реактивная переменная, содержащая значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { shallowRef } from 'vue'
import { toShallowRefItem } from '@dxtmisha/functional'

const existingShallow = shallowRef({ count: 1 })
const largeDataset = { items: [1, 2, 3], meta: { total: 3 } }

const normalized1 = toShallowRefItem(existingShallow) // Возвращает исходный shallowRef
const normalized2 = toShallowRefItem(largeDataset)    // Возвращает новый shallowRef без глубокого проксирования

// Реактивность срабатывает только при замене корневого значения .value:
normalized2.value = { items: [1, 2, 3, 4], meta: { total: 4 } }
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};