import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getExp - Create a RegExp with escaped string`}),`
`,c.jsx(t.h1,{id:`getexp`,children:c.jsx(t.code,{children:`getExp`})}),`
`,c.jsxs(t.p,{children:[`A utility that creates a `,c.jsx(t.code,{children:`RegExp`}),` object from a template string by first escaping all special regular expression characters within the input value (such as `,c.jsx(t.code,{children:`-`}),` `,c.jsx(t.code,{children:`.`}),` `,c.jsx(t.code,{children:`*`}),` `,c.jsx(t.code,{children:`+`}),` `,c.jsx(t.code,{children:`?`}),` `,c.jsx(t.code,{children:`^`}),` `,c.jsx(t.code,{children:`$`}),` `,c.jsx(t.code,{children:`{`}),` `,c.jsx(t.code,{children:`}`}),` `,c.jsx(t.code,{children:`(`}),` `,c.jsx(t.code,{children:`)`}),` `,c.jsx(t.code,{children:`|`}),` `,c.jsx(t.code,{children:`[`}),` `,c.jsx(t.code,{children:`]`}),` `,c.jsx(t.code,{children:`\\`}),` `,c.jsx(t.code,{children:`/`}),`).`]}),`
`,c.jsxs(t.p,{children:[`This is essential when the search string comes from user input or contains characters that could break a regular expression. The function allows you to specify the regex flags and a pattern string where the escaped text will replace the `,c.jsx(t.code,{children:`:value`}),` token.`]}),`
`,c.jsxs(t.p,{children:[`Only `,c.jsx(t.code,{children:`value`}),` is escaped; `,c.jsx(t.code,{children:`pattern`}),` remains a regular expression template. Invalid flags or patterns propagate the standard `,c.jsx(t.code,{children:`SyntaxError`}),` from the `,c.jsx(t.code,{children:`RegExp`}),` constructor. Each call creates a separate instance.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — (optional) The target value to be converted to a string, escaped, and matched.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`flags?: string`}),` — (optional) Regular expression flags (e.g., `,c.jsx(t.code,{children:`'ig'`}),`). Defaults to `,c.jsx(t.code,{children:`'ig'`}),` (case-insensitive and global search).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: string`}),` — (optional) The regular expression template string. Defaults to just `,c.jsx(t.code,{children:`':value'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — The constructed regular expression object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getExp } from '@dxtmisha/functional-basic'

// Basic search
const basicExpression = getExp('user.name')
console.log(basicExpression) // /user\\.name/gi  (dot is escaped)

// Search with a custom flag and pattern (e.g., "starts with")
const prefixExpression = getExp('query[1]', 'i', '^:value.*')
console.log(prefixExpression) // /^query\\[1\\].*/i
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};