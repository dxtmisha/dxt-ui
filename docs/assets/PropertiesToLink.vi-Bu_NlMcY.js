import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToLink - Bộ giải quyết liên kết tham chiếu giá trị`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestolink`,children:`Lớp PropertiesToLink`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToLink`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToLink`}),` giải quyết các tham chiếu nội bộ trong dấu ngoặc nhọn (như `,c.jsx(t.code,{children:`{design.component.property}`}),`) trong cây cấu hình thiết kế và thay thế chúng bằng giá trị thực tế. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết liên kết đệ quy`}),` — Giải quyết các tham chiếu lồng nhau nhiều cấp bằng cách duyệt qua cây token thiết kế một cách lặp đi lặp lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chống tham chiếu chéo (vòng lặp)`}),` — Giới hạn độ sâu duyệt và đánh dấu các tham chiếu đã xử lý để tránh vòng lặp vô hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khớp cú pháp ngoặc nhọn`}),` — Xác thực các token tham chiếu liên kết khớp với mẫu `,c.jsx(t.code,{children:`^{...}$`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu cấu trúc thuộc tính đã được giải quyết vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`004-link`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToLink(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-giải-quyết-liên-kết`,children:`Thao tác giải quyết liên kết`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để chạy tối đa 32 lượt giải quyết tham chiếu cho đến khi không tìm thấy thay đổi nào nữa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(design?: string, component?: string, properties?, parent?: string[]): boolean`}),` — Quét đệ quy các thuộc tính, phát hiện liên kết, giải quyết các mục nguồn và xếp hàng để tiêm giá trị (splice).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isType(item: PropertyItem): boolean`}),` — Kiểm tra xem thuộc tính có khớp với các kiểu có thể liên kết hay không (ví dụ: `,c.jsx(t.code,{children:`link`}),`, `,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`property`}),`, `,c.jsx(t.code,{children:`selector`}),`, `,c.jsx(t.code,{children:`virtual`}),`, `,c.jsx(t.code,{children:`scss`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(value: PropertyItem['value']): value is string`}),` — Kiểm tra xem giá trị có phải là chuỗi tham chiếu hợp lệ khớp với mẫu ngoặc nhọn hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isIgnore(value: string): boolean`}),` — Kiểm tra xem tham chiếu có bị đánh dấu bỏ qua hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLink(value: string): boolean`}),` — Kiểm tra xem liên kết tham chiếu đã được giải quyết chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isData(value: PropertyItem['value']): value is PropertyList`}),` — Xác định xem tham chiếu có trỏ đến một nút đối tượng phức tạp hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(parent: string[], items: PropertyLinkItem[]): void`}),` — Ghép các giá trị đã giải quyết trở lại vào các nút cha tham chiếu của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addIgnore(value: string): void`}),` — Thêm một giá trị vào mảng bỏ qua.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLink(value: string): void`}),` — Đăng ký một liên kết là đã xử lý.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};