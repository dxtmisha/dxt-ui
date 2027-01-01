import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/blobToBase64 - Converting Blob to Base64`}),`
`,l.jsx(t.h1,{id:`blobtobase64`,children:l.jsx(t.code,{children:`blobToBase64`})}),`
`,l.jsxs(t.p,{children:[`An asynchronous isomorphic utility that converts binary `,l.jsx(t.code,{children:`Blob`}),` or `,l.jsx(t.code,{children:`File`}),` instances into Base64-encoded strings, supporting both formatted Data URLs and raw Base64 payloads across browser and server environments.`]}),`
`,l.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Isomorphic Dual-Engine Architecture`}),` — Automatically determines runtime environment via `,l.jsx(t.code,{children:`isDomRuntime()`}),`: utilizes browser `,l.jsx(t.code,{children:`FileReader`}),` in client contexts and Node.js `,l.jsx(t.code,{children:`Buffer`}),` alongside `,l.jsx(t.code,{children:`blob.arrayBuffer()`}),` in SSR/server contexts.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Flexible Payload Formatting`}),` — Generates complete RFC 2397 Data URLs (e.g. `,l.jsx(t.code,{children:`data:image/png;base64,...`}),`) by default for direct image `,l.jsx(t.code,{children:`src`}),` binding, or extracts clean Base64 payloads via `,l.jsx(t.code,{children:`clean = true`}),` for network API payloads.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Permissive Nullish Guard`}),` — Gracefully handles `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, empty Blobs (`,l.jsx(t.code,{children:`new Blob([])`}),`), and zero-byte slices by returning `,l.jsx(t.code,{children:`undefined`}),` instead of throwing unhandled exceptions.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`MIME Type Preservation`}),` — Faithfully retains the original Blob MIME type (`,l.jsx(t.code,{children:`blob.type`}),`) in the formatted Data URL scheme.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Comprehensive Multilingual & Binary Support`}),` — Accurately encodes UTF-8 Unicode characters (Cyrillic, Vietnamese, CJK, Emoji) and arbitrary raw binary buffers without data corruption.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Safe & Non-Crashing`}),` — Fully encapsulated in `,l.jsx(t.code,{children:`try...catch`}),` blocks to protect against aborted reads or missing environment APIs.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`blob?: Blob | null`}),` — The `,l.jsx(t.code,{children:`Blob`}),` or `,l.jsx(t.code,{children:`File`}),` object to convert. Safely returns `,l.jsx(t.code,{children:`undefined`}),` if nullish or empty.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`clean: boolean = false`}),` — When set to `,l.jsx(t.code,{children:`true`}),`, strips the leading Data URL scheme (`,l.jsx(t.code,{children:`data:<mime>;base64,`}),`) and returns only the Base64-encoded string.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`Promise<string | undefined>`}),` — A Promise resolving to the Base64 string or Data URL, or `,l.jsx(t.code,{children:`undefined`}),` if the input is empty or conversion fails.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};