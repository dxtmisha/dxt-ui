import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/getImageSrc - Lấy đường dẫn nguồn hình ảnh`}),`
`,c.jsx(n.h1,{id:`getimagesrc`,children:c.jsx(n.code,{children:`getImageSrc`})}),`
`,c.jsxs(n.p,{children:[`Dùng để lấy chuỗi nguồn (`,c.jsx(n.code,{children:`src`}),`) một cách an toàn từ đối tượng `,c.jsx(n.code,{children:`HTMLImageElement`}),`, đối tượng có thuộc tính `,c.jsx(n.code,{children:`src`}),`, hoặc chuỗi (URL / Data URL). Nếu truyền vào một chuỗi, hàm sẽ trả về chính chuỗi đó. Nếu truyền vào một phần tử `,c.jsx(n.code,{children:`<img>`}),` hoặc đối tượng có `,c.jsx(n.code,{children:`src`}),`, hàm sẽ trả về giá trị chuỗi của `,c.jsx(n.code,{children:`src`}),`. Giá trị không được hỗ trợ hoặc `,c.jsx(n.code,{children:`src`}),` không phải chuỗi sẽ trả về chuỗi rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — Phần tử hình ảnh, đối tượng có `,c.jsx(n.code,{children:`src`}),` dạng chuỗi hoặc nguồn chuỗi (URL). Giá trị không được hỗ trợ, kể cả `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`, trả về chuỗi rỗng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Chuỗi nguồn hình ảnh hoặc chuỗi rỗng `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getImageSrc } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};