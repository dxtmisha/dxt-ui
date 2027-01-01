import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/resizeImage - Asynchronously resize image`}),`
`,c.jsx(t.h1,{id:`resizeimage`,children:c.jsx(t.code,{children:`resizeImage`})}),`
`,c.jsxs(t.p,{children:[`Asynchronously loads and resizes an image if its width or height exceeds the specified `,c.jsx(t.code,{children:`maxSize`}),`. Returns a Promise with a Data URL string of the scaled image, or the original source if no scaling is needed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: HTMLImageElement | string | null`}),` — The image element or string source (URL, Data URL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize?: number = 1280`}),` — The maximum allowed size in pixels (defaults to `,c.jsx(t.code,{children:`1280`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: string`}),` — Optional MIME type for the resulting Data URL (e.g., `,c.jsx(t.code,{children:`'image/jpeg'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — A promise resolving with the resized Data URL string or the original source.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resizeImage } from '@dxtmisha/functional-basic'

// Resize from Data URL or URL
const resizedDataUrl = await resizeImage('data:image/png;base64,...', 1280)
console.log(resizedDataUrl)

// Usage with an <img> element
const img = document.querySelector('img')
if (img) {
  const result = await resizeImage(img, 800, 'image/jpeg')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};