import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/getOnlyText - Извлечение букв, цифр и пробелов из строки`}),`
`,c.jsx(r.h1,{id:`getonlytext`,children:c.jsx(r.code,{children:`getOnlyText`})}),`
`,c.jsx(r.p,{children:`Утилита, которая возвращает из строки только буквы (Unicode), знаки диакритики, цифры и пробелы, удаляя знаки препинания, специальные символы и пробелы по краям строки.`}),`
`,c.jsx(r.p,{children:`Это полезно для очистки пользовательского ввода или подготовки текста к упрощенной обработке, когда требуется только алфавитно-цифровое содержимое.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`text?: unknown`}),` — Текст для обработки.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`string`}),` — Очищенная строка без крайних пробелов, содержащая только буквы, знаки диакритики, цифры или пробелы.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getOnlyText } from '@dxtmisha/functional-basic'

console.log(getOnlyText('Hello, World!')) // 'Hello World'
console.log(getOnlyText('Цена: 100 руб.')) // 'Цена 100 руб'
console.log(getOnlyText('Текст с символами: #@!%')) // 'Текст с символами'
console.log(getOnlyText(12345)) // '12345'
console.log(getOnlyText(null)) // ''
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};