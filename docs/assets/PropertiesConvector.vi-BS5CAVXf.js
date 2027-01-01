import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesConvector - Bộ chuyển đổi Token ngữ nghĩa`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesconvector`,children:`Lớp PropertiesConvector`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PropertiesConvector`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesConvector`}),` là một tiện ích tĩnh chuyên biệt được thiết kế để xử lý các phép biến đổi ngữ nghĩa phức tạp của các token thiết kế. Nó đóng vai trò như một bộ điều phối cho động cơ xử lý token, xác định các loại thuộc tính cụ thể (như màu sắc, bóng đổ hoặc kiểu chữ) và áp dụng logic chuyển đổi chuyên biệt để đảm bảo dữ liệu thô được chuẩn hóa thành các cấu trúc hệ thống thiết kế có thể sử dụng được.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều phối ngữ nghĩa`}),` — Tự động định tuyến các token đến các bộ chuyển đổi chuyên biệt dựa trên siêu dữ liệu `,c.jsx(n.code,{children:`type`}),` của chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Duyệt đệ quy`}),` — Duyệt sâu qua các đối tượng thuộc tính lồng nhau để đảm bảo tất cả các token con đều được xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ chuyển đổi chuyên biệt`}),` — Tích hợp logic dành riêng cho `,c.jsx(n.code,{children:`color`}),`, `,c.jsx(n.code,{children:`boxShadow`}),`, `,c.jsx(n.code,{children:`fontFamilies`}),` và `,c.jsx(n.code,{children:`typography`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biến đổi tại chỗ (In-Place)`}),` — Sửa đổi trực tiếp các đối tượng thuộc tính để duy trì tính toàn vẹn của cấu trúc trong quá trình xây dựng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Là một lớp tiện ích tĩnh, `,c.jsx(n.code,{children:`PropertiesConvector`}),` không yêu cầu khởi tạo instance. Chức năng chính của nó được truy cập trực tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Biến đổi một tập hợp các thuộc tính thô
PropertiesConvector.to(rawProperties)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`biến-đổi`,children:`Biến đổi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(properties): void`}),` — Xử lý đệ quy danh sách thuộc tính, áp dụng các phép biến đổi cụ thể theo loại cho từng mục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`luồng-điều-phối-chuyển-đổi-the-conversion-dispatch-flow`,children:`Luồng điều phối chuyển đổi (The Conversion Dispatch Flow)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesConvector`}),` quản lý vòng đời biến đổi thông qua chiến lược khớp đệ quy:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện loại`}),`: Đối với mỗi mục trong cụm thuộc tính được cung cấp, nó kiểm tra xem một bộ chuyển đổi tương ứng có tồn tại trong sổ đăng ký nội bộ hay không (ví dụ: khớp `,c.jsx(n.code,{children:`color`}),` với `,c.jsx(n.code,{children:`convectorColor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi chuyên biệt`}),`: Nếu tìm thấy kết quả khớp, logic bộ chuyển đổi cụ thể sẽ được thực thi trên mục đó, biến đổi các giá trị thô của nó thành các định dạng cuối cùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân nhánh đệ quy`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nếu mục có `,c.jsx(n.code,{children:`value`}),` là một đối tượng, nó sẽ gọi đệ quy `,c.jsx(n.code,{children:`to()`}),` trên đối tượng đó.`]}),`
`,c.jsx(n.li,{children:`Nếu bản thân mục đó là một đối tượng không có loại được công nhận, nó sẽ tiếp tục duyệt để tìm các token lồng nhau.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính toàn vẹn dữ liệu`}),`: Quy trình đảm bảo rằng các cấu trúc phức tạp (như bản đồ kiểu chữ hoặc các lớp bóng đổ đa tầng) được phân giải hoàn toàn trước giai đoạn tiếp theo của quy trình.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};