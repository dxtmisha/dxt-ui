import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isDifferent - Проверка на различие объектов`}),`
`,c.jsx(t.h1,{id:`isdifferent`,children:c.jsx(t.code,{children:`isDifferent`})}),`
`,c.jsx(t.p,{children:`Выполняет поверхностное сравнение объектов или изменяемых/readonly-массивов.`}),`
`,c.jsxs(t.p,{children:[`Сначала выполняется быстрая проверка на равенство ссылок $O(1)$. Если ссылки разные, сравниваются собственные перечисляемые строковые ключи. Символы и неперечисляемые свойства игнорируются. Значения совпадающих ключей проверяются через `,c.jsx(t.code,{children:`Object.is`}),`: `,c.jsx(t.code,{children:`NaN`}),` равен `,c.jsx(t.code,{children:`NaN`}),`, а `,c.jsx(t.code,{children:`+0`}),` отличается от `,c.jsx(t.code,{children:`-0`}),`. Вложенные объекты и функции сравниваются по ссылке. Отсутствующий ключ отличается от присутствующего ключа со значением `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Одинаковые nullish-аргументы дают `,c.jsx(t.code,{children:`false`}),`; `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),` отличаются друг от друга, объектов и массивов.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: ObjectItem<T> | readonly T[] | null`}),` — Текущий объект или массив.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`old?: ObjectItem<T> | readonly T[] | null`}),` — Предыдущий объект или массив.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Вернет `,c.jsx(t.code,{children:`true`}),`, если объекты отличаются (по количеству свойств, наличию ключей или значению хотя бы одного свойства), и `,c.jsx(t.code,{children:`false`}),`, если они идентичны.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDifferent } from '@dxtmisha/functional-basic'

const oldState = { id: 1, active: false }
const newState = { id: 1, active: true }

// Объекты отличаются в поле \`active\`
console.log(isDifferent(newState, oldState)) // true

const sameState = { id: 1, active: false }

// Собственные перечисляемые ключи и их значения совпадают
console.log(isDifferent(sameState, oldState)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};