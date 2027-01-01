import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/convectorShadow - Chuyển đổi cấu trúc bóng sang giá trị bóng CSS`}),`
`,c.jsx(n.h1,{id:`convectorshadow`,children:c.jsx(n.code,{children:`convectorShadow`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`convectorShadow`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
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
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = {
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};