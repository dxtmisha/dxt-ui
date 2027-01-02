import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/getStepValue - Расчет абсолютного значения шага`}),`
`,c.jsx(t.h1,{id:`getstepvalue`,children:c.jsx(t.code,{children:`getStepValue`})}),`
`,c.jsxs(t.p,{children:[`Вычисляет абсолютное значение одного процента (`,c.jsx(t.code,{children:`1%`}),`) от общего диапазона (разницы между минимальным и максимальным значениями). Функция полезна для определения, насколько изменить значение слайдера или прогресс-бара при сдвиге на 1%.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number | null`}),` — Минимальное значение диапазона. Если передано `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`null`}),`, будет использован `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number | null`}),` — Максимальное значение диапазона.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Один процент возрастающего диапазона: `,c.jsx(t.code,{children:`(max - min) / 100`}),`. Пропущенный или null-максимум, NaN либо невозрастающий диапазон дают `,c.jsx(t.code,{children:`0`}),`. Арифметика соответствует числам JavaScript; возрастающий диапазон с бесконечной разницей возвращает `,c.jsx(t.code,{children:`Infinity`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getStepValue } from '@dxtmisha/functional-basic'

// Диапазон от 0 до 500, значит 1% это 5 ед.
console.log(getStepValue(0, 500)) // 5

// Диапазон от 50 до 150 (разница 100), значит 1% это 1 ед.
console.log(getStepValue(50, 150)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};