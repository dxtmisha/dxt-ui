import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Strings & Formatting/encodeLiteAttribute - Encode basic HTML characters`}),`
`,c.jsx(t.h1,{id:`encodeliteattribute`,children:c.jsx(t.code,{children:`encodeLiteAttribute`})}),`
`,c.jsxs(t.p,{children:[`Encodes basic HTML special characters in a string (`,c.jsx(t.code,{children:`<`}),`, `,c.jsx(t.code,{children:`>`}),`, `,c.jsx(t.code,{children:`&`}),`) into their corresponding HTML entities (`,c.jsx(t.code,{children:`&lt;`}),`, `,c.jsx(t.code,{children:`&gt;`}),`, `,c.jsx(t.code,{children:`&amp;`}),`) while preserving quotes (`,c.jsx(t.code,{children:`"`}),` and `,c.jsx(t.code,{children:`'`}),`). Commonly used for HTML `,c.jsx(t.code,{children:`<title>`}),` tags, meta descriptions, and light text formatting.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note:`}),` This function intentionally does NOT encode quotes (`,c.jsx(t.code,{children:`"`}),` and `,c.jsx(t.code,{children:`'`}),`). For encoding untrusted user input inside HTML attributes, use `,c.jsx(t.code,{children:`encodeAttribute`}),` instead to prevent attribute injection vulnerabilities.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`key-features`,children:`Key Features:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quote Preservation`}),`: Leaves single (`,c.jsx(t.code,{children:`'`}),`), double (`,c.jsx(t.code,{children:`"`}),`), and backtick (`,c.jsx(t.code,{children:"`"}),`) quotes intact, ideal for page titles and natural text display.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`High Performance (Fast-Path)`}),`: Employs an instant pre-check before string replacement, returning the input immediately if no special characters are found.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type Coercion & Null Safety`}),`: Safely handles strings, numbers (including `,c.jsx(t.code,{children:`0`}),` and negative values), `,c.jsx(t.code,{children:`null`}),`, and `,c.jsx(t.code,{children:`undefined`}),` without throwing runtime exceptions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unicode & Diacritics`}),`: Preserves Cyrillic, Vietnamese, CJK, emojis, and surrogate pairs without corruption.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: unknown`}),` — Value to encode. Converted using `,c.jsx(t.code,{children:`String`}),` before escaping; `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),` become an empty string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The encoded string, or an empty string `,c.jsx(t.code,{children:`''`}),` if `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),` is provided.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { encodeLiteAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};