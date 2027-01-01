import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToLink - Bộ giải quyết liên kết tham chiếu giá trị`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestolink`,children:`Lớp PropertiesToLink`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToLink`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToLink`}),` giải quyết các tham chiếu nội bộ trong dấu ngoặc nhọn (như `,c.jsx(n.code,{children:`{design.component.property}`}),`) trong cây cấu hình thiết kế và thay thế chúng bằng giá trị thực tế. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết liên kết đệ quy`}),` — Giải quyết các tham chiếu lồng nhau nhiều cấp bằng cách duyệt qua cây token thiết kế một cách lặp đi lặp lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống tham chiếu chéo (vòng lặp)`}),` — Giới hạn độ sâu duyệt và đánh dấu các tham chiếu đã xử lý để tránh vòng lặp vô hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khớp cú pháp ngoặc nhọn`}),` — Xác thực các token tham chiếu liên kết khớp với mẫu `,c.jsx(n.code,{children:`^{...}$`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu cấu trúc thuộc tính đã được giải quyết vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`004-link`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToLink(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-giải-quyết-liên-kết`,children:`Thao tác giải quyết liên kết`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để chạy tối đa 32 lượt giải quyết tham chiếu cho đến khi không tìm thấy thay đổi nào nữa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(design?: string, component?: string, properties?, parent?: string[]): boolean`}),` — Quét đệ quy các thuộc tính, phát hiện liên kết, giải quyết các mục nguồn và xếp hàng để tiêm giá trị (splice).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isType(item: PropertyItem): boolean`}),` — Kiểm tra xem thuộc tính có khớp với các kiểu có thể liên kết hay không (ví dụ: `,c.jsx(n.code,{children:`link`}),`, `,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`property`}),`, `,c.jsx(n.code,{children:`selector`}),`, `,c.jsx(n.code,{children:`virtual`}),`, `,c.jsx(n.code,{children:`scss`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(value: PropertyItem['value']): value is string`}),` — Kiểm tra xem giá trị có phải là chuỗi tham chiếu hợp lệ khớp với mẫu ngoặc nhọn hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isIgnore(value: string): boolean`}),` — Kiểm tra xem tham chiếu có bị đánh dấu bỏ qua hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLink(value: string): boolean`}),` — Kiểm tra xem liên kết tham chiếu đã được giải quyết chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isData(value: PropertyItem['value']): value is PropertyList`}),` — Xác định xem tham chiếu có trỏ đến một nút đối tượng phức tạp hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(parent: string[], items: PropertyLinkItem[]): void`}),` — Ghép các giá trị đã giải quyết trở lại vào các nút cha tham chiếu của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addIgnore(value: string): void`}),` — Thêm một giá trị vào mảng bỏ qua.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLink(value: string): void`}),` — Đăng ký một liên kết là đã xử lý.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};