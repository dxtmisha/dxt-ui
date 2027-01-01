import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToPalette - Bộ biên dịch bảng màu và chủ đề`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestopalette`,children:`Lớp PropertiesToPalette`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToPalette`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToPalette`}),` xử lý các token thiết kế được gán cho danh mục `,c.jsx(n.code,{children:`palette`}),` và biên dịch chúng thành các biến màu và lớp cụ thể được ánh xạ theo chủ đề. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biên dịch chủ đề`}),` — Ánh xạ màu sắc của bảng màu sang các biến thể chủ đề (chẳng hạn như chủ đề mặc định `,c.jsx(n.code,{children:`basic`}),`) và bố cục thiết kế tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thuộc tính CSS động`}),` — Chuyển đổi các sắc thái thô thành các biến CSS (kiểu `,c.jsx(n.code,{children:`PropertyType.var`}),` và danh mục `,c.jsx(n.code,{children:`PropertyCategory.color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp chủ đề mặc định`}),` — Tạo ra các giá trị ánh xạ biến chủ đề mặc định (`,c.jsx(n.code,{children:`sys-palette`}),`) bằng cách sử dụng cấu hình dự phòng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu báo cáo biên dịch vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`002-palette`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToPalette(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vòng-đời--thao-tác-biên-dịch`,children:`Vòng đời & Thao tác biên dịch`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để chạy các quy tắc biên dịch cho màu tiêu chuẩn và chủ đề tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(category: PropertyCategory.colors | PropertyCategory.class, parent: PropertyList): PropertyList`}),` — Lấy hoặc xây dựng một vùng chứa mới dưới khóa `,c.jsx(n.code,{children:`palette`}),` một cách an toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClass(items: PropertyList, name: string): PropertyList`}),` — Truy xuất hoặc khởi tạo một đối tượng lớp trong danh sách thuộc tính cho một màu nhất định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(theme: string, name: string): string`}),` — Kết hợp tên chủ đề và tên sắc thái màu (ví dụ: `,c.jsx(n.code,{children:`basic-primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(link: string, name: string): string`}),` — Xây dựng chuỗi biểu diễn biến trong ngoặc nhọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValueDefault(item: PropertyItem, theme: string): string`}),` — Giải quyết tên sắc thái màu mặc định được cấu hình cho bảng màu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(root?: PropertyList, theme?: string, designParent?: string): void`}),` — Duyệt qua các thuộc tính bảng màu, thêm các sắc thái chủ đề và chỉ báo mặc định vào các lớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addItem(parent: PropertyList, link: string, theme: string, palette: PropertyList): void`}),` — Điền các token màu và liên kết vào danh sách thuộc tính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addDefault(parent: PropertyList, theme: string, palette: PropertyItem): void`}),` — Cấu hình chỉ báo dự phòng bảng màu chính `,c.jsx(n.code,{children:`sys-palette`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};