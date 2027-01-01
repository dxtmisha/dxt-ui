import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isSelected - Проверка выбранного значения`}),`
`,c.jsx(t.h1,{id:`isselected`,children:c.jsx(t.code,{children:`isSelected`})}),`
`,c.jsx(t.p,{children:`Проверяет, выбрано ли переданное значение, сравнивая его с одиночным целевым значением или массивом выбранных элементов. Поддерживает интеллектуальное числовое сравнение для чисел и числовых строк:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от пустых значений:`}),` Если проверяемое значение (`,c.jsx(t.code,{children:`value`}),`) равно `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),` (проверка через `,c.jsx(t.code,{children:`isNull(value)`}),`), функция сразу возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сравнение с массивом:`}),` Если `,c.jsx(t.code,{children:`selected`}),` является массивом `,c.jsx(t.code,{children:`[]`}),`, функция проверяет прямое вхождение через `,c.jsx(t.code,{children:`.includes(value)`}),`, а для числовых значений (`,c.jsx(t.code,{children:`isNumber(value)`}),`) дополнительно сопоставляет их числовой эквивалент через `,c.jsx(t.code,{children:`toNumber()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Числовое сравнение:`}),` Если оба аргумента (`,c.jsx(t.code,{children:`value`}),` и `,c.jsx(t.code,{children:`selected`}),`) являются числовыми (`,c.jsx(t.code,{children:`isNumber(value) && isNumber(selected)`}),`), они преобразуются через `,c.jsx(t.code,{children:`toNumber()`}),` и сравниваются как числа (например, `,c.jsx(t.code,{children:`'5'`}),` соответствует `,c.jsx(t.code,{children:`5`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгое равенство:`}),` В остальных случаях функция использует проверку `,c.jsx(t.code,{children:`value === selected`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Проверяемое входное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: unknown`}),` — Целевое значение или массив выбранных значений.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`value`}),` соответствует `,c.jsx(t.code,{children:`selected`}),`, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isSelected } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};