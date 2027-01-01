import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getMinLengthAllArray - Минимальная длина в массиве`}),`
`,c.jsx(t.h1,{id:`getminlengthallarray`,children:c.jsx(t.code,{children:`getMinLengthAllArray`})}),`
`,c.jsxs(t.p,{children:[`Утилита, которая находит самую короткую строку в предоставленном массиве или объекте и возвращает её длину (число). Функция использует `,c.jsx(t.code,{children:`Math.min`}),` в сочетании с `,c.jsx(t.code,{children:`getLengthOfAllArray`}),` (переключаясь на `,c.jsx(t.code,{children:`.reduce()`}),` для коллекций размером более 10 000 элементов для предотвращения переполнения стека вызовов).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — Входной массив или объект строк; nullish-коллекции возвращают `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Длина самой короткой строки коллекции. Если передан пустой массив или объект, возвращается `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMinLengthAllArray } from '@dxtmisha/functional-basic'

const words = ['компьютер', 'код', 'программирование']
const minLength = getMinLengthAllArray(words)

console.log(minLength) // 3 ("код")
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};