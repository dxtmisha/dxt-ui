import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/escapeExp - Escape special RegExp characters`}),`
`,c.jsx(n.h1,{id:`escapeexp`,children:c.jsx(n.code,{children:`escapeExp`})}),`
`,c.jsxs(n.p,{children:[`Hyphens use `,c.jsx(n.code,{children:`\\x2d`}),`: this escape is valid with Unicode flags `,c.jsx(n.code,{children:`u`}),` and `,c.jsx(n.code,{children:`v`}),` as well as inside character classes. For example, `,c.jsx(n.code,{children:`new RegExp(escapeExp('Ho-Chi-Minh'), 'u')`}),` correctly matches the original text. The output spelling has changed: hyphens use hex instead of a backslash followed by `,c.jsx(n.code,{children:`-`}),`.`]}),`
`,c.jsxs(n.p,{children:[`A utility that escapes all special regular expression characters in a string (`,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{`}),` `,c.jsx(n.code,{children:`}`}),` `,c.jsx(n.code,{children:`(`}),` `,c.jsx(n.code,{children:`)`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[`}),` `,c.jsx(n.code,{children:`]`}),` `,c.jsx(n.code,{children:`\\`}),` `,c.jsx(n.code,{children:`/`}),` `,c.jsx(n.code,{children:`-`}),`), so it can be safely used inside a `,c.jsx(n.code,{children:`RegExp`}),` pattern or character class (`,c.jsx(n.code,{children:`[...]`}),`).`]}),`
`,c.jsx(n.p,{children:`Useful when a search term, query, or token comes from user input or an external source and may contain characters that have special meaning in regular expressions.`}),`
`,c.jsx(n.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comprehensive 16-Metacharacter Escaping`}),`: Escapes all standard regex syntax characters (`,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{}`}),` `,c.jsx(n.code,{children:`()`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[]`}),` `,c.jsx(n.code,{children:`\\`}),`) as well as forward slash (`,c.jsx(n.code,{children:`/`}),`) and hyphen (`,c.jsx(n.code,{children:`-`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Character Class Safety (`,c.jsx(n.code,{children:`[...]`}),`)`]}),`: Escapes the hyphen (`,c.jsx(n.code,{children:`-`}),`) as `,c.jsx(n.code,{children:`\\x2d`}),`, preventing accidental character range expansion (e.g. `,c.jsx(n.code,{children:`[0-9]`}),`) or `,c.jsx(n.code,{children:`SyntaxError: Range out of order in character class`}),` when interpolating arbitrary strings into brackets (e.g. `,c.jsx(n.code,{children:`[z-a]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Type Coercion`}),`: Accepts strings, numbers (including `,c.jsx(n.code,{children:`0`}),` and negative values), `,c.jsx(n.code,{children:`null`}),`, and `,c.jsx(n.code,{children:`undefined`}),`, converting them safely without throwing exceptions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ReDoS Safe`}),`: Operates with deterministic $O(N)$ linear complexity without nested quantifiers or catastrophic backtracking.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isomorphic & SSR Safe`}),`: Pure function with zero dependencies on browser globals (`,c.jsx(n.code,{children:`window`}),` or `,c.jsx(n.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — The value to escape.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — A string with all special regex characters escaped, safe to use inside a `,c.jsx(n.code,{children:`RegExp`}),`. Returns an empty string `,c.jsx(n.code,{children:`''`}),` if `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` is provided.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { escapeExp } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};