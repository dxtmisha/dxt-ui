import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Media & Binary/getImageSrc - Get image source URL`}),`
`,c.jsx(n.h1,{id:`getimagesrc`,children:c.jsx(n.code,{children:`getImageSrc`})}),`
`,c.jsxs(n.p,{children:[`Safely extracts the source URL or Data URL string from an `,c.jsx(n.code,{children:`HTMLImageElement`}),`, an object with a `,c.jsx(n.code,{children:`src`}),` property, or a string value. If a string is provided, it is returned directly. If an `,c.jsx(n.code,{children:`<img>`}),` element or object with a `,c.jsx(n.code,{children:`src`}),` property is provided, its `,c.jsx(n.code,{children:`src`}),` string is returned. Returns an empty string for unsupported values or a non-string `,c.jsx(n.code,{children:`src`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — An image element, object with a string `,c.jsx(n.code,{children:`src`}),`, or string source (URL). Unsupported values, including `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, return an empty string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — The image source string or an empty string `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getImageSrc } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};