import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/DesignTypes - Trình tạo kiểu AI`}),`
`,c.jsx(t.h1,{id:`lớp-designtypes`,children:`Lớp DesignTypes`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`DesignTypes`}),` là một tiện ích chuyên dụng được thiết kế để thu hẹp khoảng cách giữa các định nghĩa kiểu (type definitions) phức tạp trong mã nguồn và các trợ lý lập trình AI. Nó tự động hóa việc trích xuất, làm sạch và nén các tệp khai báo TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`), sử dụng AI để tạo ra phiên bản cực kỳ tối giản của hệ thống kiểu trong dự án, cung cấp ngữ cảnh tối đa với mức tiêu thụ token tối thiểu.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khám phá tự động`}),` — Quét đệ quy các thư mục phân phối để tìm các tệp khai báo kiểu có liên quan.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc thông minh`}),` — Tự động loại trừ các props constructor nội bộ và các kiểu logic không thiết yếu trong khi vẫn giữ lại các API công khai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nén dựa trên AI`}),` — Sử dụng các gợi ý LLM để loại bỏ siêu dữ liệu không cần thiết (imports, chú thích tiếng Nga, dòng trống) и hợp nhất các định nghĩa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầu ra thống nhất`}),` — Kết hợp nhiều tệp khai báo rời rạc thành một thư viện kiểu gắn kết duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tối ưu hóa ngữ cảnh`}),` — Ưu tiên các interfaces, enums và type aliases quan trọng nhất đối với sự hiểu biết của AI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Khởi tạo trình tạo bằng cách chỉ định thư mục nguồn nơi đặt các tệp khai báo đã biên dịch.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — Đường dẫn đến thư mục đầu vào (mặc định là `,c.jsx(t.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypes } from '@dxtmisha/scripts'

const generator = new DesignTypes('packages/core/dist')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<this>`}),` — thực thi toàn bộ quy trình tạo kiểu: biên dịch khai báo, lưu đệm MD5, xử lý AI, tạo mô tả, MCP và lưu đầu ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeSave(): Promise<this>`}),` — tạo và lưu định nghĩa kiểu và siêu dữ liệu từ bộ nhớ đệm mà không cần chạy lại AI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(t.h3,{id:`quy-trình-tạo-kiểu-type-generation-pipeline`,children:`Quy trình tạo kiểu (Type Generation Pipeline)`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`make()`}),` được thực thi, lớp sẽ điều phối một quy trình làm việc gồm nhiều giai đoạn:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lọc tệp (`,c.jsx(t.code,{children:`getListByFilter`}),`)`]}),`: Động cơ quét thư mục để tìm các tệp `,c.jsx(t.code,{children:`.d.ts`}),`, lọc ra các chi tiết triển khai nội bộ như `,c.jsx(t.code,{children:`props.d.ts`}),` hoặc `,c.jsx(t.code,{children:`types.d.ts`}),` bên trong các thư mục constructor.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xác thực nội dung (`,c.jsx(t.code,{children:`isContent`}),`)`]}),`: Nó xác minh rằng mỗi tệp thực sự chứa các định nghĩa kiểu có ý nghĩa (interfaces, types hoặc enums) trước khi xử lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hợp nhất (`,c.jsx(t.code,{children:`toOneFile`}),`)`]}),`: Tất cả nội dung tệp được xác định sẽ được hợp nhất thành một chuỗi lớn duy nhất, được gắn thẻ với đường dẫn tệp gốc để cung cấp ngữ cảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chuyển đổi AI (`,c.jsx(t.code,{children:`toAiEdit`}),`)`]}),`: Nội dung đã hợp nhất được gửi đến trợ lý AI với các hướng dẫn cụ thể để loại bỏ mã mẫu (boilerplate), xóa các chú thích không phải tiếng Anh và tối thiểu hóa cú pháp.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Lưu trữ (`,c.jsx(t.code,{children:`save`}),`)`]}),`: Thư viện kiểu mật độ cao cuối cùng được lưu vào đường dẫn đầu ra đã định cấu hình (thường được chỉ định trong `,c.jsx(t.code,{children:`UI_FILE_AI_TYPES`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tích hợp .gitignore (`,c.jsx(t.code,{children:`initGitIgnore`}),`)`]}),`: Tự động thêm các tệp đã tạo (`,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-description.md`}),`, `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`) vào `,c.jsx(t.code,{children:`.gitignore`}),` của package dưới phần `,c.jsx(t.code,{children:`# AI Resources`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trường-hợp-sử-dụng-tiêm-ngữ-cảnh-ai`,children:`Trường hợp sử dụng: Tiêm ngữ cảnh AI`}),`
`,c.jsx(t.p,{children:`Mục tiêu chính của lớp này là tạo ra một "kiến thức nhân tạo" có thể được tiêm vào hệ thống prompt của các LLM đang làm việc trong dự án. Bằng cách cung cấp một cái nhìn tổng quan sạch sẽ, cô đọng về tất cả các kiểu và interface có sẵn, AI có thể viết mã an toàn về kiểu (type-safe) và hiểu kiến trúc thành phần với độ chính xác cao hơn đáng kể và chi phí thấp hơn.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};