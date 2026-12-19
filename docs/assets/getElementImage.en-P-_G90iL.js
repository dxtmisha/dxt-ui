import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementImage - Get image element`}),`
`,c.jsx(n.h1,{id:`getelementimage`,children:c.jsx(n.code,{children:`getElementImage`})}),`
`,c.jsxs(n.p,{children:[`Used to safely retrieve an `,c.jsx(n.code,{children:`HTMLImageElement`}),` node. If a string (an image URL) is passed as input, the function creates a new `,c.jsx(n.code,{children:`<img>`}),` tag, optionally attaches `,c.jsx(n.code,{children:`onload`}),` and `,c.jsx(n.code,{children:`onerror`}),` event listeners, and then assigns the URL to its `,c.jsx(n.code,{children:`src`}),` attribute. If an `,c.jsx(n.code,{children:`HTMLImageElement`}),` object is already passed, it returns it immediately unchanged.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — An image element or a string source (URL / Base64 / Blob URL). Other values return `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onload?: GetElementImageCallback`}),` (`,c.jsx(n.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Optional callback invoked on successful image loading.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onerror?: GetElementImageCallback`}),` (`,c.jsx(n.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Optional callback invoked on image load error.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`HTMLImageElement | undefined`}),` — A ready-to-use `,c.jsx(n.code,{children:`<img>`}),` tag, or `,c.jsx(n.code,{children:`undefined`}),` if the environment does not allow its creation (e.g., SSR) or if `,c.jsx(n.code,{children:`image`}),` was omitted.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getElementImage } from '@dxtmisha/functional-basic'

// 1. Simple creation from a string URL
const img1 = getElementImage('/path/to/image.png')
console.log(img1 instanceof HTMLImageElement) // true
console.log(img1?.src) // 'http://.../path/to/image.png'

// 2. Creation with load and error lifecycle callbacks
const imgWithEvents = getElementImage(
  '/path/to/avatar.jpg',
  (image) => console.log('Image loaded successfully:', image.naturalWidth),
  (image) => console.error('Image load failed:', image.src)
)

// 3. Passing an existing img tag (returned directly without modifications)
const existingImg = document.createElement('img')
const img2 = getElementImage(existingImg)
console.log(img2 === existingImg) // true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};