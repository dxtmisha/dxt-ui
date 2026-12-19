import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getExactSearchExp - Build a RegExp for exact match`}),`
`,c.jsx(n.h1,{id:`getexactsearchexp`,children:c.jsx(n.code,{children:`getExactSearchExp`})}),`
`,c.jsxs(n.p,{children:[`A utility that builds a case-insensitive `,c.jsx(n.code,{children:`RegExp`}),` for an exact phrase match (without `,c.jsx(n.code,{children:`^`}),` and `,c.jsx(n.code,{children:`$`}),` anchors).`]}),`
`,c.jsxs(n.p,{children:[`Unlike `,c.jsx(n.code,{children:`getSearchExp`}),`, this function matches the entire phrase as a single contiguous substring (with special characters escaped) without splitting it into separate words.`]}),`
`,c.jsxs(n.p,{children:[`An empty, null, or undefined value produces `,c.jsx(n.code,{children:`()`}),`, which matches an empty substring in any text. The phrase retains its whitespace and is not split into words. There is no `,c.jsx(n.code,{children:`g`}),` flag, so repeated `,c.jsx(n.code,{children:`test()`}),` calls are not affected by lastIndex.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — (optional) The search string or value for exact phrase matching.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — A regular expression with the `,c.jsx(n.code,{children:`i`}),` flag (case-insensitive) and pattern `,c.jsx(n.code,{children:`(:value)`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getExactSearchExp } from '@dxtmisha/functional-basic'

const regex = getExactSearchExp('hello world')

regex.test('say hello world!')      // true — contains the exact phrase
regex.test('HELLO WORLD')           // true — case-insensitive
regex.test('hello beautiful world') // false — words are separated
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};