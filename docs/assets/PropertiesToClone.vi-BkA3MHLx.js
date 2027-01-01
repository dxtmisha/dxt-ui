import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToClone - Bộ chuyển đổi kế thừa tham số`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoclone`,children:`Lớp PropertiesToClone`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToClone`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToClone`}),` nhân bản các tham số cấu hình và cấu trúc cấu hình từ các phần tử cha xuống các thuộc tính con tương ứng. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình phân cấp (Cascading)`}),` — Nhân bản các cài đặt được đánh dấu bằng `,c.jsx(n.code,{children:`settingClone`}),` xuống cây thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Duyệt sâu`}),` — Quét và kế thừa các thuộc tính một cách đệ quy cho các thuộc tính tương tự ở các phần tử con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bỏ qua kiểu dữ liệu`}),` — Tự động bỏ qua các kiểu biến và thuộc tính trong quá trình nhân bản để tránh ghi đè giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu trạng thái của các thuộc tính đã xử lý vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`007-01-clone`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToClone(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-nhân-bản`,children:`Thao tác nhân bản`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua tất cả các thuộc tính và áp dụng nhân bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findItem(parent: PropertyItem, name: string): PropertyItem[]`}),` — Tìm kiếm đệ quy các bản ghi thuộc tính tương tự ở các cấp con của phần tử cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(original: PropertyItem, properties: PropertyItem[]): void`}),` — Thực hiện tiêm thuộc tính, trộn các thuộc tính từ phần tử gốc mà không ghi đè lên dữ liệu hiện có.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};