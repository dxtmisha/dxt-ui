import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isSelectedByList - Проверка выбора для списка`}),`
`,c.jsx(t.h1,{id:`isselectedbylist`,children:c.jsx(t.code,{children:`isSelectedByList`})}),`
`,c.jsxs(t.p,{children:[`Расширяет проверку `,c.jsx(t.code,{children:`isSelected`}),` на список значений. Проверяет, соответствуют ли `,c.jsx(t.strong,{children:`все элементы`}),` в `,c.jsx(t.code,{children:`values`}),` критерию выборки `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Если `,c.jsx(t.code,{children:`values`}),` — одиночное значение, а не массив, функция напрямую делегирует проверку в `,c.jsx(t.code,{children:`isSelected(values, selected)`}),`. Если `,c.jsx(t.code,{children:`values`}),` является массивом, используется метод `,c.jsx(t.code,{children:`.every()`}),`, чтобы убедиться, что каждый элемент проходит проверку `,c.jsx(t.code,{children:`isSelected(item, selected)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values?: T | T[] | null`}),` — Одиночное значение или массив значений для сравнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: unknown`}),` — Целевое значение или массив выбранных значений для сравнения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если все переданные значения из `,c.jsx(t.code,{children:`values`}),` выбраны, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isSelectedByList } from '@dxtmisha/functional-basic'

// Проверка списка по одиночному целевому значению
console.log(isSelectedByList(['apple', 'apple'], 'apple')) // true

// Проверка того, что каждый элемент из values содержится в массиве selected
console.log(isSelectedByList(['apple', 'cherry'], ['banana', 'apple', 'cherry'])) // true

// Возвращает false, так как 'date' отсутствует в массиве selected
console.log(isSelectedByList(['apple', 'date'], ['banana', 'apple', 'cherry'])) // false

// Одиночное значение обрабатывается аналогично isSelected
console.log(isSelectedByList('apple', 'apple')) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};