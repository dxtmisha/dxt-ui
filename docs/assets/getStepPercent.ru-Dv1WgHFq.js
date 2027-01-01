import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/getStepPercent - Вычисление шага в процентах`}),`
`,c.jsx(t.h1,{id:`getsteppercent`,children:c.jsx(t.code,{children:`getStepPercent`})}),`
`,c.jsx(t.p,{children:`Вычисляет, какой процент от общего диапазона (между минимальным и максимальным значениями) составляет одна единица (или один шаг = 1). Функция полезна для позиционирования элементов слайдеров или прогресс-баров в процентах.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number | null`}),` — Минимальное значение диапазона. Если передано `,c.jsx(t.code,{children:`undefined`}),` или `,c.jsx(t.code,{children:`null`}),`, будет использован `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number | null`}),` — Максимальное значение диапазона.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Процент, который занимает одна единица: `,c.jsx(t.code,{children:`100 / (max - min)`}),`. Может превышать `,c.jsx(t.code,{children:`100`}),`, если диапазон короче одной единицы. Пропущенный или null-максимум, некорректный диапазон либо неконечная разница дают `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getStepPercent } from '@dxtmisha/functional-basic'

// Диапазон от 0 до 200, значит 1 шаг это 0.5%
console.log(getStepPercent(0, 200)) // 0.5

// Диапазон от 50 до 150 (разница 100), шаг = 1%
console.log(getStepPercent(50, 150)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};