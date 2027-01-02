import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/DOM & Elements/getElementImage - Get image element`}),`
`,c.jsx(t.h1,{id:`getelementimage`,children:c.jsx(t.code,{children:`getElementImage`})}),`
`,c.jsxs(t.p,{children:[`Used to safely retrieve an `,c.jsx(t.code,{children:`HTMLImageElement`}),` node. If a string (an image URL) is passed as input, the function creates a new `,c.jsx(t.code,{children:`<img>`}),` tag, optionally attaches `,c.jsx(t.code,{children:`onload`}),` and `,c.jsx(t.code,{children:`onerror`}),` event listeners, and then assigns the URL to its `,c.jsx(t.code,{children:`src`}),` attribute. If an `,c.jsx(t.code,{children:`HTMLImageElement`}),` object is already passed, it returns it immediately unchanged.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — An image element or a string source (URL / Base64 / Blob URL). Other values return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onload?: GetElementImageCallback`}),` (`,c.jsx(t.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Optional callback invoked on successful image loading.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onerror?: GetElementImageCallback`}),` (`,c.jsx(t.code,{children:`(image: HTMLImageElement, event?: Event | string) => void`}),`) — Optional callback invoked on image load error.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`HTMLImageElement | undefined`}),` — A ready-to-use `,c.jsx(t.code,{children:`<img>`}),` tag, or `,c.jsx(t.code,{children:`undefined`}),` if the environment does not allow its creation (e.g., SSR) or if `,c.jsx(t.code,{children:`image`}),` was omitted.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getElementImage } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};