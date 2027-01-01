import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesToDuplicate - Bộ phát hiện Token trùng lặp`}),`
`,c.jsx(n.h1,{id:`lớp-propertiestoduplicate`,children:`Lớp PropertiesToDuplicate`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesToDuplicate`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesToDuplicate`}),` quét cây cấu hình thiết kế để xác định vị trí các cấu trúc hoặc nhóm giá trị giống hệt nhau, đánh dấu các nút trùng lặp để khuyến khích tái sử dụng. Lớp này kế thừa từ `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quét các nút giống nhau`}),` — So sánh giá trị chuỗi đã tuần tự hóa của các cấu hình token chứa từ 5 khóa trở lên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gom nhóm trùng lặp`}),` — Gom nhóm các đối tượng giống nhau và tạo ra một tên camelCase chung đại diện cho mối liên kết logic của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đánh dấu siêu dữ liệu`}),` — Ghi một tham chiếu `,c.jsx(n.code,{children:`duplicate`}),` vào các phần tử, cho phép các bộ xử lý khác đề xuất tối ưu hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lưu bộ đệm`}),` — Lưu báo cáo trùng lặp vào tập tin bộ nhớ đệm `,c.jsx(n.code,{children:`910-duplicate`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDuplicate(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thao-tác-phát-hiện`,children:`Thao tác phát hiện`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Ghi đè phương thức vòng đời trừu tượng để chạy kiểm tra trùng lặp và áp dụng các cờ đánh dấu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(properties: PropertiesDuplicateItem['properties']): string`}),` — Định dạng tên nhóm dạng camelCase bằng cách sử dụng các phần đường dẫn duy nhất của các phần tử trùng lặp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findDuplicate(list: PropertiesDuplicateList, valueDuplicate: string): PropertiesDuplicateList`}),` — Duyệt qua danh sách các cấu hình ứng cử viên để tìm các kết quả khớp với chuỗi trùng lặp mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initList(): PropertiesDuplicateList`}),` — Quét toàn bộ cây token để xây dựng bản đồ phẳng các cấu hình phức tạp (có >= 5 khóa) để so sánh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDuplicate(list: PropertiesDuplicateList): PropertiesDuplicate`}),` — Gom nhóm các mục trùng khớp thành các nhóm đã được loại bỏ trùng lặp.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};