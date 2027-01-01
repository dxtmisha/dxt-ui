import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/getClipboardData - Get data from clipboard`}),`
`,c.jsx(t.h1,{id:`getclipboarddata`,children:c.jsx(t.code,{children:`getClipboardData`})}),`
`,c.jsx(t.p,{children:`Asynchronously extracts text from the clipboard.`}),`
`,c.jsxs(t.p,{children:[`This function primarily attempts to retrieve text data from the provided `,c.jsx(t.code,{children:`ClipboardEvent`}),` (e.g., when handling a `,c.jsx(t.code,{children:`paste`}),` event). It falls back to reading directly from the system clipboard using `,c.jsx(t.code,{children:`navigator.clipboard.readText()`}),` only when the event text result is `,c.jsx(t.code,{children:`null`}),` or `,c.jsx(t.code,{children:`undefined`}),`, including when the event or its `,c.jsx(t.code,{children:`clipboardData`}),` is missing. An empty string returned by `,c.jsx(t.code,{children:`getData('text')`}),` is preserved without reading the system clipboard.`]}),`
`,c.jsxs(t.p,{children:[`If an error occurs while reading the clipboard, it is reported via `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'clipboard'`}),`, `,c.jsx(t.code,{children:`code: 'error'`}),`) and the function safely resolves to an empty string `,c.jsx(t.code,{children:`''`}),`. In non-DOM environments (e.g., SSR), it immediately returns `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Note: Using `,c.jsx(t.code,{children:`navigator.clipboard.readText()`}),` requires a secure context (HTTPS) and may require the user to explicitly grant clipboard reading permissions in some browsers.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: ClipboardEvent | null`}),` — The optional clipboard event or `,c.jsx(t.code,{children:`null`}),` that fires during cut, copy, or paste actions.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — A promise that resolves to the string content of the clipboard, or an empty string if retrieval fails.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getClipboardData } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};