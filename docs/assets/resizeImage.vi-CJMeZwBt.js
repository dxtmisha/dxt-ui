import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/resizeImage - Thay đổi kích thước hình ảnh bất đồng bộ`}),`
`,c.jsx(t.h1,{id:`resizeimage`,children:c.jsx(t.code,{children:`resizeImage`})}),`
`,c.jsxs(t.p,{children:[`Tải và thay đổi kích thước hình ảnh một cách bất đồng bộ nếu chiều rộng hoặc chiều cao vượt quá `,c.jsx(t.code,{children:`maxSize`}),` được chỉ định. Trả về một Promise chứa chuỗi Data URL của hình ảnh đã thu nhỏ, hoặc nguồn ban đầu nếu không cần thu nhỏ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: HTMLImageElement | string | null`}),` — Phần tử hình ảnh hoặc nguồn chuỗi (URL, Data URL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize?: number = 1280`}),` — Kích thước tối đa cho phép tính bằng pixel (mặc định là `,c.jsx(t.code,{children:`1280`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: string`}),` — Loại MIME tùy chọn cho Data URL kết quả (ví dụ: `,c.jsx(t.code,{children:`'image/jpeg'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<string>`}),` — Một promise trả về chuỗi Data URL đã thay đổi kích thước hoặc nguồn ban đầu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resizeImage } from '@dxtmisha/functional-basic'

// Thu nhỏ hình ảnh từ Data URL hoặc URL
const resizedDataUrl = await resizeImage('data:image/png;base64,...', 1280)
console.log(resizedDataUrl)

// Sử dụng với phần tử <img>
const img = document.querySelector('img')
if (img) {
  const result = await resizeImage(img, 800, 'image/jpeg')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};