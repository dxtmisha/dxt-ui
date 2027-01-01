import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToMedia - Bộ chuyển đổi truy vấn Media và Container`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestomedia`,children:`Lớp PropertiesToMedia`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToMedia`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToMedia`}),` xử lý các token thiết kế đại diện cho các truy vấn truyền thông (media queries) và truy vấn vùng chứa (container queries), chuyển đổi các bí danh (aliases) và các nhóm thô thành các ràng buộc CSS `,c.jsx(n.code,{children:`@media`}),` hoặc `,c.jsx(n.code,{children:`@container`}),` tiêu chuẩn. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mở rộng bí danh Media`}),` — Tra cứu các từ viết tắt khung nhìn tùy chỉnh (ví dụ: `,c.jsx(n.code,{children:`md`}),`, `,c.jsx(n.code,{children:`lg`}),`) bằng cách sử dụng cấu hình thiết kế và mở rộng chúng thành các định nghĩa pixel.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp kiểu truy vấn`}),` — Xác định các phạm vi chiều rộng tối thiểu (min-width) và chiều rộng tối đa (max-width) dựa trên các thuộc tính có tên `,c.jsx(n.code,{children:`media`}),`, `,c.jsx(n.code,{children:`mediaMax`}),`, `,c.jsx(n.code,{children:`container`}),`, hoặc `,c.jsx(n.code,{children:`containerMax`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mở rộng nhóm Media`}),` — Tạo các nhóm công cụ sửa đổi trạng thái cho mỗi điểm dừng (breakpoint) của media/container đang hoạt động được định nghĩa trong hệ thống thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu đầu ra truy vấn media vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`040-media`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMedia(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-chuyển-đổi`,children:`Thao tác chuyển đổi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để tìm và mở rộng các nút nhóm truy vấn media và chuyển đổi các tham số truy vấn riêng lẻ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(design: string, name: string, item: PropertyItem): string`}),` — Chuyển đổi các tham số cấu hình media thành các tiêu chí truy vấn CSS tiêu chuẩn (ví dụ: `,c.jsx(n.code,{children:`(min-width: 768px)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypeByGroup(item: PropertyItem): PropertyType`}),` — Giải quyết kiểu thuộc tính cơ sở từ một phần tử container hoặc nhóm media.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValueForMedia(design: string, values: string[]): string[]`}),` — Thay thế các bí danh thích ứng bằng các số đo pixel được cấu hình của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValueGroup(design: string, name: string, item: PropertyItem, type: PropertyType): Record<string, PropertyItem> | undefined`}),` — Tạo các bộ sửa đổi trạng thái riêng biệt cho mỗi breakpoint trong cấu trúc nhóm media.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};