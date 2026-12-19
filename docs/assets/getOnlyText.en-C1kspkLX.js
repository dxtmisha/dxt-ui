import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/getOnlyText - Extraction of letters, numbers and spaces from a string`}),`
`,c.jsx(n.h1,{id:`getonlytext`,children:c.jsx(n.code,{children:`getOnlyText`})}),`
`,c.jsx(n.p,{children:`A utility that extracts only Unicode letters, diacritical marks, numbers, and spaces from any given input, removing punctuation, special characters, and other symbols, and trims leading and trailing whitespace.`}),`
`,c.jsx(n.p,{children:`This is useful for cleaning up user input or preparing text for simplified processing where only alphanumeric content and basic spacing are required.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — The value to process.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A trimmed string containing only letters, diacritical marks, numbers, or spaces.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getOnlyText } from '@dxtmisha/functional-basic'

console.log(getOnlyText('Hello, World!')) // 'Hello World'
console.log(getOnlyText('Price: $100.00')) // 'Price 10000'
console.log(getOnlyText('Text with symbols: #@!%')) // 'Text with symbols'
console.log(getOnlyText(12345)) // '12345'
console.log(getOnlyText(null)) // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};