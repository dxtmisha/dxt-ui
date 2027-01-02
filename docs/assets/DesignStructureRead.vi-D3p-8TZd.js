import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignStructureRead - Bộ phân giải phụ thuộc thuộc tính`}),`
`,c.jsx(t.h1,{id:`lớp-designstructureread`,children:`Lớp DesignStructureRead`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`API nội bộ.`}),` `,c.jsx(t.code,{children:`DesignStructureRead`}),` được dùng bên trong `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignStructureRead`}),` là trình phân tích cú pháp chính để phân giải các phụ thuộc và trạng thái giữa các thuộc tính của thành phần. Nó chuyển đổi các token hệ thống thiết kế thô thành một danh sách các thuộc tính có cấu trúc, xác định mục nào sẽ được hiển thị dưới dạng props công khai và mục nào đại diện cho các trạng thái tương tác nội bộ hoặc các phụ thuộc lớp CSS được liên kết.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá trạng thái`}),` — Xác định các token thuộc tính được định nghĩa là trạng thái tương tác (ví dụ: `,c.jsx(t.code,{children:`:hover`}),`, `,c.jsx(t.code,{children:`:active`}),`) và xây dựng các chuỗi phụ thuộc của chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải lớp liên kết`}),` — Phát hiện và phân giải các tham chiếu đến các lớp thành phần bên ngoài để duy trì phân cấp BEM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biên soạn giá trị`}),` — Tập hợp tất cả các giá trị có thể có cho một thuộc tính, bao gồm cả các giá trị bắt nguồn từ các cấu trúc trạng thái lồng nhau, để tạo ra các union TypeScript chính xác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực Prop`}),` — Lọc và xác thực các token thuộc tính nào đủ điều kiện để xuất dưới dạng thuộc tính thành phần công khai dựa trên các quy tắc hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp giá trị độc lập`}),` — Tự động chèn các cờ boolean cho các thuộc tính thiếu các token giá trị rõ ràng nhưng yêu cầu theo dõi trạng thái.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Để khởi tạo trình đọc thuộc tính, hãy cung cấp tên thành phần cơ sở. Lớp sẽ tự động phân giải siêu dữ liệu của thành phần thông qua trừu tượng cha của nó và kích hoạt quy trình phân tích cú pháp nhiều giai đoạn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component: string`}),` — Mã định danh của thành phần cần phân tích (ví dụ: `,c.jsx(t.code,{children:`'input'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const reader = new DesignStructureRead('button')
const structureList = reader.get()
const states = reader.getStates()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureList`}),` — Trả về danh sách tuyến tính đã được phân giải hoàn chỉnh của các thuộc tính thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStates(): DesignStructureStateList`}),` — Trả về danh sách phân cấp các trạng thái và các phụ thuộc thuộc tính liên quan của chúng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-phân-tích-cú-pháp-the-parsing-pipeline`,children:`Quy trình phân tích cú pháp (The Parsing Pipeline)`}),`
`,c.jsxs(t.p,{children:[`Khi được xây dựng, `,c.jsx(t.code,{children:`DesignStructureRead`}),` thực hiện một chuỗi các chuyển đổi để xây dựng mô hình dữ liệu cuối cùng:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ánh xạ trạng thái (`,c.jsx(t.code,{children:`makeState`}),`)`]}),`: Duyệt đệ quy cây thuộc tính để tách biệt các token được đánh dấu là `,c.jsx(t.code,{children:`state`}),` hoặc `,c.jsx(t.code,{children:`linkClass`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Khởi tạo cấu trúc chính (`,c.jsx(t.code,{children:`makeMain`}),`)`]}),`: Tạo mục nhập cơ sở cho mỗi prop được xác định, chuẩn hóa tên và siêu dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Trích xuất giá trị cơ sở (`,c.jsx(t.code,{children:`makeValue`}),`)`]}),`: Phân giải các giá trị trực tiếp được gán cho mỗi thuộc tính.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Mở rộng giá trị (`,c.jsx(t.code,{children:`makeValueAll`}),`)`]}),`: Tập hợp các giá trị từ tất cả các trạng thái tương tác có thể để đảm bảo API thuộc tính bao quát mọi trường hợp logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Duy nhất hóa giá trị (`,c.jsx(t.code,{children:`makeValueUnique`}),`)`]}),`: Chuẩn hóa các danh sách giá trị, loại bỏ các mục trùng lặp và đảm bảo các fallback boolean tồn tại khi cần thiết.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xử-lý-các-lớp-liên-kết-linked-classes`,children:`Xử lý các lớp liên kết (Linked Classes)`}),`
`,c.jsxs(t.p,{children:[`Logic đặc biệt được áp dụng khi một thuộc tính tham chiếu đến một lớp thành phần khác (`,c.jsx(t.code,{children:`linkClass`}),`). Bộ phân giải sẽ:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác định tham chiếu`}),`: Tìm liên kết biến cụ thể trong siêu dữ liệu thiết kế toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi tên`}),`: Chuyển đổi tham chiếu thành tên lớp BEM tiêu chuẩn hóa (ví dụ: `,c.jsx(t.code,{children:`theme-button--primary`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải đệ quy`}),`: Kích hoạt một chu kỳ phân tích cú pháp phụ cho thành phần được liên kết để đảm bảo các thuộc tính và trạng thái của nó được tính đến trong cây phụ thuộc của thành phần chính.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};