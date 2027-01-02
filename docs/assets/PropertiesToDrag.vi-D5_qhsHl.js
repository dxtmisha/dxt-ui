import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToDrag - Bộ chuyển đổi chuyển dời nhánh thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestodrag`,children:`Lớp PropertiesToDrag`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToDrag`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToDrag`}),` quản lý việc dịch chuyển và di dời các thuộc tính từ một nhánh của cây cấu hình thiết kế sang một nhánh khác dựa trên chỉ thị `,c.jsx(t.code,{children:`drag`}),`. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy tắc di dời`}),` — Di dời phần tử thuộc tính theo các đường dẫn được định nghĩa trong thuộc tính `,c.jsx(t.code,{children:`drag`}),` (sử dụng các phân đoạn đường dẫn tương đối như `,c.jsx(t.code,{children:`.`}),` hoặc `,c.jsx(t.code,{children:`..`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp đích đến`}),` — Tự động tạo thư mục đích và cấu trúc bằng cách sử dụng các định nghĩa của `,c.jsx(t.code,{children:`dragSetting`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Di chuyển giá trị nguyên tử`}),` — Trộn các giá trị vào phần tử đích trong khi xóa chúng khỏi vị trí nguồn một cách an toàn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu cây thuộc tính đã dịch chuyển vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`007-03-drag`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDrag(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-di-dời`,children:`Thao tác di dời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để bắt đầu đọc và dịch chuyển các nhánh thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDragSetting(property: PropertyItemsItem): Record<string, PropertyItem> | undefined`}),` — Đánh giá cấu hình `,c.jsx(t.code,{children:`dragSetting`}),` để tìm nạp các thuộc tính mẫu đại diện cho các vị trí đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(properties?: PropertyItemsItem): void`}),` — Duyệt đệ quy cây thuộc tính để xác định vị trí và xử lý các nút được nhắm mục tiêu bởi `,c.jsx(t.code,{children:`drag`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`drag(parents: PropertyItemsParent[], item: PropertyItem, setting: Record<string, PropertyItem>): PropertyItem | undefined`}),` — Thực hiện tìm kiếm đường dẫn (`,c.jsx(t.code,{children:`.`}),` cho gốc, `,c.jsx(t.code,{children:`..`}),` cho cha) để xác định nút đích chính xác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGo(item: PropertyItem, itemDrag: PropertyItem): boolean`}),` — Sao chép các thuộc tính và giá trị từ phần tử nguồn sang phần tử đích.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};