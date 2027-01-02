import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/getImageSrc - Get image source URL`}),`
`,c.jsx(t.h1,{id:`getimagesrc`,children:c.jsx(t.code,{children:`getImageSrc`})}),`
`,c.jsxs(t.p,{children:[`Safely extracts the source URL or Data URL string from an `,c.jsx(t.code,{children:`HTMLImageElement`}),`, an object with a `,c.jsx(t.code,{children:`src`}),` property, or a string value. If a string is provided, it is returned directly. If an `,c.jsx(t.code,{children:`<img>`}),` element or object with a `,c.jsx(t.code,{children:`src`}),` property is provided, its `,c.jsx(t.code,{children:`src`}),` string is returned. Returns an empty string for unsupported values or a non-string `,c.jsx(t.code,{children:`src`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — An image element, object with a string `,c.jsx(t.code,{children:`src`}),`, or string source (URL). Unsupported values, including `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, return an empty string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — The image source string or an empty string `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getImageSrc } from '@dxtmisha/functional-basic'

// Passing a string URL
const src1 = getImageSrc('https://example.com/photo.png')
console.log(src1) // 'https://example.com/photo.png'

// Passing an HTMLImageElement
const imgElement = document.querySelector('img')
const src2 = getImageSrc(imgElement)
console.log(src2) // 'https://example.com/...'

// Passing an object with src property
const src3 = getImageSrc({ src: 'https://example.com/item.png' })
console.log(src3) // 'https://example.com/item.png'

// Passing null or undefined
console.log(getImageSrc(undefined)) // ''
console.log(getImageSrc(null)) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};