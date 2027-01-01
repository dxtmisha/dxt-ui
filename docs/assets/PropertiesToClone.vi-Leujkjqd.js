import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToClone - Bộ chuyển đổi kế thừa tham số`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoclone`,children:`Lớp PropertiesToClone`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToClone`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToClone`}),` nhân bản các tham số cấu hình và cấu trúc cấu hình từ các phần tử cha xuống các thuộc tính con tương ứng. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình phân cấp (Cascading)`}),` — Nhân bản các cài đặt được đánh dấu bằng `,c.jsx(t.code,{children:`settingClone`}),` xuống cây thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duyệt sâu`}),` — Quét và kế thừa các thuộc tính một cách đệ quy cho các thuộc tính tương tự ở các phần tử con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bỏ qua kiểu dữ liệu`}),` — Tự động bỏ qua các kiểu biến và thuộc tính trong quá trình nhân bản để tránh ghi đè giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu trạng thái của các thuộc tính đã xử lý vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`007-01-clone`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToClone(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-nhân-bản`,children:`Thao tác nhân bản`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua tất cả các thuộc tính và áp dụng nhân bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findItem(parent: PropertyItem, name: string): PropertyItem[]`}),` — Tìm kiếm đệ quy các bản ghi thuộc tính tương tự ở các cấp con của phần tử cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(original: PropertyItem, properties: PropertyItem[]): void`}),` — Thực hiện tiêm thuộc tính, trộn các thuộc tính từ phần tử gốc mà không ghi đè lên dữ liệu hiện có.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};