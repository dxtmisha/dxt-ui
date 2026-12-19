import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/ensureMaxSize - Resize image to fit maximum size`}),`
`,c.jsx(n.h1,{id:`ensuremaxsize`,children:c.jsx(n.code,{children:`ensureMaxSize`})}),`
`,c.jsxs(n.p,{children:[`Ensures that an image does not exceed the maximum size by resizing it if needed. If resizing is not required or fails, returns the original image encoded in Base64. In non-DOM environments (SSR) or on load error, it resolves with an empty string `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:`This function is useful for optimizing images before uploading them to a server, reducing bandwidth usage and storage requirements.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: Uint8Array`}),` — The image file as a `,c.jsx(n.code,{children:`Uint8Array`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress: number = 0.56`}),` — The maximum size as a fraction of the original size.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string = 'image/jpeg'`}),` — The MIME type of the output image.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Returns a promise that resolves with the Base64 string of the resized image.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ensureMaxSize } from '@dxtmisha/functional-basic'

async function processImage(u8array: Uint8Array) {
  const base64 = await ensureMaxSize(u8array, 0.8, 'image/webp')
  console.log(base64) // 'data:image/webp;base64,...'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};