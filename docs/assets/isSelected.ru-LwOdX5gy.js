import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isSelected - Проверка выбранного значения`}),`
`,c.jsx(n.h1,{id:`isselected`,children:c.jsx(n.code,{children:`isSelected`})}),`
`,c.jsx(n.p,{children:`Проверяет, выбрано ли переданное значение, сравнивая его с одиночным целевым значением или массивом выбранных элементов. Поддерживает интеллектуальное числовое сравнение для чисел и числовых строк:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от пустых значений:`}),` Если проверяемое значение (`,c.jsx(n.code,{children:`value`}),`) равно `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),` (проверка через `,c.jsx(n.code,{children:`isNull(value)`}),`), функция сразу возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сравнение с массивом:`}),` Если `,c.jsx(n.code,{children:`selected`}),` является массивом `,c.jsx(n.code,{children:`[]`}),`, функция проверяет прямое вхождение через `,c.jsx(n.code,{children:`.includes(value)`}),`, а для числовых значений (`,c.jsx(n.code,{children:`isNumber(value)`}),`) дополнительно сопоставляет их числовой эквивалент через `,c.jsx(n.code,{children:`toNumber()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Числовое сравнение:`}),` Если оба аргумента (`,c.jsx(n.code,{children:`value`}),` и `,c.jsx(n.code,{children:`selected`}),`) являются числовыми (`,c.jsx(n.code,{children:`isNumber(value) && isNumber(selected)`}),`), они преобразуются через `,c.jsx(n.code,{children:`toNumber()`}),` и сравниваются как числа (например, `,c.jsx(n.code,{children:`'5'`}),` соответствует `,c.jsx(n.code,{children:`5`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгое равенство:`}),` В остальных случаях функция использует проверку `,c.jsx(n.code,{children:`value === selected`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Проверяемое входное значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: unknown`}),` — Целевое значение или массив выбранных значений.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`value`}),` соответствует `,c.jsx(n.code,{children:`selected`}),`, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isSelected } from '@dxtmisha/functional-basic'

// Одиночные сравнения
console.log(isSelected('apple', 'apple')) // true
console.log(isSelected('apple', 'banana')) // false

// Сравнение с массивом
console.log(isSelected(2, [1, 2, 3])) // true
console.log(isSelected('5', [1, 2, 5])) // true
console.log(isSelected('dog', ['cat', 'mouse'])) // false

// Интеллектуальное числовое сравнение (строка и число)
console.log(isSelected('5', 5)) // true

// Проверка на null / undefined
console.log(isSelected(null, 1)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};