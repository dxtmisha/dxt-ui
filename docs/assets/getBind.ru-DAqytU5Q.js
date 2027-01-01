import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getBind - Генерация привязок`}),`
`,c.jsx(t.h1,{id:`getbind`,children:c.jsx(t.code,{children:`getBind`})}),`
`,c.jsx(t.p,{children:`Базовая утилитарная функция для генерации объекта свойств для подкомпонента на основе обычных (нереактивных) значений. Она обрабатывает различные типы входных данных и обеспечивает согласованную структуру для привязки свойств.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | R | undefined | null`}),` — Входное значение для привязки. Может быть примитивом или объектом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameExtra: ItemList | string | undefined = {}`}),` — Дополнительные свойства для объединения или имя свойства, если `,c.jsx(t.code,{children:`value`}),` не является объектом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string = 'value'`}),` — Имя свойства по умолчанию (по умолчанию `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`except: boolean = false`}),` — Если true, пропускает проверку на наличие первичного ключа в объекте `,c.jsx(t.code,{children:`value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ConstrBind<R>`}),` — Объект, содержащий свойства, готовые к привязке.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getBind } from '@dxtmisha/functional'

// Вариант 1: Простое значение
const bind1 = getBind('Привет', {}, 'label') 
// Результат: { label: 'Привет' }

// Вариант 2: Объект с дополнительными свойствами
const bind2 = getBind({ id: 1 }, { class: 'active' }, 'id')
// Результат: { class: 'active', id: 1 }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};