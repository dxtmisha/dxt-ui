import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Search & RegExp/getExp - Create a RegExp with escaped string`}),`
`,c.jsx(n.h1,{id:`getexp`,children:c.jsx(n.code,{children:`getExp`})}),`
`,c.jsxs(n.p,{children:[`A utility that creates a `,c.jsx(n.code,{children:`RegExp`}),` object from a template string by first escaping all special regular expression characters within the input value (such as `,c.jsx(n.code,{children:`-`}),` `,c.jsx(n.code,{children:`.`}),` `,c.jsx(n.code,{children:`*`}),` `,c.jsx(n.code,{children:`+`}),` `,c.jsx(n.code,{children:`?`}),` `,c.jsx(n.code,{children:`^`}),` `,c.jsx(n.code,{children:`$`}),` `,c.jsx(n.code,{children:`{`}),` `,c.jsx(n.code,{children:`}`}),` `,c.jsx(n.code,{children:`(`}),` `,c.jsx(n.code,{children:`)`}),` `,c.jsx(n.code,{children:`|`}),` `,c.jsx(n.code,{children:`[`}),` `,c.jsx(n.code,{children:`]`}),` `,c.jsx(n.code,{children:`\\`}),` `,c.jsx(n.code,{children:`/`}),`).`]}),`
`,c.jsxs(n.p,{children:[`This is essential when the search string comes from user input or contains characters that could break a regular expression. The function allows you to specify the regex flags and a pattern string where the escaped text will replace the `,c.jsx(n.code,{children:`:value`}),` token.`]}),`
`,c.jsxs(n.p,{children:[`Only `,c.jsx(n.code,{children:`value`}),` is escaped; `,c.jsx(n.code,{children:`pattern`}),` remains a regular expression template. Invalid flags or patterns propagate the standard `,c.jsx(n.code,{children:`SyntaxError`}),` from the `,c.jsx(n.code,{children:`RegExp`}),` constructor. Each call creates a separate instance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — (optional) The target value to be converted to a string, escaped, and matched.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`flags?: string`}),` — (optional) Regular expression flags (e.g., `,c.jsx(n.code,{children:`'ig'`}),`). Defaults to `,c.jsx(n.code,{children:`'ig'`}),` (case-insensitive and global search).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: string`}),` — (optional) The regular expression template string. Defaults to just `,c.jsx(n.code,{children:`':value'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — The constructed regular expression object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getExp } from '@dxtmisha/functional-basic'

// Basic search
const basicExpression = getExp('user.name')
console.log(basicExpression) // /user\\.name/gi  (dot is escaped)

// Search with a custom flag and pattern (e.g., "starts with")
const prefixExpression = getExp('query[1]', 'i', '^:value.*')
console.log(prefixExpression) // /^query\\[1\\].*/i
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};