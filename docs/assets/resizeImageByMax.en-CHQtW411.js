import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/resizeImageByMax - Resize image by maximum dimension`}),`
`,c.jsx(t.h1,{id:`resizeimagebymax`,children:c.jsx(t.code,{children:`resizeImageByMax`})}),`
`,c.jsx(t.p,{children:`Proportionally resizes an image to fit within the specified maximum size constraints (by width, height, or automatically by the longest side). Returns a Base64-encoded Data URL of the scaled image.`}),`
`,c.jsx(t.p,{children:`This function is useful for compressing images on the fly before uploading to a server.`}),`
`,c.jsxs(t.p,{children:[`The operation is synchronous and requires a loaded image with valid natural dimensions. It does not wait for a string URL to load; unloaded or unsupported inputs return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — A loaded image element or string source; unsupported values return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize: number = 0`}),` — The maximum allowed size in pixels (for width or height). Non-positive values disable resizing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: ResizeImageByMaxType = 'auto'`}),` — The scaling strategy: `,c.jsx(t.code,{children:`'auto'`}),`, `,c.jsx(t.code,{children:`'width'`}),`, or `,c.jsx(t.code,{children:`'height'`}),`. Defaults to `,c.jsx(t.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: string`}),` — Optional MIME type for the resulting Data URL (e.g., `,c.jsx(t.code,{children:`'image/jpeg'`}),`). Defaults to `,c.jsx(t.code,{children:`'image/png'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality?: number`}),` — Optional quality factor between 0 and 1 for lossy compression formats (`,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — A Data URL string containing the resized image, or `,c.jsx(t.code,{children:`undefined`}),` if the image could not be processed or is already smaller than or equal to `,c.jsx(t.code,{children:`maxSize`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resizeImageByMax } from '@dxtmisha/functional-basic'

const imgElement = document.querySelector('img')
if (imgElement) {
  const resizedDataUrl = resizeImageByMax(imgElement, 800)

  console.log(resizedDataUrl)
  // 'data:image/png;base64,iVBORw0KGgo...'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};