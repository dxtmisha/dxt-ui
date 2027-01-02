import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToVariable - Bộ giải quyết kiểu thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestovariable`,children:`Lớp PropertiesToVariable`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToVariable`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToVariable`}),` phân tích các thuộc tính trong cây token thiết kế để tự động giải quyết và gán các phân loại `,c.jsx(t.code,{children:`PropertyType`}),` phù hợp dựa trên phân cấp, tên và giá trị. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Suy luận kiểu dữ liệu động`}),` — Gán các cờ kiểu thuộc tính chính xác (ví dụ: `,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`property`}),`, `,c.jsx(t.code,{children:`selector`}),`, `,c.jsx(t.code,{children:`subclass`}),`, `,c.jsx(t.code,{children:`none`}),`) cho các token bằng cách so khớp với danh sách tương thích CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân loại theo cấp bậc`}),` — Duyệt các nút cha để kế thừa các phân loại và giải quyết các vỏ bọc cấp cao nhất của thành phần và thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện bộ chọn và phần tử giả`}),` — So sánh tên token với danh sách các bộ chọn và phần tử giả CSS tiêu chuẩn (như `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`::before`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu các kiểu biến đã giải quyết vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`008-variable`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVariable(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-giải-quyết-kiểu`,children:`Thao tác giải quyết kiểu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua tất cả các thuộc tính và gán các phân loại kiểu dữ liệu của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCategory(item: PropertyItem): PropertyType | undefined`}),` — Suy luận kiểu dựa trên các danh mục như `,c.jsx(t.code,{children:`root`}),` hoặc `,c.jsx(t.code,{children:`theme`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByMain(design: string, component: string | undefined, name: string): PropertyType | undefined`}),` — Kiểm tra xem token có đại diện cho vỏ bọc không gian tên thiết kế hoặc thành phần chính hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByProperty(name: string): PropertyType | undefined`}),` — So khớp tên token với danh sách thuộc tính CSS tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySelector(name: string): PropertyType | undefined`}),` — So khớp tên token với các lớp giả CSS tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBySubclass(item: PropertyItem): PropertyType | undefined`}),` — Xác định cấu trúc lớp con dựa trên cấu hình trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByVarParent(parent?: PropertyItem): PropertyType | undefined`}),` — Kế thừa phân loại `,c.jsx(t.code,{children:`var`}),` nếu phần tử cha có kiểu biến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByNone(item: PropertyItem): PropertyType | undefined`}),` — Trả về kiểu `,c.jsx(t.code,{children:`none`}),` nếu token có cấu hình kiểu ẩn rõ ràng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByVirtual(name: string): PropertyType | undefined`}),` — So khớp tên token với các phần tử giả CSS tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findType(name: string, item: PropertyItem): PropertyType`}),` — Bộ điều phối trung tâm chạy tất cả các trình so khớp con để xác định giá trị dự phòng kiểu thuộc tính chính xác.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};