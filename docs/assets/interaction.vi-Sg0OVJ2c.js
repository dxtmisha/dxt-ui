import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/9. Tương tác với AI`}),`
`,c.jsx(n.h1,{id:`tương-tác-với-ai-và-thứ-bậc-ưu-tiên`,children:`Tương tác với AI và Thứ bậc ưu tiên`}),`
`,c.jsxs(n.p,{children:[`Kiến trúc AIDD trong `,c.jsx(n.code,{children:`dxt-ui`}),` được thiết kế để đạt độ minh bạch, khả năng dự đoán và tiết kiệm token ngữ cảnh tối đa khi tương tác với các trợ lý AI.`]}),`
`,c.jsx(n.p,{children:`Thay vì tải toàn bộ cơ sở mã khổng lồ của monorepo vào cửa sổ ngữ cảnh, hệ thống áp dụng chiến lược tải lười (lazy loading) nhiều tầng kết hợp với thứ bậc ưu tiên quy tắc nghiêm ngặt.`}),`
`,c.jsx(n.h2,{id:`chiến-lược-tải-ngữ-cảnh-nhiều-tầng`,children:`Chiến lược tải ngữ cảnh nhiều tầng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tầng 1: Ngữ cảnh tổng quan (Khi bắt đầu phiên)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Chỉ tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` được tải ban đầu.`]}),`
`,c.jsxs(n.li,{children:[`AI tiếp nhận các quy tắc kỹ thuật chung (AI Code Promise, Vue Style Guide) và hồ sơ tóm tắt của tất cả các thư viện (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.em,{children:`Mục đích:`}),` AI hiểu toàn bộ khả năng của hệ sinh thái mà không làm quá tải bộ nhớ ngữ cảnh bằng chi tiết cài đặt.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tầng 2: Ngữ cảnh chuyên sâu theo yêu cầu (On-Demand)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-types.md`})}),` — Đặc tả TypeScript chi tiết (chỉ tải khi cần gọi phương thức hoặc kiểm tra chữ ký hàm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-developer.md`})}),` — Tiêu chuẩn nội bộ của package (chỉ tải khi trực tiếp chỉnh sửa mã nguồn của thư viện đó).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-resources/*.md`})}),` — Quy định theo chủ đề (tải khi điều kiện trong khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` được kích hoạt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-screenshot/`})}),` — Ảnh chụp trực quan và DOM/CSS (tải khi căn chỉnh giao diện và style).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tầng 3: Bộ nhớ cục bộ của Package`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-memory.md`})}),` — Các ràng buộc, quy tắc và kinh nghiệm được lưu giữ riêng cho package hiện tại.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thứ-bậc-ưu-tiên-priority-chain`,children:`Thứ bậc ưu tiên (Priority Chain)`}),`
`,c.jsx(n.p,{children:`Khi xảy ra bất kỳ mâu thuẫn nào giữa các tệp tài liệu, AI tuân theo thứ tự ưu tiên nghiêm ngặt sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`1. `,c.jsx(n.code,{children:`ai-memory.md`}),` (Ưu tiên cục bộ cao nhất)`]}),` — Kinh nghiệm cục bộ và chỉ dẫn trực tiếp của lập trình viên cho package cụ thể có quyền ghi đè mọi quy tắc khác.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`2. `,c.jsx(n.code,{children:`ai-instruction.md`}),` (Ưu tiên toàn cục cao nhất)`]}),` — Chỉ thị cấp dự án tại thư mục gốc monorepo ghi đè lên các quy ước hệ thống mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`3. `,c.jsx(n.code,{children:`ai-developer.md`})]}),` — Tiêu chuẩn kỹ thuật và danh sách kiểm tra đã phê duyệt của package.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`4. `,c.jsx(n.code,{children:`ai-resources/*.md`})]}),` — Tiêu chuẩn kỹ thuật theo chủ đề chuyên sâu (ví dụ: màu sắc, đường viền, đổ bóng, gọi API).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`5. `,c.jsx(n.code,{children:`ai-prompt.md`})]}),` — Quy tắc toàn cục nền tảng (AI Code Promise, Vue Guide) và thẻ tổng quan thư viện.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`6. `,c.jsx(n.code,{children:`ai-types.md`})]}),` — Chữ ký và hợp đồng kiểu TypeScript.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kịch-bản-tương-tác-thực-tế`,children:`Kịch bản tương tác thực tế`}),`
`,c.jsx(n.h3,{id:`kịch-bản-1-phát-triển-component-trong-dxtmishad1`,children:`Kịch bản 1: Phát triển Component trong @dxtmisha/d1`}),`
`,c.jsxs(n.p,{children:[`Lập trình viên giao nhiệm vụ: `,c.jsx(n.em,{children:`«Tạo component D1Badge trong package @dxtmisha/d1»`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Bắt đầu:`}),` AI đọc `,c.jsx(n.code,{children:`ai-prompt.md`}),` và tìm thấy mục của package `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Nghiên cứu tiêu chuẩn:`}),` AI mở `,c.jsx(n.code,{children:`packages/d1/ai-developer.md`}),` để xem cấu trúc tệp component và quy tắc tích hợp với `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Kiểm tra bộ nhớ:`}),` AI mở `,c.jsx(n.code,{children:`packages/d1/ai-memory.md`}),` để xem các quy ước đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Kiểm tra Mandatory Rules:`}),` AI xem khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` trong `,c.jsx(n.code,{children:`ai-description.md`}),`, mở `,c.jsx(n.code,{children:`ai-resources/colors-and-palettes.md`}),` và `,c.jsx(n.code,{children:`ai-resources/rounded.md`}),` để sử dụng đúng token bo góc và bảng màu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Viết mã:`}),` Component được tạo ra hoàn toàn tuân thủ các quy định từ cả bốn tài liệu trên.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kịch-bản-2-sử-dụng-thư-viện-trong-ứng-dụng`,children:`Kịch bản 2: Sử dụng thư viện trong ứng dụng`}),`
`,c.jsxs(n.p,{children:[`Lập trình viên giao nhiệm vụ: `,c.jsx(n.em,{children:`«Triển khai HTTP client có bộ đệm và xử lý lỗi qua ErrorCenter»`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Bắt đầu:`}),` AI đọc `,c.jsx(n.code,{children:`ai-prompt.md`}),` ở thư mục gốc ứng dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Phát hiện dependency:`}),` Trong bảng tổng quan, AI tìm thấy `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(n.em,{children:`«HTTP client, state storage, i18n localization, ErrorCenter»`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Kích hoạt Trigger:`}),` Mô tả có trigger: `,c.jsx(n.em,{children:`«Study when working with HTTP requests, API caching, or ErrorCenter»`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Tải kiểu:`}),` AI mở tệp `,c.jsx(n.code,{children:`node_modules/@dxtmisha/functional-basic/ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Sinh mã chính xác:`}),` AI nhìn thấy class `,c.jsx(n.code,{children:`ApiFetch`}),`, phương thức `,c.jsx(n.code,{children:`get()`}),` / `,c.jsx(n.code,{children:`post()`}),` và `,c.jsx(n.code,{children:`ErrorCenter`}),`, tạo ra các lời gọi hàm chính xác 100% không ảo giác.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kịch-bản-3-áp-dụng-chỉ-thị-toàn-dự-án-qua-ai-instructionmd`,children:`Kịch bản 3: Áp dụng chỉ thị toàn dự án qua ai-instruction.md`}),`
`,c.jsx(n.p,{children:`Trưởng nhóm muốn áp dụng một quy định khẩn cấp cho tất cả các package:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Tạo tệp `,c.jsx(n.code,{children:`ai-instruction.md`}),` tại thư mục gốc monorepo với nội dung chỉ thị.`]}),`
`,c.jsxs(n.li,{children:[`Chạy lệnh `,c.jsx(n.code,{children:`npm run prompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Script nhúng chỉ thị vào phần `,c.jsx(n.code,{children:`High-Priority Directives`}),` của `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Kể từ thời điểm đó, mọi trợ lý AI khi đọc `,c.jsx(n.code,{children:`ai-prompt.md`}),` sẽ lập tức thực thi quy định này trên toàn bộ monorepo.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ma-trận-tương-tác`,children:`Ma trận tương tác`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khi thêm phương thức hoặc export mới`}),` ➔ Chạy `,c.jsx(n.code,{children:`npm run types`}),` ➔ Cập nhật `,c.jsx(n.code,{children:`ai-types.md`}),` và `,c.jsx(n.code,{children:`ai-description.md`}),` ➔ Chạy `,c.jsx(n.code,{children:`npm run prompt`}),` ➔ Cập nhật `,c.jsx(n.code,{children:`ai-prompt.md`}),` toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khi tạo quy định chuyên đề mới`}),` ➔ Tạo tệp trong `,c.jsx(n.code,{children:`ai-resources/`}),` ➔ Chạy `,c.jsx(n.code,{children:`npm run types`}),` ➔ Chạy `,c.jsx(n.code,{children:`npm run prompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khi điều chỉnh hành vi AI trong phiên chat`}),` ➔ Dùng lệnh «Запомни» / «Remember» ➔ AI ghi thêm quy tắc vào `,c.jsx(n.code,{children:`ai-memory.md`}),` mà không cần build lại dự án.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};