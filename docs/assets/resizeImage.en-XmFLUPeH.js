import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/resizeImage - Asynchronously resize image`}),`
`,c.jsx(n.h1,{id:`resizeimage`,children:c.jsx(n.code,{children:`resizeImage`})}),`
`,c.jsxs(n.p,{children:[`Asynchronously loads and resizes an image if its width or height exceeds the specified `,c.jsx(n.code,{children:`maxSize`}),`. Returns a Promise with a Data URL string of the scaled image, or the original source if no scaling is needed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: HTMLImageElement | string | null`}),` — The image element or string source (URL, Data URL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize?: number = 1280`}),` — The maximum allowed size in pixels (defaults to `,c.jsx(n.code,{children:`1280`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: string`}),` — Optional MIME type for the resulting Data URL (e.g., `,c.jsx(n.code,{children:`'image/jpeg'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — A promise resolving with the resized Data URL string or the original source.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resizeImage } from '@dxtmisha/functional-basic'

// Resize from Data URL or URL
const resizedDataUrl = await resizeImage('data:image/png;base64,...', 1280)
console.log(resizedDataUrl)

// Usage with an <img> element
const img = document.querySelector('img')
if (img) {
  const result = await resizeImage(img, 800, 'image/jpeg')
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};