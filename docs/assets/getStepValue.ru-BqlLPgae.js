import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/getStepValue - Расчет абсолютного значения шага`}),`
`,c.jsx(n.h1,{id:`getstepvalue`,children:c.jsx(n.code,{children:`getStepValue`})}),`
`,c.jsxs(n.p,{children:[`Вычисляет абсолютное значение одного процента (`,c.jsx(n.code,{children:`1%`}),`) от общего диапазона (разницы между минимальным и максимальным значениями). Функция полезна для определения, насколько изменить значение слайдера или прогресс-бара при сдвиге на 1%.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number | null`}),` — Минимальное значение диапазона. Если передано `,c.jsx(n.code,{children:`undefined`}),` или `,c.jsx(n.code,{children:`null`}),`, будет использован `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number | null`}),` — Максимальное значение диапазона.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Один процент возрастающего диапазона: `,c.jsx(n.code,{children:`(max - min) / 100`}),`. Пропущенный или null-максимум, NaN либо невозрастающий диапазон дают `,c.jsx(n.code,{children:`0`}),`. Арифметика соответствует числам JavaScript; возрастающий диапазон с бесконечной разницей возвращает `,c.jsx(n.code,{children:`Infinity`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getStepValue } from '@dxtmisha/functional-basic'

// Диапазон от 0 до 500, значит 1% это 5 ед.
console.log(getStepValue(0, 500)) // 5

// Диапазон от 50 до 150 (разница 100), значит 1% это 1 ед.
console.log(getStepValue(50, 150)) // 1
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};