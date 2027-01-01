import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getExactSearchExp - Build a RegExp for exact match`}),`
`,c.jsx(t.h1,{id:`getexactsearchexp`,children:c.jsx(t.code,{children:`getExactSearchExp`})}),`
`,c.jsxs(t.p,{children:[`A utility that builds a case-insensitive `,c.jsx(t.code,{children:`RegExp`}),` for an exact phrase match (without `,c.jsx(t.code,{children:`^`}),` and `,c.jsx(t.code,{children:`$`}),` anchors).`]}),`
`,c.jsxs(t.p,{children:[`Unlike `,c.jsx(t.code,{children:`getSearchExp`}),`, this function matches the entire phrase as a single contiguous substring (with special characters escaped) without splitting it into separate words.`]}),`
`,c.jsxs(t.p,{children:[`An empty, null, or undefined value produces `,c.jsx(t.code,{children:`()`}),`, which matches an empty substring in any text. The phrase retains its whitespace and is not split into words. There is no `,c.jsx(t.code,{children:`g`}),` flag, so repeated `,c.jsx(t.code,{children:`test()`}),` calls are not affected by lastIndex.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — (optional) The search string or value for exact phrase matching.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — A regular expression with the `,c.jsx(t.code,{children:`i`}),` flag (case-insensitive) and pattern `,c.jsx(t.code,{children:`(:value)`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getExactSearchExp } from '@dxtmisha/functional-basic'

const regex = getExactSearchExp('hello world')

regex.test('say hello world!')      // true — contains the exact phrase
regex.test('HELLO WORLD')           // true — case-insensitive
regex.test('hello beautiful world') // false — words are separated
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};