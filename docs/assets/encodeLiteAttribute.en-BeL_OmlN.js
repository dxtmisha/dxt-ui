import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/encodeLiteAttribute - Encode basic HTML characters`}),`
`,c.jsx(n.h1,{id:`encodeliteattribute`,children:c.jsx(n.code,{children:`encodeLiteAttribute`})}),`
`,c.jsxs(n.p,{children:[`Encodes basic HTML special characters in a string (`,c.jsx(n.code,{children:`<`}),`, `,c.jsx(n.code,{children:`>`}),`, `,c.jsx(n.code,{children:`&`}),`) into their corresponding HTML entities (`,c.jsx(n.code,{children:`&lt;`}),`, `,c.jsx(n.code,{children:`&gt;`}),`, `,c.jsx(n.code,{children:`&amp;`}),`) while preserving quotes (`,c.jsx(n.code,{children:`"`}),` and `,c.jsx(n.code,{children:`'`}),`). Commonly used for HTML `,c.jsx(n.code,{children:`<title>`}),` tags, meta descriptions, and light text formatting.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Note:`}),` This function intentionally does NOT encode quotes (`,c.jsx(n.code,{children:`"`}),` and `,c.jsx(n.code,{children:`'`}),`). For encoding untrusted user input inside HTML attributes, use `,c.jsx(n.code,{children:`encodeAttribute`}),` instead to prevent attribute injection vulnerabilities.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quote Preservation`}),`: Leaves single (`,c.jsx(n.code,{children:`'`}),`), double (`,c.jsx(n.code,{children:`"`}),`), and backtick (`,c.jsx(n.code,{children:"`"}),`) quotes intact, ideal for page titles and natural text display.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`High Performance (Fast-Path)`}),`: Employs an instant pre-check before string replacement, returning the input immediately if no special characters are found.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type Coercion & Null Safety`}),`: Safely handles strings, numbers (including `,c.jsx(n.code,{children:`0`}),` and negative values), `,c.jsx(n.code,{children:`null`}),`, and `,c.jsx(n.code,{children:`undefined`}),` without throwing runtime exceptions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unicode & Diacritics`}),`: Preserves Cyrillic, Vietnamese, CJK, emojis, and surrogate pairs without corruption.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: unknown`}),` — Value to encode. Converted using `,c.jsx(n.code,{children:`String`}),` before escaping; `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),` become an empty string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The encoded string, or an empty string `,c.jsx(n.code,{children:`''`}),` if `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),` is provided.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { encodeLiteAttribute } from '@dxtmisha/functional-basic'

// 1. Preserving quotes in page titles while encoding HTML entities
const title = 'Book "War & Peace" <Volume 1>'
const encodedTitle = encodeLiteAttribute(title)
console.log(encodedTitle)
// 'Book "War &amp; Peace" &lt;Volume 1&gt;'

// 2. Safe coercion of numbers and nullish values
encodeLiteAttribute(0)         // '0'
encodeLiteAttribute(123)       // '123'
encodeLiteAttribute(null)      // ''
encodeLiteAttribute(undefined) // ''
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};