import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toOptionalText - Преобразование необязательного текста`}),`
`,c.jsx(r.h1,{id:`tooptionaltext`,children:c.jsx(r.code,{children:`toOptionalText`})}),`
`,c.jsxs(r.p,{children:[`Преобразует необязательное значение в строку с удалёнными начальными и конечными пробелами. Пустые строки, `,c.jsx(r.code,{children:`null`}),` и нестроковые значения преобразуются в `,c.jsx(r.code,{children:`null`}),`, а `,c.jsx(r.code,{children:`undefined`}),` сохраняется без изменений.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: unknown`}),` — Исходное значение.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`string | null | undefined`}),` — Очищенная строка, `,c.jsx(r.code,{children:`null`}),` или `,c.jsx(r.code,{children:`undefined`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toOptionalText } from '@dxtmisha/functional-basic'

console.log(toOptionalText()) // undefined
console.log(toOptionalText(null)) // null
console.log(toOptionalText('   ')) // null
console.log(toOptionalText(123)) // null
console.log(toOptionalText('  hello world  ')) // 'hello world'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};