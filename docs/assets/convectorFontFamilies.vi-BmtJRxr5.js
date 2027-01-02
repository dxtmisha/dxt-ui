import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/convectorFontFamilies - Định dạng định nghĩa họ phông chữ`}),`
`,c.jsx(t.h1,{id:`convectorfontfamilies`,children:c.jsx(t.code,{children:`convectorFontFamilies`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`convectorFontFamilies`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Hàm này chuyển đổi các chuỗi họ phông chữ thô thành danh sách phông chữ CSS tiêu chuẩn bằng cách thêm các phông chữ dự phòng hệ thống mặc định.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — phần tử thuộc tính token thiết kế cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`}),` — hàm trực tiếp thay đổi thuộc tính `,c.jsx(t.code,{children:`value`}),` của đối tượng `,c.jsx(t.code,{children:`item`}),` được truyền vào.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra xem `,c.jsx(t.code,{children:`item.value`}),` có phải là một chuỗi và không chứa các ký tự nội suy ngoặc nhọn `,c.jsx(t.code,{children:`{`}),` hoặc `,c.jsx(t.code,{children:`}`}),` hay không. Nếu cả hai điều kiện được đáp ứng, nó sẽ bao bọc giá trị trong dấu nháy đơn và thêm `,c.jsx(t.code,{children:`, sans-serif`}),` để đảm bảo dự phòng phông chữ trình duyệt tiêu chuẩn.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = { value: 'Inter' }
convectorFontFamilies(item)

console.log(item.value) // "'Inter', sans-serif"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};