import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/escapeExp - Escape special RegExp characters`}),`
`,c.jsx(t.h1,{id:`escapeexp`,children:c.jsx(t.code,{children:`escapeExp`})}),`
`,c.jsxs(t.p,{children:[`Hyphens use `,c.jsx(t.code,{children:`\\x2d`}),`: this escape is valid with Unicode flags `,c.jsx(t.code,{children:`u`}),` and `,c.jsx(t.code,{children:`v`}),` as well as inside character classes. For example, `,c.jsx(t.code,{children:`new RegExp(escapeExp('Ho-Chi-Minh'), 'u')`}),` correctly matches the original text. The output spelling has changed: hyphens use hex instead of a backslash followed by `,c.jsx(t.code,{children:`-`}),`.`]}),`
`,c.jsxs(t.p,{children:[`A utility that escapes all special regular expression characters in a string (`,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{`}),` `,c.jsx(t.code,{children:`}`}),` `,c.jsx(t.code,{children:`(`}),` `,c.jsx(t.code,{children:`)`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[`}),` `,c.jsx(t.code,{children:`]`}),` `,c.jsx(t.code,{children:`\\`}),` `,c.jsx(t.code,{children:`/`}),` `,c.jsx(t.code,{children:`-`}),`), so it can be safely used inside a `,c.jsx(t.code,{children:`RegExp`}),` pattern or character class (`,c.jsx(t.code,{children:`[...]`}),`).`]}),`
`,c.jsx(t.p,{children:`Useful when a search term, query, or token comes from user input or an external source and may contain characters that have special meaning in regular expressions.`}),`
`,c.jsx(t.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Comprehensive 16-Metacharacter Escaping`}),`: Escapes all standard regex syntax characters (`,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{}`}),` `,c.jsx(t.code,{children:`()`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[]`}),` `,c.jsx(t.code,{children:`\\`}),`) as well as forward slash (`,c.jsx(t.code,{children:`/`}),`) and hyphen (`,c.jsx(t.code,{children:`-`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Character Class Safety (`,c.jsx(t.code,{children:`[...]`}),`)`]}),`: Escapes the hyphen (`,c.jsx(t.code,{children:`-`}),`) as `,c.jsx(t.code,{children:`\\x2d`}),`, preventing accidental character range expansion (e.g. `,c.jsx(t.code,{children:`[0-9]`}),`) or `,c.jsx(t.code,{children:`SyntaxError: Range out of order in character class`}),` when interpolating arbitrary strings into brackets (e.g. `,c.jsx(t.code,{children:`[z-a]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Type Coercion`}),`: Accepts strings, numbers (including `,c.jsx(t.code,{children:`0`}),` and negative values), `,c.jsx(t.code,{children:`null`}),`, and `,c.jsx(t.code,{children:`undefined`}),`, converting them safely without throwing exceptions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ReDoS Safe`}),`: Operates with deterministic $O(N)$ linear complexity without nested quantifiers or catastrophic backtracking.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isomorphic & SSR Safe`}),`: Pure function with zero dependencies on browser globals (`,c.jsx(t.code,{children:`window`}),` or `,c.jsx(t.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — The value to escape.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — A string with all special regex characters escaped, safe to use inside a `,c.jsx(t.code,{children:`RegExp`}),`. Returns an empty string `,c.jsx(t.code,{children:`''`}),` if `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` is provided.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { escapeExp } from '@dxtmisha/functional-basic'

// 1. Escaping special regex characters
console.log(escapeExp('user.name[0]')) // 'user\\\\.name\\\\[0\\\\]'
console.log(escapeExp('price $10.00')) // 'price \\\\$10\\\\.00'
console.log(escapeExp('C++ & C#'))     // 'C\\\\+\\\\+ & C#'
console.log(escapeExp('path/to/*.log')) // 'path\\\\/to\\\\/\\\\*\\\\.log'

// 2. Safe compilation into RegExp
const userInput = '[VIP] (Special) *promo*'
const regex = new RegExp(\`^\${escapeExp(userInput)}$\`, 'i')
regex.test('[VIP] (Special) *promo*') // true
regex.test('VIP Special promo')       // false

// 3. Character class safety ([...] context)
// Hyphen escaping prevents syntax errors on reversed ranges
const reversedRange = 'z-a'
const safeBracketRegex = new RegExp(\`[\${escapeExp(reversedRange)}]\`)
safeBracketRegex.test('z') // true
safeBracketRegex.test('-') // true
safeBracketRegex.test('a') // true

// 4. Safe handling of numbers and nullish values
escapeExp(0)         // '0'
escapeExp(12345)     // '12345'
escapeExp(-42)       // '\\\\x2d42'
escapeExp(null)      // ''
escapeExp(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};