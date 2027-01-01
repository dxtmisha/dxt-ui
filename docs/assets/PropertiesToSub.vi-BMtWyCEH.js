import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSub - Bộ giải quyết giá trị nội suy lồng nhau`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestosub`,children:`Lớp PropertiesToSub`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToSub`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToSub`}),` giải quyết đệ quy các biểu thức nội suy lồng nhau trong dấu ngoặc nhọn (chẳng hạn như `,c.jsx(t.code,{children:`calc({ref.width} * 2)`}),`) bên trong các giá trị token. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết giá trị lồng nhau`}),` — Giải quyết đệ quy các ngoặc nhọn con chứa các tham chiếu biến trong các giá trị chuỗi lớn hơn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ vòng lặp`}),` — Giới hạn thao tác tra cứu ở mức 24 lần lặp để ngăn chặn tra cứu vô hạn trên các định nghĩa vòng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bỏ ngoặc nhọn`}),` — Tự động loại bỏ các ngoặc nhọn bên ngoài khi token có thuộc tính `,c.jsx(t.code,{children:`fullValue`}),` là true.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu các giá trị con đã giải quyết vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`006-sub`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSub(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-giải-quyết`,children:`Thao tác giải quyết`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm và giải quyết tất cả các thuộc tính có giá trị con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(value: PropertyItem['value']): boolean`}),` — Trả về true nếu giá trị token chứa một mẫu ngoặc nhọn con lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(design: string, component: string, value: string): string`}),` — Giải quyết lặp đi lặp lại các chỉ báo nội suy ngoặc nhọn bằng cách sử dụng thanh đăng ký phần tử thuộc tính toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read({ design, component, item }: PropertyItemsItem): void`}),` — Giải quyết các giá trị con cho một phần tử thuộc tính và loại bỏ các ngoặc nhọn nếu `,c.jsx(t.code,{children:`fullValue`}),` được cắm cờ.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};