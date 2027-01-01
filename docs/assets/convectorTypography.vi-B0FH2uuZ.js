import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Functions/convectorTypography - Định dạng giá trị типографика (Typography)`}),`
`,c.jsx(t.h1,{id:`convectortypography`,children:c.jsx(t.code,{children:`convectorTypography`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`convectorTypography`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Hàm này chuẩn hóa các token thiết kế kiểu chữ (typography) bằng cách chuyển đổi các giá trị chuỗi đơn giản thành các cấu hình phông chữ cơ bản tiêu chuẩn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — phần tử thuộc tính token thiết kế cần chuyển đổi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`}),` — hàm trực tiếp thay đổi thuộc tính `,c.jsx(t.code,{children:`value`}),` của đối tượng `,c.jsx(t.code,{children:`item`}),` được truyền vào.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.p,{children:[`Hàm kiểm tra xem `,c.jsx(t.code,{children:`item.value`}),` có phải là một chuỗi hay không. Nếu có, nó bao bọc chuỗi bên trong một đối tượng khóa-giá trị dưới thuộc tính chủ đề `,c.jsx(t.code,{children:`basic`}),`: `,c.jsx(t.code,{children:`{ basic: item.value }`}),` để đảm bảo tính nhất quán với các cấu trúc kiểu chữ thích ứng phức tạp.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = { value: '16px/1.5 Inter' }
convectorTypography(item)

console.log(item.value) // { basic: "16px/1.5 Inter" }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};