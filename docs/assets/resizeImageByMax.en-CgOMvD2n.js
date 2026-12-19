import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/resizeImageByMax - Resize image by maximum dimension`}),`
`,c.jsx(n.h1,{id:`resizeimagebymax`,children:c.jsx(n.code,{children:`resizeImageByMax`})}),`
`,c.jsx(n.p,{children:`Proportionally resizes an image to fit within the specified maximum size constraints (by width, height, or automatically by the longest side). Returns a Base64-encoded Data URL of the scaled image.`}),`
`,c.jsx(n.p,{children:`This function is useful for compressing images on the fly before uploading to a server.`}),`
`,c.jsxs(n.p,{children:[`The operation is synchronous and requires a loaded image with valid natural dimensions. It does not wait for a string URL to load; unloaded or unsupported inputs return `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — A loaded image element or string source; unsupported values return `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize: number = 0`}),` — The maximum allowed size in pixels (for width or height). Non-positive values disable resizing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: ResizeImageByMaxType = 'auto'`}),` — The scaling strategy: `,c.jsx(n.code,{children:`'auto'`}),`, `,c.jsx(n.code,{children:`'width'`}),`, or `,c.jsx(n.code,{children:`'height'`}),`. Defaults to `,c.jsx(n.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: string`}),` — Optional MIME type for the resulting Data URL (e.g., `,c.jsx(n.code,{children:`'image/jpeg'`}),`). Defaults to `,c.jsx(n.code,{children:`'image/png'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality?: number`}),` — Optional quality factor between 0 and 1 for lossy compression formats (`,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — A Data URL string containing the resized image, or `,c.jsx(n.code,{children:`undefined`}),` if the image could not be processed or is already smaller than or equal to `,c.jsx(n.code,{children:`maxSize`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resizeImageByMax } from '@dxtmisha/functional-basic'

const imgElement = document.querySelector('img')
if (imgElement) {
  const resizedDataUrl = resizeImageByMax(imgElement, 800)

  console.log(resizedDataUrl)
  // 'data:image/png;base64,iVBORw0KGgo...'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};