import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToProperty - Bộ chuyển đổi thuộc tính CSS tùy chỉnh`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoproperty`,children:`Lớp PropertiesToProperty`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToProperty`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToProperty`}),` định dạng các token thiết kế đại diện cho các thuộc tính CSS tiêu chuẩn (như background, padding, margin) thành các bộ chọn thuộc tính ở dạng kebab-case chuẩn hóa. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToVar`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng thuộc tính CSS`}),` — Chuyển đổi tên thuộc tính thành các khóa biểu diễn bố cục ở định dạng kebab-case.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính năng kế thừa`}),` — Tận dụng tất cả logic tính toán biến, độ mờ (opacity) và giải quyết giá trị từ lớp cha `,c.jsx(t.code,{children:`PropertiesToVar`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu các thuộc tính vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`024-property`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToProperty(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vòng-đời--hỗ-trợ`,children:`Vòng đời & Hỗ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName({ name, item }: PropertyItemsItem): string`}),` — Ghi đè bộ trợ giúp giải quyết tên để trả về biểu diễn kebab-case của tên thuộc tính đã chuyển đổi.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};