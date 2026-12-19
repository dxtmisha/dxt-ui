import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/encodeAttribute - Encode characters for attributes`}),`
`,c.jsx(n.h1,{id:`encodeattribute`,children:c.jsx(n.code,{children:`encodeAttribute`})}),`
`,c.jsxs(n.p,{children:[`Encodes special characters in a string (`,c.jsx(n.code,{children:`&`}),`, `,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`"`}),`, `,c.jsx(n.code,{children:`'`}),`) into their corresponding HTML entities (`,c.jsx(n.code,{children:`&amp;`}),`, `,c.jsx(n.code,{children:`&lt;`}),`, `,c.jsx(n.code,{children:`&gt;`}),`, `,c.jsx(n.code,{children:`&quot;`}),`, `,c.jsx(n.code,{children:`&#39;`}),`). This is essential for safely inserting dynamic values or user input into HTML attributes to prevent Cross-Site Scripting (XSS) and attribute breakout injection attacks.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tip:`}),` If you only need to escape basic HTML characters (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) without altering quotes (for example, inside HTML `,c.jsx(n.code,{children:`<title>`}),` tags or element body text), use `,c.jsx(n.code,{children:`encodeLiteAttribute`}),` instead.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comprehensive Attribute Safety`}),`: Encodes both double (`,c.jsx(n.code,{children:`"`}),`) and single (`,c.jsx(n.code,{children:`'`}),`) quotes, ampersand (`,c.jsx(n.code,{children:`&`}),`), and brackets (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`High Performance (Fast-Path)`}),`: Employs an instant pre-check before string replacement, returning the input immediately if no special characters are found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Coercion & Null Safety`}),`: Safely handles strings, numbers (including `,c.jsx(n.code,{children:`0`}),` and negative values), `,c.jsx(n.code,{children:`null`}),`, and `,c.jsx(n.code,{children:`undefined`}),` without throwing runtime exceptions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Whitespace Preservation`}),`: Preserves spaces, tabs, and newlines exactly as entered without unsolicited trimming.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — A value convertible to a string. Missing and nullish values yield an empty string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The encoded string, or an empty string `,c.jsx(n.code,{children:`''`}),` if `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` is provided.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { encodeAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};