import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Functions/escapeAttributeValue - Экранирование значения селектора`}),`
`,c.jsx(r.h1,{id:`escapeattributevalue`,children:c.jsx(r.code,{children:`escapeAttributeValue`})}),`
`,c.jsxs(r.p,{children:[`Экранирует символы, способные сломать значение `,c.jsx(r.strong,{children:`CSS-селектора атрибута в двойных кавычках`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: unknown`}),` — экранируемое значение.`]}),`
`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Возвращает:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`string`}),` — безопасная строка.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { escapeAttributeValue } from '@dxtmisha/constructor'

document.querySelector(\`[data-value="\${escapeAttributeValue(value)}"]\`)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};