import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/getImageSrc - Lấy đường dẫn nguồn hình ảnh`}),`
`,c.jsx(t.h1,{id:`getimagesrc`,children:c.jsx(t.code,{children:`getImageSrc`})}),`
`,c.jsxs(t.p,{children:[`Dùng để lấy chuỗi nguồn (`,c.jsx(t.code,{children:`src`}),`) một cách an toàn từ đối tượng `,c.jsx(t.code,{children:`HTMLImageElement`}),`, đối tượng có thuộc tính `,c.jsx(t.code,{children:`src`}),`, hoặc chuỗi (URL / Data URL). Nếu truyền vào một chuỗi, hàm sẽ trả về chính chuỗi đó. Nếu truyền vào một phần tử `,c.jsx(t.code,{children:`<img>`}),` hoặc đối tượng có `,c.jsx(t.code,{children:`src`}),`, hàm sẽ trả về giá trị chuỗi của `,c.jsx(t.code,{children:`src`}),`. Giá trị không được hỗ trợ hoặc `,c.jsx(t.code,{children:`src`}),` không phải chuỗi sẽ trả về chuỗi rỗng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — Phần tử hình ảnh, đối tượng có `,c.jsx(t.code,{children:`src`}),` dạng chuỗi hoặc nguồn chuỗi (URL). Giá trị không được hỗ trợ, kể cả `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`, trả về chuỗi rỗng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Chuỗi nguồn hình ảnh hoặc chuỗi rỗng `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getImageSrc } from '@dxtmisha/functional-basic'

// Truyền vào chuỗi URL
const src1 = getImageSrc('https://example.com/photo.png')
console.log(src1) // 'https://example.com/photo.png'

// Truyền vào phần tử img
const imgElement = document.querySelector('img')
const src2 = getImageSrc(imgElement)
console.log(src2) // 'https://example.com/...'

// Truyền vào đối tượng có thuộc tính src
const src3 = getImageSrc({ src: 'https://example.com/item.png' })
console.log(src3) // 'https://example.com/item.png'

// Truyền vào null hoặc undefined
console.log(getImageSrc(undefined)) // ''
console.log(getImageSrc(null)) // ''
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};