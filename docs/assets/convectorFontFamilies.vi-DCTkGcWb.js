import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/convectorFontFamilies - Định dạng định nghĩa họ phông chữ`}),`
`,c.jsx(n.h1,{id:`convectorfontfamilies`,children:c.jsx(n.code,{children:`convectorFontFamilies`})}),`
`,c.jsx(n.p,{children:`Hàm này chuyển đổi các chuỗi họ phông chữ thô thành danh sách phông chữ CSS tiêu chuẩn bằng cách thêm các phông chữ dự phòng hệ thống mặc định.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — phần tử thuộc tính token thiết kế cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`}),` — hàm trực tiếp thay đổi thuộc tính `,c.jsx(n.code,{children:`value`}),` của đối tượng `,c.jsx(n.code,{children:`item`}),` được truyền vào.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra xem `,c.jsx(n.code,{children:`item.value`}),` có phải là một chuỗi và không chứa các ký tự nội suy ngoặc nhọn `,c.jsx(n.code,{children:`{`}),` hoặc `,c.jsx(n.code,{children:`}`}),` hay không. Nếu cả hai điều kiện được đáp ứng, nó sẽ bao bọc giá trị trong dấu nháy đơn và thêm `,c.jsx(n.code,{children:`, sans-serif`}),` để đảm bảo dự phòng phông chữ trình duyệt tiêu chuẩn.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { convectorFontFamilies } from '@dxtmisha/scripts'

const item = { value: 'Inter' }
convectorFontFamilies(item)

console.log(item.value) // "'Inter', sans-serif"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};