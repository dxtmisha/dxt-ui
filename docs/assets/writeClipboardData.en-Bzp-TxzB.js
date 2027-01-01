import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/writeClipboardData - Writing text to the clipboard`}),`
`,c.jsx(t.h1,{id:`writeclipboarddata`,children:c.jsx(t.code,{children:`writeClipboardData`})}),`
`,c.jsxs(t.p,{children:[`Writes a text string to the user's clipboard in a DOM environment. It uses the modern `,c.jsx(t.code,{children:`navigator.clipboard.writeText(text)`}),` API, falling back to a temporary hidden `,c.jsx(t.code,{children:`<textarea>`}),` and `,c.jsx(t.code,{children:`document.execCommand('copy')`}),` while reporting the error via `,c.jsx(t.code,{children:`ErrorCenter`}),` (under group `,c.jsx(t.code,{children:`'clipboard'`}),`) if the modern API fails.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — The text to write.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the text was written to the clipboard (by either method); `,c.jsx(t.code,{children:`false`}),` if both methods failed or the code runs outside the browser. The promise does not reject on a clipboard failure.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { writeClipboardData } from '@dxtmisha/functional-basic'

await writeClipboardData('Copied text')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};