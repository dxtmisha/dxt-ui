import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/writeClipboardData - Writing text to the clipboard`}),`
`,c.jsx(n.h1,{id:`writeclipboarddata`,children:c.jsx(n.code,{children:`writeClipboardData`})}),`
`,c.jsxs(n.p,{children:[`Writes a text string to the user's clipboard in a DOM environment. It uses the modern `,c.jsx(n.code,{children:`navigator.clipboard.writeText(text)`}),` API, falling back to a temporary hidden `,c.jsx(n.code,{children:`<textarea>`}),` and `,c.jsx(n.code,{children:`document.execCommand('copy')`}),` while reporting the error via `,c.jsx(n.code,{children:`ErrorCenter`}),` (under group `,c.jsx(n.code,{children:`'clipboard'`}),`) if the modern API fails.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — The text to write.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the text was written to the clipboard (by either method); `,c.jsx(n.code,{children:`false`}),` if both methods failed or the code runs outside the browser. The promise does not reject on a clipboard failure.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { writeClipboardData } from '@dxtmisha/functional-basic'

await writeClipboardData('Copied text')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};