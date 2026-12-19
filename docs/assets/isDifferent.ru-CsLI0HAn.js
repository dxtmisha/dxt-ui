import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isDifferent - Проверка на различие объектов`}),`
`,c.jsx(n.h1,{id:`isdifferent`,children:c.jsx(n.code,{children:`isDifferent`})}),`
`,c.jsx(n.p,{children:`Выполняет поверхностное сравнение объектов или изменяемых/readonly-массивов.`}),`
`,c.jsxs(n.p,{children:[`Сначала выполняется быстрая проверка на равенство ссылок $O(1)$. Если ссылки разные, сравниваются собственные перечисляемые строковые ключи. Символы и неперечисляемые свойства игнорируются. Значения совпадающих ключей проверяются через `,c.jsx(n.code,{children:`Object.is`}),`: `,c.jsx(n.code,{children:`NaN`}),` равен `,c.jsx(n.code,{children:`NaN`}),`, а `,c.jsx(n.code,{children:`+0`}),` отличается от `,c.jsx(n.code,{children:`-0`}),`. Вложенные объекты и функции сравниваются по ссылке. Отсутствующий ключ отличается от присутствующего ключа со значением `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Одинаковые nullish-аргументы дают `,c.jsx(n.code,{children:`false`}),`; `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),` отличаются друг от друга, объектов и массивов.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: ObjectItem<T> | readonly T[] | null`}),` — Текущий объект или массив.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`old?: ObjectItem<T> | readonly T[] | null`}),` — Предыдущий объект или массив.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — Вернет `,c.jsx(n.code,{children:`true`}),`, если объекты отличаются (по количеству свойств, наличию ключей или значению хотя бы одного свойства), и `,c.jsx(n.code,{children:`false`}),`, если они идентичны.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDifferent } from '@dxtmisha/functional-basic'

const oldState = { id: 1, active: false }
const newState = { id: 1, active: true }

// Объекты отличаются в поле \`active\`
console.log(isDifferent(newState, oldState)) // true

const sameState = { id: 1, active: false }

// Собственные перечисляемые ключи и их значения совпадают
console.log(isDifferent(sameState, oldState)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};