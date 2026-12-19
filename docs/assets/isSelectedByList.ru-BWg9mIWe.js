import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isSelectedByList - Проверка выбора для списка`}),`
`,c.jsx(n.h1,{id:`isselectedbylist`,children:c.jsx(n.code,{children:`isSelectedByList`})}),`
`,c.jsxs(n.p,{children:[`Расширяет проверку `,c.jsx(n.code,{children:`isSelected`}),` на список значений. Проверяет, соответствуют ли `,c.jsx(n.strong,{children:`все элементы`}),` в `,c.jsx(n.code,{children:`values`}),` критерию выборки `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Если `,c.jsx(n.code,{children:`values`}),` — одиночное значение, а не массив, функция напрямую делегирует проверку в `,c.jsx(n.code,{children:`isSelected(values, selected)`}),`. Если `,c.jsx(n.code,{children:`values`}),` является массивом, используется метод `,c.jsx(n.code,{children:`.every()`}),`, чтобы убедиться, что каждый элемент проходит проверку `,c.jsx(n.code,{children:`isSelected(item, selected)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values?: T | T[] | null`}),` — Одиночное значение или массив значений для сравнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: unknown`}),` — Целевое значение или массив выбранных значений для сравнения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если все переданные значения из `,c.jsx(n.code,{children:`values`}),` выбраны, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isSelectedByList } from '@dxtmisha/functional-basic'

// Проверка списка по одиночному целевому значению
console.log(isSelectedByList(['apple', 'apple'], 'apple')) // true

// Проверка того, что каждый элемент из values содержится в массиве selected
console.log(isSelectedByList(['apple', 'cherry'], ['banana', 'apple', 'cherry'])) // true

// Возвращает false, так как 'date' отсутствует в массиве selected
console.log(isSelectedByList(['apple', 'date'], ['banana', 'apple', 'cherry'])) // false

// Одиночное значение обрабатывается аналогично isSelected
console.log(isSelectedByList('apple', 'apple')) // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};