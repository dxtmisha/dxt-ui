import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/convectorShadow - Chuyển đổi cấu trúc bóng sang giá trị bóng CSS`}),`
`,c.jsx(t.h1,{id:`convectorshadow`,children:c.jsx(t.code,{children:`convectorShadow`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`convectorShadow`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hàm này chuyển đổi các cấu hình bóng (shadow) thô hoặc các mảng cấu hình bóng thành các giá trị chuỗi `,c.jsx(t.code,{children:`box-shadow`}),` CSS.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — phần tử thuộc tính token thiết kế cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`}),` — hàm trực tiếp thay đổi thuộc tính `,c.jsx(t.code,{children:`value`}),` của đối tượng `,c.jsx(t.code,{children:`item`}),` được truyền vào.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra xem `,c.jsx(t.code,{children:`item.value`}),` có phải là một đối tượng hay không. Nếu có, nó duyệt qua các cấu hình bóng (chuyển đổi đối tượng đơn lẻ thành mảng nếu cần). Đối với mỗi cấu hình bóng:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Ánh xạ kiểu `,c.jsx(t.code,{children:`innerShadow`}),` thành `,c.jsx(t.code,{children:`inset`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Phân tích các kích thước độ dời (`,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`y`}),`, `,c.jsx(t.code,{children:`blur`}),`, `,c.jsx(t.code,{children:`spread`}),`), thêm hậu tố `,c.jsx(t.code,{children:`px`}),` cho các chuỗi thuần số.`]}),`
`,c.jsxs(t.li,{children:[`Nếu tham số màu chứa một ngoặc nhọn nội suy `,c.jsx(t.code,{children:`{`}),`, nó bao bọc màu trong định dạng `,c.jsx(t.code,{children:`@ui.toCustomVarRgb(...)`}),`.`]}),`
`,c.jsx(t.li,{children:`Kết hợp tất cả các phần đã phân tích bằng dấu cách và kết hợp nhiều khai báo bóng bằng dấu phẩy.`}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = {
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};