import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PropertiesConvector - Bộ chuyển đổi Token ngữ nghĩa`}),`
`,c.jsx(t.h1,{id:`lớp-propertiesconvector`,children:`Lớp PropertiesConvector`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`PropertiesConvector`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PropertiesConvector`}),` là một tiện ích tĩnh chuyên biệt được thiết kế để xử lý các phép biến đổi ngữ nghĩa phức tạp của các token thiết kế. Nó đóng vai trò như một bộ điều phối cho động cơ xử lý token, xác định các loại thuộc tính cụ thể (như màu sắc, bóng đổ hoặc kiểu chữ) và áp dụng logic chuyển đổi chuyên biệt để đảm bảo dữ liệu thô được chuẩn hóa thành các cấu trúc hệ thống thiết kế có thể sử dụng được.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối ngữ nghĩa`}),` — Tự động định tuyến các token đến các bộ chuyển đổi chuyên biệt dựa trên siêu dữ liệu `,c.jsx(t.code,{children:`type`}),` của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Duyệt đệ quy`}),` — Duyệt sâu qua các đối tượng thuộc tính lồng nhau để đảm bảo tất cả các token con đều được xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ chuyển đổi chuyên biệt`}),` — Tích hợp logic dành riêng cho `,c.jsx(t.code,{children:`color`}),`, `,c.jsx(t.code,{children:`boxShadow`}),`, `,c.jsx(t.code,{children:`fontFamilies`}),` và `,c.jsx(t.code,{children:`typography`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biến đổi tại chỗ (In-Place)`}),` — Sửa đổi trực tiếp các đối tượng thuộc tính để duy trì tính toàn vẹn của cấu trúc trong quá trình xây dựng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Là một lớp tiện ích tĩnh, `,c.jsx(t.code,{children:`PropertiesConvector`}),` không yêu cầu khởi tạo instance. Chức năng chính của nó được truy cập trực tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Biến đổi một tập hợp các thuộc tính thô
PropertiesConvector.to(rawProperties)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`biến-đổi`,children:`Biến đổi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(properties): void`}),` — Xử lý đệ quy danh sách thuộc tính, áp dụng các phép biến đổi cụ thể theo loại cho từng mục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`luồng-điều-phối-chuyển-đổi-the-conversion-dispatch-flow`,children:`Luồng điều phối chuyển đổi (The Conversion Dispatch Flow)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesConvector`}),` quản lý vòng đời biến đổi thông qua chiến lược khớp đệ quy:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện loại`}),`: Đối với mỗi mục trong cụm thuộc tính được cung cấp, nó kiểm tra xem một bộ chuyển đổi tương ứng có tồn tại trong sổ đăng ký nội bộ hay không (ví dụ: khớp `,c.jsx(t.code,{children:`color`}),` với `,c.jsx(t.code,{children:`convectorColor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi chuyên biệt`}),`: Nếu tìm thấy kết quả khớp, logic bộ chuyển đổi cụ thể sẽ được thực thi trên mục đó, biến đổi các giá trị thô của nó thành các định dạng cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân nhánh đệ quy`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Nếu mục có `,c.jsx(t.code,{children:`value`}),` là một đối tượng, nó sẽ gọi đệ quy `,c.jsx(t.code,{children:`to()`}),` trên đối tượng đó.`]}),`
`,c.jsx(t.li,{children:`Nếu bản thân mục đó là một đối tượng không có loại được công nhận, nó sẽ tiếp tục duyệt để tìm các token lồng nhau.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính toàn vẹn dữ liệu`}),`: Quy trình đảm bảo rằng các cấu trúc phức tạp (như bản đồ kiểu chữ hoặc các lớp bóng đổ đa tầng) được phân giải hoàn toàn trước giai đoạn tiếp theo của quy trình.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};