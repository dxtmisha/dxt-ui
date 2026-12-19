import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/resizeImage - Thay đổi kích thước hình ảnh bất đồng bộ`}),`
`,c.jsx(n.h1,{id:`resizeimage`,children:c.jsx(n.code,{children:`resizeImage`})}),`
`,c.jsxs(n.p,{children:[`Tải và thay đổi kích thước hình ảnh một cách bất đồng bộ nếu chiều rộng hoặc chiều cao vượt quá `,c.jsx(n.code,{children:`maxSize`}),` được chỉ định. Trả về một Promise chứa chuỗi Data URL của hình ảnh đã thu nhỏ, hoặc nguồn ban đầu nếu không cần thu nhỏ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: HTMLImageElement | string | null`}),` — Phần tử hình ảnh hoặc nguồn chuỗi (URL, Data URL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize?: number = 1280`}),` — Kích thước tối đa cho phép tính bằng pixel (mặc định là `,c.jsx(n.code,{children:`1280`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: string`}),` — Loại MIME tùy chọn cho Data URL kết quả (ví dụ: `,c.jsx(n.code,{children:`'image/jpeg'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<string>`}),` — Một promise trả về chuỗi Data URL đã thay đổi kích thước hoặc nguồn ban đầu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resizeImage } from '@dxtmisha/functional-basic'

// Thu nhỏ hình ảnh từ Data URL hoặc URL
const resizedDataUrl = await resizeImage('data:image/png;base64,...', 1280)
console.log(resizedDataUrl)

// Sử dụng với phần tử <img>
const img = document.querySelector('img')
if (img) {
  const result = await resizeImage(img, 800, 'image/jpeg')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};