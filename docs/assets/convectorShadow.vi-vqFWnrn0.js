import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Functions/convectorShadow - Chuyển đổi cấu trúc bóng sang giá trị bóng CSS`}),`
`,c.jsx(n.h1,{id:`convectorshadow`,children:c.jsx(n.code,{children:`convectorShadow`})}),`
`,c.jsxs(n.p,{children:[`Hàm này chuyển đổi các cấu hình bóng (shadow) thô hoặc các mảng cấu hình bóng thành các giá trị chuỗi `,c.jsx(n.code,{children:`box-shadow`}),` CSS.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — phần tử thuộc tính token thiết kế cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`}),` — hàm trực tiếp thay đổi thuộc tính `,c.jsx(n.code,{children:`value`}),` của đối tượng `,c.jsx(n.code,{children:`item`}),` được truyền vào.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.p,{children:[`Hàm kiểm tra xem `,c.jsx(n.code,{children:`item.value`}),` có phải là một đối tượng hay không. Nếu có, nó duyệt qua các cấu hình bóng (chuyển đổi đối tượng đơn lẻ thành mảng nếu cần). Đối với mỗi cấu hình bóng:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Ánh xạ kiểu `,c.jsx(n.code,{children:`innerShadow`}),` thành `,c.jsx(n.code,{children:`inset`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Phân tích các kích thước độ dời (`,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`y`}),`, `,c.jsx(n.code,{children:`blur`}),`, `,c.jsx(n.code,{children:`spread`}),`), thêm hậu tố `,c.jsx(n.code,{children:`px`}),` cho các chuỗi thuần số.`]}),`
`,c.jsxs(n.li,{children:[`Nếu tham số màu chứa một ngoặc nhọn nội suy `,c.jsx(n.code,{children:`{`}),`, nó bao bọc màu trong định dạng `,c.jsx(n.code,{children:`@ui.toCustomVarRgb(...)`}),`.`]}),`
`,c.jsx(n.li,{children:`Kết hợp tất cả các phần đã phân tích bằng dấu cách và kết hợp nhiều khai báo bóng bằng dấu phẩy.`}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { convectorShadow } from '@dxtmisha/scripts'

const item = {
  value: {
    type: 'innerShadow',
    color: '{sys.color.primary}',
    x: '0',
    y: '4',
    blur: '10',
    spread: '2'
  }
}
convectorShadow(item)

console.log(item.value) // "inset 0px 4px 10px 2px @ui.toCustomVarRgb({sys.color.primary})"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};