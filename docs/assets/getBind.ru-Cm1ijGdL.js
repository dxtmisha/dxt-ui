import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getBind - Генерация привязок`}),`
`,c.jsx(n.h1,{id:`getbind`,children:c.jsx(n.code,{children:`getBind`})}),`
`,c.jsx(n.p,{children:`Базовая утилитарная функция для генерации объекта свойств для подкомпонента на основе обычных (нереактивных) значений. Она обрабатывает различные типы входных данных и обеспечивает согласованную структуру для привязки свойств.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | R | undefined | null`}),` — Входное значение для привязки. Может быть примитивом или объектом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameExtra: ItemList | string | undefined = {}`}),` — Дополнительные свойства для объединения или имя свойства, если `,c.jsx(n.code,{children:`value`}),` не является объектом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string = 'value'`}),` — Имя свойства по умолчанию (по умолчанию `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`except: boolean = false`}),` — Если true, пропускает проверку на наличие первичного ключа в объекте `,c.jsx(n.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ConstrBind<R>`}),` — Объект, содержащий свойства, готовые к привязке.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getBind } from '@dxtmisha/functional'

// Вариант 1: Простое значение
const bind1 = getBind('Привет', {}, 'label') 
// Результат: { label: 'Привет' }

// Вариант 2: Объект с дополнительными свойствами
const bind2 = getBind({ id: 1 }, { class: 'active' }, 'id')
// Результат: { class: 'active', id: 1 }
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};