import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/getClipboardData - Get data from clipboard`}),`
`,c.jsx(n.h1,{id:`getclipboarddata`,children:c.jsx(n.code,{children:`getClipboardData`})}),`
`,c.jsx(n.p,{children:`Asynchronously extracts text from the clipboard.`}),`
`,c.jsxs(n.p,{children:[`This function primarily attempts to retrieve text data from the provided `,c.jsx(n.code,{children:`ClipboardEvent`}),` (e.g., when handling a `,c.jsx(n.code,{children:`paste`}),` event). It falls back to reading directly from the system clipboard using `,c.jsx(n.code,{children:`navigator.clipboard.readText()`}),` only when the event text result is `,c.jsx(n.code,{children:`null`}),` or `,c.jsx(n.code,{children:`undefined`}),`, including when the event or its `,c.jsx(n.code,{children:`clipboardData`}),` is missing. An empty string returned by `,c.jsx(n.code,{children:`getData('text')`}),` is preserved without reading the system clipboard.`]}),`
`,c.jsxs(n.p,{children:[`If an error occurs while reading the clipboard, it is reported via `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'clipboard'`}),`, `,c.jsx(n.code,{children:`code: 'error'`}),`) and the function safely resolves to an empty string `,c.jsx(n.code,{children:`''`}),`. In non-DOM environments (e.g., SSR), it immediately returns `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Note: Using `,c.jsx(n.code,{children:`navigator.clipboard.readText()`}),` requires a secure context (HTTPS) and may require the user to explicitly grant clipboard reading permissions in some browsers.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: ClipboardEvent | null`}),` — The optional clipboard event or `,c.jsx(n.code,{children:`null`}),` that fires during cut, copy, or paste actions.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — A promise that resolves to the string content of the clipboard, or an empty string if retrieval fails.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getClipboardData } from '@dxtmisha/functional-basic'

// Direct usage
document.querySelector('#paste-btn')?.addEventListener('click', async () => {
  const text = await getClipboardData()
  console.log('Clipboard text:', text)
})

// Usage inside a 'paste' event handler
document.addEventListener('paste', async (event) => {
  const text = await getClipboardData(event)
  console.log('Pasted text:', text)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};