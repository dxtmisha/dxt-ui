import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đa phương tiện & Nhị phân/resizeImageByMax - Thay đổi kích thước hình ảnh theo cạnh tối đa`}),`
`,c.jsx(t.h1,{id:`resizeimagebymax`,children:c.jsx(t.code,{children:`resizeImageByMax`})}),`
`,c.jsx(t.p,{children:`Thay đổi kích thước hình ảnh theo tỷ lệ để vừa với giới hạn kích thước tối đa được chỉ định (theo chiều rộng, chiều cao hoặc tự động theo cạnh lớn nhất). Trả về Chuỗi Data URL được mã hóa Base64 của hình ảnh đã thu nhỏ.`}),`
`,c.jsx(t.p,{children:`Hàm này hữu ích để nén hình ảnh trực tiếp (on the fly) trước khi tải lên máy chủ.`}),`
`,c.jsxs(t.p,{children:[`Thao tác này đồng bộ và yêu cầu hình ảnh đã tải với kích thước tự nhiên hợp lệ. Hàm không chờ URL dạng chuỗi tải xong; đầu vào chưa tải hoặc không được hỗ trợ trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image?: unknown`}),` — Phần tử hình ảnh đã tải hoặc nguồn dạng chuỗi; giá trị không được hỗ trợ trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize: number = 0`}),` — Kích thước pixel tối đa cho phép (đối với chiều rộng hoặc chiều cao). Giá trị không dương tắt thay đổi kích thước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: ResizeImageByMaxType = 'auto'`}),` — Chiến lược mở rộng/thu nhỏ: `,c.jsx(t.code,{children:`'auto'`}),`, `,c.jsx(t.code,{children:`'width'`}),`, hoặc `,c.jsx(t.code,{children:`'height'`}),`. Mặc định là `,c.jsx(t.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeData?: string`}),` — Loại MIME tùy chọn cho chuỗi Data URL trả về (ví dụ, `,c.jsx(t.code,{children:`'image/jpeg'`}),`). Mặc định là `,c.jsx(t.code,{children:`'image/png'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality?: number`}),` — Hệ số chất lượng tùy chọn từ 0 đến 1 cho các định dạng nén có mất dữ liệu (`,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string | undefined`}),` — Một chuỗi Data URL chứa hình ảnh đã thay đổi kích thước hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu hình ảnh không thể được xử lý hoặc kích thước của nó đã nhỏ hơn/bằng `,c.jsx(t.code,{children:`maxSize`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { resizeImageByMax } from '@dxtmisha/functional-basic'

const imgElement = document.querySelector('img')
if (imgElement) {
  const resizedDataUrl = resizeImageByMax(imgElement, 800)

  console.log(resizedDataUrl)
  // 'data:image/png;base64,iVBORw0KGgo...'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};