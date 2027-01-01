import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/ensureMaxSize - Resize image to fit maximum size`}),`
`,c.jsx(t.h1,{id:`ensuremaxsize`,children:c.jsx(t.code,{children:`ensureMaxSize`})}),`
`,c.jsxs(t.p,{children:[`Ensures that an image does not exceed the maximum size by resizing it if needed. If resizing is not required or fails, returns the original image encoded in Base64. In non-DOM environments (SSR) or on load error, it resolves with an empty string `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:`This function is useful for optimizing images before uploading them to a server, reducing bandwidth usage and storage requirements.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: Uint8Array`}),` — The image file as a `,c.jsx(t.code,{children:`Uint8Array`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress: number = 0.56`}),` — The maximum size as a fraction of the original size.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string = 'image/jpeg'`}),` — The MIME type of the output image.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Returns a promise that resolves with the Base64 string of the resized image.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ensureMaxSize } from '@dxtmisha/functional-basic'

async function processImage(u8array: Uint8Array) {
  const base64 = await ensureMaxSize(u8array, 0.8, 'image/webp')
  console.log(base64) // 'data:image/webp;base64,...'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};