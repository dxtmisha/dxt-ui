import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getMaxLengthAllArray - Максимальная длина в массиве`}),`
`,c.jsx(n.h1,{id:`getmaxlengthallarray`,children:c.jsx(n.code,{children:`getMaxLengthAllArray`})}),`
`,c.jsxs(n.p,{children:[`Утилита, которая находит самую длинную строку в предоставленном массиве или объекте и возвращает её длину (число). Функция использует `,c.jsx(n.code,{children:`Math.max`}),` в сочетании с `,c.jsx(n.code,{children:`getLengthOfAllArray`}),` (переключаясь на `,c.jsx(n.code,{children:`.reduce()`}),` для коллекций размером более 10 000 элементов для предотвращения переполнения стека вызовов).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — Входной массив или объект строк; nullish-коллекции возвращают `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Длина самой длинной строки коллекции. Если передан пустой массив или объект, возвращается `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMaxLengthAllArray } from '@dxtmisha/functional-basic'

const phrases = ['Привет', 'Доброе утро', 'Здравствуйте']
const maxLength = getMaxLengthAllArray(phrases)

console.log(maxLength) // 12 ("Здравствуйте")
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};