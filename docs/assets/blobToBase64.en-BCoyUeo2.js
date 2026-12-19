import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/blobToBase64 - Converting Blob to Base64`}),`
`,l.jsx(n.h1,{id:`blobtobase64`,children:l.jsx(n.code,{children:`blobToBase64`})}),`
`,l.jsxs(n.p,{children:[`An asynchronous isomorphic utility that converts binary `,l.jsx(n.code,{children:`Blob`}),` or `,l.jsx(n.code,{children:`File`}),` instances into Base64-encoded strings, supporting both formatted Data URLs and raw Base64 payloads across browser and server environments.`]}),`
`,l.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Isomorphic Dual-Engine Architecture`}),` — Automatically determines runtime environment via `,l.jsx(n.code,{children:`isDomRuntime()`}),`: utilizes browser `,l.jsx(n.code,{children:`FileReader`}),` in client contexts and Node.js `,l.jsx(n.code,{children:`Buffer`}),` alongside `,l.jsx(n.code,{children:`blob.arrayBuffer()`}),` in SSR/server contexts.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Flexible Payload Formatting`}),` — Generates complete RFC 2397 Data URLs (e.g. `,l.jsx(n.code,{children:`data:image/png;base64,...`}),`) by default for direct image `,l.jsx(n.code,{children:`src`}),` binding, or extracts clean Base64 payloads via `,l.jsx(n.code,{children:`clean = true`}),` for network API payloads.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Permissive Nullish Guard`}),` — Gracefully handles `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, empty Blobs (`,l.jsx(n.code,{children:`new Blob([])`}),`), and zero-byte slices by returning `,l.jsx(n.code,{children:`undefined`}),` instead of throwing unhandled exceptions.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`MIME Type Preservation`}),` — Faithfully retains the original Blob MIME type (`,l.jsx(n.code,{children:`blob.type`}),`) in the formatted Data URL scheme.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Comprehensive Multilingual & Binary Support`}),` — Accurately encodes UTF-8 Unicode characters (Cyrillic, Vietnamese, CJK, Emoji) and arbitrary raw binary buffers without data corruption.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Safe & Non-Crashing`}),` — Fully encapsulated in `,l.jsx(n.code,{children:`try...catch`}),` blocks to protect against aborted reads or missing environment APIs.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`blob?: Blob | null`}),` — The `,l.jsx(n.code,{children:`Blob`}),` or `,l.jsx(n.code,{children:`File`}),` object to convert. Safely returns `,l.jsx(n.code,{children:`undefined`}),` if nullish or empty.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`clean: boolean = false`}),` — When set to `,l.jsx(n.code,{children:`true`}),`, strips the leading Data URL scheme (`,l.jsx(n.code,{children:`data:<mime>;base64,`}),`) and returns only the Base64-encoded string.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`Promise<string | undefined>`}),` — A Promise resolving to the Base64 string or Data URL, or `,l.jsx(n.code,{children:`undefined`}),` if the input is empty or conversion fails.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { blobToBase64 } from '@dxtmisha/functional-basic'

// 1. Image preview binding (Data URL)
const fileInput = document.querySelector<HTMLInputElement>('#avatar')
const file = fileInput?.files?.[0]

const previewUrl = await blobToBase64(file)
if (previewUrl) {
// Directly bindable to <img :src="previewUrl" />
console.log(previewUrl) // 'data:image/png;base64,iVBORw0KGgo...'
}

// 2. Clean Base64 payload for JSON REST API
const rawBase64 = await blobToBase64(file, true)
if (rawBase64) {
await fetch('/api/upload', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ fileData: rawBase64 })
})
}

// 3. Permissive nullish handling (no runtime crashes)
const emptyResult = await blobToBase64(null)
console.log(emptyResult) // undefined
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};