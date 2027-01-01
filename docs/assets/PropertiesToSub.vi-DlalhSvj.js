import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToSub - Bộ giải quyết giá trị nội suy lồng nhau`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestosub`,children:`Lớp PropertiesToSub`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToSub`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToSub`}),` giải quyết đệ quy các biểu thức nội suy lồng nhau trong dấu ngoặc nhọn (chẳng hạn như `,c.jsx(n.code,{children:`calc({ref.width} * 2)`}),`) bên trong các giá trị token. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết giá trị lồng nhau`}),` — Giải quyết đệ quy các ngoặc nhọn con chứa các tham chiếu biến trong các giá trị chuỗi lớn hơn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ vòng lặp`}),` — Giới hạn thao tác tra cứu ở mức 24 lần lặp để ngăn chặn tra cứu vô hạn trên các định nghĩa vòng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bỏ ngoặc nhọn`}),` — Tự động loại bỏ các ngoặc nhọn bên ngoài khi token có thuộc tính `,c.jsx(n.code,{children:`fullValue`}),` là true.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các giá trị con đã giải quyết vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`006-sub`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSub(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-giải-quyết`,children:`Thao tác giải quyết`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm và giải quyết tất cả các thuộc tính có giá trị con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(value: PropertyItem['value']): boolean`}),` — Trả về true nếu giá trị token chứa một mẫu ngoặc nhọn con lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(design: string, component: string, value: string): string`}),` — Giải quyết lặp đi lặp lại các chỉ báo nội suy ngoặc nhọn bằng cách sử dụng thanh đăng ký phần tử thuộc tính toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read({ design, component, item }: PropertyItemsItem): void`}),` — Giải quyết các giá trị con cho một phần tử thuộc tính và loại bỏ các ngoặc nhọn nếu `,c.jsx(n.code,{children:`fullValue`}),` được cắm cờ.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};