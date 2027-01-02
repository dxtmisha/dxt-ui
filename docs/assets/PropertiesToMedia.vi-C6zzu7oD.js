import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToMedia - Bộ chuyển đổi truy vấn Media và Container`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestomedia`,children:`Lớp PropertiesToMedia`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToMedia`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToMedia`}),` xử lý các token thiết kế đại diện cho các truy vấn truyền thông (media queries) và truy vấn vùng chứa (container queries), chuyển đổi các bí danh (aliases) và các nhóm thô thành các ràng buộc CSS `,c.jsx(t.code,{children:`@media`}),` hoặc `,c.jsx(t.code,{children:`@container`}),` tiêu chuẩn. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mở rộng bí danh Media`}),` — Tra cứu các từ viết tắt khung nhìn tùy chỉnh (ví dụ: `,c.jsx(t.code,{children:`md`}),`, `,c.jsx(t.code,{children:`lg`}),`) bằng cách sử dụng cấu hình thiết kế và mở rộng chúng thành các định nghĩa pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp kiểu truy vấn`}),` — Xác định các phạm vi chiều rộng tối thiểu (min-width) và chiều rộng tối đa (max-width) dựa trên các thuộc tính có tên `,c.jsx(t.code,{children:`media`}),`, `,c.jsx(t.code,{children:`mediaMax`}),`, `,c.jsx(t.code,{children:`container`}),`, hoặc `,c.jsx(t.code,{children:`containerMax`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mở rộng nhóm Media`}),` — Tạo các nhóm công cụ sửa đổi trạng thái cho mỗi điểm dừng (breakpoint) của media/container đang hoạt động được định nghĩa trong hệ thống thiết kế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu đầu ra truy vấn media vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`040-media`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMedia(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-chuyển-đổi`,children:`Thao tác chuyển đổi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm và mở rộng các nút nhóm truy vấn media và chuyển đổi các tham số truy vấn riêng lẻ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(design: string, name: string, item: PropertyItem): string`}),` — Chuyển đổi các tham số cấu hình media thành các tiêu chí truy vấn CSS tiêu chuẩn (ví dụ: `,c.jsx(t.code,{children:`(min-width: 768px)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypeByGroup(item: PropertyItem): PropertyType`}),` — Giải quyết kiểu thuộc tính cơ sở từ một phần tử container hoặc nhóm media.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValueForMedia(design: string, values: string[]): string[]`}),` — Thay thế các bí danh thích ứng bằng các số đo pixel được cấu hình của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValueGroup(design: string, name: string, item: PropertyItem, type: PropertyType): Record<string, PropertyItem> | undefined`}),` — Tạo các bộ sửa đổi trạng thái riêng biệt cho mỗi breakpoint trong cấu trúc nhóm media.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};