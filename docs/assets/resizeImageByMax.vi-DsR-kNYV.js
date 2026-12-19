import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/resizeImageByMax - Thay đổi kích thước hình ảnh theo cạnh tối đa`}),`
`,c.jsx(n.h1,{id:`resizeimagebymax`,children:c.jsx(n.code,{children:`resizeImageByMax`})}),`
`,c.jsx(n.p,{children:`Thay đổi kích thước hình ảnh theo tỷ lệ để vừa với giới hạn kích thước tối đa được chỉ định (theo chiều rộng, chiều cao hoặc tự động theo cạnh lớn nhất). Trả về Chuỗi Data URL được mã hóa Base64 của hình ảnh đã thu nhỏ.`}),`
`,c.jsx(n.p,{children:`Hàm này hữu ích để nén hình ảnh trực tiếp (on the fly) trước khi tải lên máy chủ.`}),`
`,c.jsxs(n.p,{children:[`Thao tác này đồng bộ và yêu cầu hình ảnh đã tải với kích thước tự nhiên hợp lệ. Hàm không chờ URL dạng chuỗi tải xong; đầu vào chưa tải hoặc không được hỗ trợ trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image?: unknown`}),` — Phần tử hình ảnh đã tải hoặc nguồn dạng chuỗi; giá trị không được hỗ trợ trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize: number = 0`}),` — Kích thước pixel tối đa cho phép (đối với chiều rộng hoặc chiều cao). Giá trị không dương tắt thay đổi kích thước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: ResizeImageByMaxType = 'auto'`}),` — Chiến lược mở rộng/thu nhỏ: `,c.jsx(n.code,{children:`'auto'`}),`, `,c.jsx(n.code,{children:`'width'`}),`, hoặc `,c.jsx(n.code,{children:`'height'`}),`. Mặc định là `,c.jsx(n.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: string`}),` — Loại MIME tùy chọn cho chuỗi Data URL trả về (ví dụ, `,c.jsx(n.code,{children:`'image/jpeg'`}),`). Mặc định là `,c.jsx(n.code,{children:`'image/png'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality?: number`}),` — Hệ số chất lượng tùy chọn từ 0 đến 1 cho các định dạng nén có mất dữ liệu (`,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string | undefined`}),` — Một chuỗi Data URL chứa hình ảnh đã thay đổi kích thước hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu hình ảnh không thể được xử lý hoặc kích thước của nó đã nhỏ hơn/bằng `,c.jsx(n.code,{children:`maxSize`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { resizeImageByMax } from '@dxtmisha/functional-basic'

const imgElement = document.querySelector('img')
if (imgElement) {
  const resizedDataUrl = resizeImageByMax(imgElement, 800)

  console.log(resizedDataUrl)
  // 'data:image/png;base64,iVBORw0KGgo...'
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};