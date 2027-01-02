import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFilled - Проверка заполненности`}),`
`,c.jsx(t.h1,{id:`isfilled`,children:c.jsx(t.code,{children:`isFilled`})}),`
`,c.jsx(t.p,{children:`Универсальная утилита для проверки того, «заполнено» ли переданное значение. Функция умеет корректно обрабатывать различные типы данных: числа, строки, булевы значения, массивы и объекты.`}),`
`,c.jsxs(t.p,{children:[`В отличие от стандартной проверки на truthy/falsy значения (`,c.jsx(t.code,{children:`if (value)`}),`), функция дополнительно:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Считает массивы пустыми (`,c.jsx(t.code,{children:`false`}),`), если их длина равна 0.`]}),`
`,c.jsxs(t.li,{children:[`Считает коллекции (`,c.jsx(t.code,{children:`Map`}),`, `,c.jsx(t.code,{children:`Set`}),`) пустыми (`,c.jsx(t.code,{children:`false`}),`), если их размер `,c.jsx(t.code,{children:`.size`}),` равен 0.`]}),`
`,c.jsxs(t.li,{children:[`Считает объекты пустыми (`,c.jsx(t.code,{children:`false`}),`), если у них нет собственных свойств или все их значения равны `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Считает объекты `,c.jsx(t.code,{children:`Date`}),` заполненными (`,c.jsx(t.code,{children:`true`}),`), если дата валидна (не `,c.jsx(t.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Распознает специальные строковые паттерны, такие как `,c.jsx(t.code,{children:`'undefined'`}),`, `,c.jsx(t.code,{children:`'null'`}),`, `,c.jsx(t.code,{children:`'false'`}),`, `,c.jsx(t.code,{children:`'[]'`}),` и по умолчанию считает их пустыми (`,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Позволяет настроить поведение для строкового значения `,c.jsx(t.code,{children:`'0'`}),` через аргумент `,c.jsx(t.code,{children:`zeroTrue`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Входное значение любого типа для проверки (необязательно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`zeroTrue?: boolean`}),` — (Необязательно) Если передано `,c.jsx(t.code,{children:`true`}),`, строковое значение `,c.jsx(t.code,{children:`'0'`}),` будет считаться заполненным (вернет `,c.jsx(t.code,{children:`true`}),`), а не пустым.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is Exclude<T, EmptyValue>`}),`) — Возвращает `,c.jsx(t.code,{children:`true`}),`, если поле имеет значимое заполнение, и `,c.jsx(t.code,{children:`false`}),`, если данных нет. Успешная проверка сужает (type guard) тип значения, исключая пустые типы (EmptyValue).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFilled } from '@dxtmisha/functional-basic'

console.log(isFilled('Текст')) // true
console.log(isFilled(100)) // true
console.log(isFilled([1, 2, 3])) // true
console.log(isFilled({ data: 'ok' })) // true
console.log(isFilled(new Date())) // true

// Примеры пустых значений
console.log(isFilled('')) // false
console.log(isFilled([])) // false
console.log(isFilled({ a: null })) // false
console.log(isFilled('null')) // false
console.log(isFilled('0')) // false
console.log(isFilled(new Date('invalid'))) // false

// Использование zeroTrue
console.log(isFilled('0', true)) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};