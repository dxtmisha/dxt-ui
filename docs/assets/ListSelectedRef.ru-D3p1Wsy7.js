import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/ListSelectedRef - Проверка выбора`}),`
`,c.jsx(n.h1,{id:`класс-listselectedref`,children:`Класс ListSelectedRef`}),`
`,c.jsx(n.p,{children:`Создайте один экземпляр для источника выбранных значений и используйте его для всех строк.`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(selected: RefOrNormalOrFunction<ListSelectedList | undefined>)`})}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Индекс массива создаётся при первой проверке. Для обновления замените значение в ref или измените реактивный массив.`}),`
`,c.jsxs(n.li,{children:[`Для одиночного значения вызывается `,c.jsx(n.code,{children:`isSelected`}),`. Числовые строки совпадают с числами, логические значения сравниваются отдельно.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`hasvalue-listselecteditem-boolean`,children:c.jsx(n.code,{children:`has(value: ListSelectedItem): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, выбран ли элемент с указанным идентификатором.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),` — Идентификатор строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` при совпадении.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { ref } from 'vue'
import { ListSelectedRef } from '@dxtmisha/functional'

const selected = ref(['01'])
const selection = new ListSelectedRef(selected)
selection.has(1) // true
selected.value = ['2']
selection.has(1) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};