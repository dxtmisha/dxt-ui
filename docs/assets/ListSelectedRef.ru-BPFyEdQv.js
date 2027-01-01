import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/ListSelectedRef - Проверка выбора`}),`
`,c.jsx(t.h1,{id:`класс-listselectedref`,children:`Класс ListSelectedRef`}),`
`,c.jsx(t.p,{children:`Создайте один экземпляр для источника выбранных значений и используйте его для всех строк.`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(selected: RefOrNormalOrFunction<ListSelectedList | undefined>)`})}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Индекс массива создаётся при первой проверке. Для обновления замените значение в ref или измените реактивный массив.`}),`
`,c.jsxs(t.li,{children:[`Для одиночного значения вызывается `,c.jsx(t.code,{children:`isSelected`}),`. Числовые строки совпадают с числами, логические значения сравниваются отдельно.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`hasvalue-listselecteditem-boolean`,children:c.jsx(t.code,{children:`has(value: ListSelectedItem): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, выбран ли элемент с указанным идентификатором.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value`}),` — Идентификатор строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` при совпадении.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { ref } from 'vue'
import { ListSelectedRef } from '@dxtmisha/functional'

const selected = ref(['01'])
const selection = new ListSelectedRef(selected)
selection.has(1) // true
selected.value = ['2']
selection.has(1) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};