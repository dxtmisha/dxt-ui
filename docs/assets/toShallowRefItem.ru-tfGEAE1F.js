import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/toShallowRefItem - Нормализация поверхностной реактивной переменной ShallowRef`}),`
`,c.jsx(t.h1,{id:`toshallowrefitem`,children:c.jsx(t.code,{children:`toShallowRefItem`})}),`
`,c.jsxs(t.p,{children:[`Утилитарная функция, которая гарантирует, что значение является поверхностной реактивной переменной `,c.jsx(t.code,{children:`ShallowRef`}),`. Если входное значение уже является `,c.jsx(t.code,{children:`Ref`}),` или `,c.jsx(t.code,{children:`ShallowRef`}),`, оно возвращается как есть. Если входное значение является обычным значением, оно оборачивается в новый `,c.jsx(t.code,{children:`shallowRef`}),` без глубокого проксирования вложенных свойств объекта.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: RefOrNormal<T>`}),` — Реактивная переменная (`,c.jsx(t.code,{children:`Ref`}),`), поверхностная ссылка (`,c.jsx(t.code,{children:`ShallowRef`}),`) или обычное значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ShallowRef<T>`}),` — Поверхностная реактивная переменная, содержащая значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { shallowRef } from 'vue'
import { toShallowRefItem } from '@dxtmisha/functional'

const existingShallow = shallowRef({ count: 1 })
const largeDataset = { items: [1, 2, 3], meta: { total: 3 } }

const normalized1 = toShallowRefItem(existingShallow) // Возвращает исходный shallowRef
const normalized2 = toShallowRefItem(largeDataset)    // Возвращает новый shallowRef без глубокого проксирования

// Реактивность срабатывает только при замене корневого значения .value:
normalized2.value = { items: [1, 2, 3, 4], meta: { total: 4 } }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};