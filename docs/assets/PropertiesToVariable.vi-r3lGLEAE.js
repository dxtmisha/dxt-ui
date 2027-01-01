import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToVariable - Bộ giải quyết kiểu thuộc tính`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestovariable`,children:`Lớp PropertiesToVariable`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToVariable`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToVariable`}),` phân tích các thuộc tính trong cây token thiết kế để tự động giải quyết và gán các phân loại `,c.jsx(n.code,{children:`PropertyType`}),` phù hợp dựa trên phân cấp, tên và giá trị. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Suy luận kiểu dữ liệu động`}),` — Gán các cờ kiểu thuộc tính chính xác (ví dụ: `,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`property`}),`, `,c.jsx(n.code,{children:`selector`}),`, `,c.jsx(n.code,{children:`subclass`}),`, `,c.jsx(n.code,{children:`none`}),`) cho các token bằng cách so khớp với danh sách tương thích CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân loại theo cấp bậc`}),` — Duyệt các nút cha để kế thừa các phân loại và giải quyết các vỏ bọc cấp cao nhất của thành phần và thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện bộ chọn và phần tử giả`}),` — So sánh tên token với danh sách các bộ chọn và phần tử giả CSS tiêu chuẩn (như `,c.jsx(n.code,{children:`:hover`}),`, `,c.jsx(n.code,{children:`::before`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu các kiểu biến đã giải quyết vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`008-variable`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVariable(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-giải-quyết-kiểu`,children:`Thao tác giải quyết kiểu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để duyệt qua tất cả các thuộc tính và gán các phân loại kiểu dữ liệu của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCategory(item: PropertyItem): PropertyType | undefined`}),` — Suy luận kiểu dựa trên các danh mục như `,c.jsx(n.code,{children:`root`}),` hoặc `,c.jsx(n.code,{children:`theme`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByMain(design: string, component: string | undefined, name: string): PropertyType | undefined`}),` — Kiểm tra xem token có đại diện cho vỏ bọc không gian tên thiết kế hoặc thành phần chính hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByProperty(name: string): PropertyType | undefined`}),` — So khớp tên token với danh sách thuộc tính CSS tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySelector(name: string): PropertyType | undefined`}),` — So khớp tên token với các lớp giả CSS tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBySubclass(item: PropertyItem): PropertyType | undefined`}),` — Xác định cấu trúc lớp con dựa trên cấu hình trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByVarParent(parent?: PropertyItem): PropertyType | undefined`}),` — Kế thừa phân loại `,c.jsx(n.code,{children:`var`}),` nếu phần tử cha có kiểu biến.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByNone(item: PropertyItem): PropertyType | undefined`}),` — Trả về kiểu `,c.jsx(n.code,{children:`none`}),` nếu token có cấu hình kiểu ẩn rõ ràng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByVirtual(name: string): PropertyType | undefined`}),` — So khớp tên token với các phần tử giả CSS tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findType(name: string, item: PropertyItem): PropertyType`}),` — Bộ điều phối trung tâm chạy tất cả các trình so khớp con để xác định giá trị dự phòng kiểu thuộc tính chính xác.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};