import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFilled - Проверка заполненности`}),`
`,c.jsx(n.h1,{id:`isfilled`,children:c.jsx(n.code,{children:`isFilled`})}),`
`,c.jsx(n.p,{children:`Универсальная утилита для проверки того, «заполнено» ли переданное значение. Функция умеет корректно обрабатывать различные типы данных: числа, строки, булевы значения, массивы и объекты.`}),`
`,c.jsxs(n.p,{children:[`В отличие от стандартной проверки на truthy/falsy значения (`,c.jsx(n.code,{children:`if (value)`}),`), функция дополнительно:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Считает массивы пустыми (`,c.jsx(n.code,{children:`false`}),`), если их длина равна 0.`]}),`
`,c.jsxs(n.li,{children:[`Считает коллекции (`,c.jsx(n.code,{children:`Map`}),`, `,c.jsx(n.code,{children:`Set`}),`) пустыми (`,c.jsx(n.code,{children:`false`}),`), если их размер `,c.jsx(n.code,{children:`.size`}),` равен 0.`]}),`
`,c.jsxs(n.li,{children:[`Считает объекты пустыми (`,c.jsx(n.code,{children:`false`}),`), если у них нет собственных свойств или все их значения равны `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Считает объекты `,c.jsx(n.code,{children:`Date`}),` заполненными (`,c.jsx(n.code,{children:`true`}),`), если дата валидна (не `,c.jsx(n.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Распознает специальные строковые паттерны, такие как `,c.jsx(n.code,{children:`'undefined'`}),`, `,c.jsx(n.code,{children:`'null'`}),`, `,c.jsx(n.code,{children:`'false'`}),`, `,c.jsx(n.code,{children:`'[]'`}),` и по умолчанию считает их пустыми (`,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Позволяет настроить поведение для строкового значения `,c.jsx(n.code,{children:`'0'`}),` через аргумент `,c.jsx(n.code,{children:`zeroTrue`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Входное значение любого типа для проверки (необязательно).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`zeroTrue?: boolean`}),` — (Необязательно) Если передано `,c.jsx(n.code,{children:`true`}),`, строковое значение `,c.jsx(n.code,{children:`'0'`}),` будет считаться заполненным (вернет `,c.jsx(n.code,{children:`true`}),`), а не пустым.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is Exclude<T, EmptyValue>`}),`) — Возвращает `,c.jsx(n.code,{children:`true`}),`, если поле имеет значимое заполнение, и `,c.jsx(n.code,{children:`false`}),`, если данных нет. Успешная проверка сужает (type guard) тип значения, исключая пустые типы (EmptyValue).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFilled } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};