import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/encodeAttribute - Encode characters for attributes`}),`
`,c.jsx(t.h1,{id:`encodeattribute`,children:c.jsx(t.code,{children:`encodeAttribute`})}),`
`,c.jsxs(t.p,{children:[`Encodes special characters in a string (`,c.jsx(t.code,{children:`&`}),`, `,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`"`}),`, `,c.jsx(t.code,{children:`'`}),`) into their corresponding HTML entities (`,c.jsx(t.code,{children:`&amp;`}),`, `,c.jsx(t.code,{children:`&lt;`}),`, `,c.jsx(t.code,{children:`&gt;`}),`, `,c.jsx(t.code,{children:`&quot;`}),`, `,c.jsx(t.code,{children:`&#39;`}),`). This is essential for safely inserting dynamic values or user input into HTML attributes to prevent Cross-Site Scripting (XSS) and attribute breakout injection attacks.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tip:`}),` If you only need to escape basic HTML characters (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) without altering quotes (for example, inside HTML `,c.jsx(t.code,{children:`<title>`}),` tags or element body text), use `,c.jsx(t.code,{children:`encodeLiteAttribute`}),` instead.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Comprehensive Attribute Safety`}),`: Encodes both double (`,c.jsx(t.code,{children:`"`}),`) and single (`,c.jsx(t.code,{children:`'`}),`) quotes, ampersand (`,c.jsx(t.code,{children:`&`}),`), and brackets (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`High Performance (Fast-Path)`}),`: Employs an instant pre-check before string replacement, returning the input immediately if no special characters are found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Coercion & Null Safety`}),`: Safely handles strings, numbers (including `,c.jsx(t.code,{children:`0`}),` and negative values), `,c.jsx(t.code,{children:`null`}),`, and `,c.jsx(t.code,{children:`undefined`}),` without throwing runtime exceptions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Whitespace Preservation`}),`: Preserves spaces, tabs, and newlines exactly as entered without unsolicited trimming.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — A value convertible to a string. Missing and nullish values yield an empty string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The encoded string, or an empty string `,c.jsx(t.code,{children:`''`}),` if `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` is provided.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { encodeAttribute } from '@dxtmisha/functional-basic'

// 1. Preventing attribute breakout and XSS injections
const unsafeInput = '<script>alert("XSS")<\/script>'
const safeAttr = encodeAttribute(unsafeInput)
console.log(safeAttr)
// '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'

// Safely interpolating into HTML attributes
const userInput = '"><img src=x onerror=alert(1)>'
const html = \`<input type="text" name="query" value="\${encodeAttribute(userInput)}">\`
// '<input type="text" name="query" value="&quot;&gt;&lt;img src=x onerror=alert(1)&gt;">'

// 2. Safe coercion of numbers and nullish values
encodeAttribute(0)         // '0'
encodeAttribute(123)       // '123'
encodeAttribute(null)      // ''
encodeAttribute(undefined) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};