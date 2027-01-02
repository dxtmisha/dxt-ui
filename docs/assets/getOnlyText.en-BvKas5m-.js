import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/getOnlyText - Extraction of letters, numbers and spaces from a string`}),`
`,c.jsx(t.h1,{id:`getonlytext`,children:c.jsx(t.code,{children:`getOnlyText`})}),`
`,c.jsx(t.p,{children:`A utility that extracts only Unicode letters, diacritical marks, numbers, and spaces from any given input, removing punctuation, special characters, and other symbols, and trims leading and trailing whitespace.`}),`
`,c.jsx(t.p,{children:`This is useful for cleaning up user input or preparing text for simplified processing where only alphanumeric content and basic spacing are required.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — The value to process.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A trimmed string containing only letters, diacritical marks, numbers, or spaces.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getOnlyText } from '@dxtmisha/functional-basic'

console.log(getOnlyText('Hello, World!')) // 'Hello World'
console.log(getOnlyText('Price: $100.00')) // 'Price 10000'
console.log(getOnlyText('Text with symbols: #@!%')) // 'Text with symbols'
console.log(getOnlyText(12345)) // '12345'
console.log(getOnlyText(null)) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};