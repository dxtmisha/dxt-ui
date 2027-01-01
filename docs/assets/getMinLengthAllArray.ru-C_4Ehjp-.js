import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Массивы и коллекции/getMinLengthAllArray - Минимальная длина в массиве`}),`
`,c.jsx(r.h1,{id:`getminlengthallarray`,children:c.jsx(r.code,{children:`getMinLengthAllArray`})}),`
`,c.jsxs(r.p,{children:[`Утилита, которая находит самую короткую строку в предоставленном массиве или объекте и возвращает её длину (число). Функция использует `,c.jsx(r.code,{children:`Math.min`}),` в сочетании с `,c.jsx(r.code,{children:`getLengthOfAllArray`}),` (переключаясь на `,c.jsx(r.code,{children:`.reduce()`}),` для коллекций размером более 10 000 элементов для предотвращения переполнения стека вызовов).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`data?: ObjectOrArray<string | null | undefined> | null`}),` — Входной массив или объект строк; nullish-коллекции возвращают `,c.jsx(r.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`number`}),` — Длина самой короткой строки коллекции. Если передан пустой массив или объект, возвращается `,c.jsx(r.code,{children:`0`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getMinLengthAllArray } from '@dxtmisha/functional-basic'

const words = ['компьютер', 'код', 'программирование']
const minLength = getMinLengthAllArray(words)

console.log(minLength) // 3 ("код")
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};