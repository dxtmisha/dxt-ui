import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToDuplicate - Bộ phát hiện Token trùng lặp`}),`
`,c.jsx(t.h1,{id:`lớp-propertiestoduplicate`,children:`Lớp PropertiesToDuplicate`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesToDuplicate`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesToDuplicate`}),` quét cây cấu hình thiết kế để xác định vị trí các cấu trúc hoặc nhóm giá trị giống hệt nhau, đánh dấu các nút trùng lặp để khuyến khích tái sử dụng. Lớp này kế thừa từ `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quét các nút giống nhau`}),` — So sánh giá trị chuỗi đã tuần tự hóa của các cấu hình token chứa từ 5 khóa trở lên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gom nhóm trùng lặp`}),` — Gom nhóm các đối tượng giống nhau và tạo ra một tên camelCase chung đại diện cho mối liên kết logic của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đánh dấu siêu dữ liệu`}),` — Ghi một tham chiếu `,c.jsx(t.code,{children:`duplicate`}),` vào các phần tử, cho phép các bộ xử lý khác đề xuất tối ưu hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lưu bộ đệm`}),` — Lưu báo cáo trùng lặp vào tập tin bộ nhớ đệm `,c.jsx(t.code,{children:`910-duplicate`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDuplicate(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thao-tác-phát-hiện`,children:`Thao tác phát hiện`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để chạy kiểm tra trùng lặp và áp dụng các cờ đánh dấu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(properties: PropertiesDuplicateItem['properties']): string`}),` — Định dạng tên nhóm dạng camelCase bằng cách sử dụng các phần đường dẫn duy nhất của các phần tử trùng lặp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findDuplicate(list: PropertiesDuplicateList, valueDuplicate: string): PropertiesDuplicateList`}),` — Duyệt qua danh sách các cấu hình ứng cử viên để tìm các kết quả khớp với chuỗi trùng lặp mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initList(): PropertiesDuplicateList`}),` — Quét toàn bộ cây token để xây dựng bản đồ phẳng các cấu hình phức tạp (có >= 5 khóa) để so sánh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDuplicate(list: PropertiesDuplicateList): PropertiesDuplicate`}),` — Gom nhóm các mục trùng khớp thành các nhóm đã được loại bỏ trùng lặp.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};