import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/2. Hệ sinh thái tệp`}),`
`,c.jsx(n.h1,{id:`hệ-sinh-thái-tệp-tài-liệu-ai`,children:`Hệ sinh thái tệp tài liệu AI`}),`
`,c.jsxs(n.p,{children:[`Trong hệ sinh thái `,c.jsx(n.code,{children:`dxt-ui`}),`, một cấu trúc tệp máy có thể đọc được nhiều tầng được triển khai để kiểm soát hành vi của các trợ lý AI. Cơ chế trung tâm dựa trên việc duy trì tài liệu phân tán tại từng package, sau đó tự động tổng hợp thành một ngữ cảnh toàn cục duy nhất.`]}),`
`,c.jsx(n.p,{children:`Dưới đây là danh mục đầy đủ các tệp trong hệ sinh thái và phạm vi trách nhiệm của chúng.`}),`
`,c.jsx(n.h2,{id:`tệp-hệ-thống-toàn-cục`,children:`Tệp hệ thống toàn cục`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-prompt.md`}),` (Lời nhắc hệ thống hợp nhất chính)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc monorepo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Được tạo tự động bởi công cụ `,c.jsx(n.code,{children:`dxt-prompt`}),`. Tổng hợp các tiêu chuẩn phát triển cốt lõi (AI Code Promise, Vue Style Guide) và quét tất cả các package (bao gồm cả dependency trong `,c.jsx(n.code,{children:`node_modules`}),`), trích xuất phần mô tả (`,c.jsx(n.code,{children:`ai-description.md`}),`), hướng dẫn (`,c.jsx(n.code,{children:`ai-doc.md`}),`), liên kết kiểu (`,c.jsx(n.code,{children:`ai-types.md`}),`), ảnh chụp màn hình (`,c.jsx(n.code,{children:`ai-screenshot/`}),`) và hướng dẫn lập trình viên (`,c.jsx(n.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sử dụng:`}),` Được AI đọc ở đầu mỗi phiên làm việc; là nguồn chân lý chính của dự án.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-instruction.md`}),` (Chỉ thị toàn cục ưu tiên cao)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc monorepo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Được lập trình viên viết thủ công khi cần áp dụng các quy tắc khẩn cấp hoặc mang tính dự án. Khi chạy `,c.jsx(n.code,{children:`dxt-prompt`}),`, nội dung tệp được nhúng vào cuối `,c.jsx(n.code,{children:`ai-prompt.md`}),` trong phần `,c.jsx(n.code,{children:`High-Priority Directives`}),`, ghi đè lên mọi quy tắc mặc định.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` (Danh mục tài nguyên MCP hợp nhất)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc monorepo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Danh sách tổng hợp tất cả tài nguyên (tài liệu, kiểu, ảnh chụp, lời nhắc) để kết nối với máy chủ MCP (Model Context Protocol).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phát-triển-nội-bộ-package`,children:`Phát triển nội bộ Package`}),`
`,c.jsx(n.p,{children:`Các tệp quy định cách làm việc với mã nguồn bên trong của một package cụ thể. AI chỉ truy cập các tệp này khi được yêu cầu sửa đổi hoặc mở rộng mã bên trong package đó.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-developer.md`}),` (Tiêu chuẩn và mẫu phát triển nội bộ)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package (ví dụ: `,c.jsx(n.code,{children:`packages/d1/ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Quy tắc nền tảng về cách mở rộng chức năng hoặc tạo component mới trong thư viện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo trì:`}),` Được lập trình viên duy trì thủ công. Đường dẫn tệp được nhúng vào `,c.jsx(n.code,{children:`ai-prompt.md`}),` yêu cầu AI phải đọc trước khi thay đổi mã.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-memory.md`}),` (Bộ nhớ cục bộ của package / Workspace Memory)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package (ví dụ: `,c.jsx(n.code,{children:`packages/scripts/ai-memory.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Các ràng buộc kiến trúc động, quy định cấm và quy ước đã thống nhất của package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo trì:`}),` Được AI tự động cập nhật trong quá trình đối thoại thông qua lệnh `,c.jsx(n.strong,{children:`«Запомни»`}),` / `,c.jsx(n.strong,{children:`«Remember»`}),`. Có mức ưu tiên cao nhất khi đưa ra quyết định bên trong package.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`materials/`}),` (Thư mục tài liệu làm việc và yêu cầu)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc của package hoặc component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Nơi lưu trữ tài liệu thô, bản thiết kế giao diện, đặc tả kỹ thuật và yêu cầu nhiệm vụ lớn.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`giao-diện-thư-viện-công-khai`,children:`Giao diện thư viện công khai`}),`
`,c.jsx(n.p,{children:`Bề mặt công khai của package được công cụ tổng hợp và các ứng dụng tiêu thụ sử dụng.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-description.md`}),` (Mô tả kỹ thuật và Trigger quy tắc)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Được tạo tự động khi build tài liệu (`,c.jsx(n.code,{children:`npm run types`}),` / `,c.jsx(n.code,{children:`dxt-types`}),`). Chứa các phần `,c.jsx(n.code,{children:`Core Purpose`}),`, `,c.jsx(n.code,{children:`Key Capabilities`}),`, `,c.jsx(n.code,{children:`Triggers for Studying ai-types.md`}),` và khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` liên kết với các quy tắc chuyên biệt trong `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-doc.md`}),` (Hướng dẫn chuyên biệt của lập trình viên)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Được tạo thủ công để mô tả các chi tiết đặc thù về logic nghiệp vụ, tích hợp hoặc phong cách. Được nhúng hoàn toàn vào `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-resources/`}),` (Thư mục quy tắc và tiêu chuẩn chuyên sâu)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package (ví dụ: `,c.jsx(n.code,{children:`packages/d1/ai-resources/`}),`, `,c.jsx(n.code,{children:`packages/styles/ai-resources/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Chứa các quy định theo chủ đề được viết theo mẫu «Phản mẫu (Anti-Pattern) vs Mẫu khuyến nghị (Recommended Pattern)» (ví dụ: `,c.jsx(n.code,{children:`colors-and-palettes.md`}),`, `,c.jsx(n.code,{children:`skeleton.md`}),`, `,c.jsx(n.code,{children:`storage-state.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ví dụ quy tắc (Zero-Duplication Skeleton):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`❌ `,c.jsx(n.em,{children:`Phản mẫu:`}),` Nhân đôi template HTML bằng cách dùng `,c.jsx(n.code,{children:`v-if="isLoading"`}),` với các khung xám tự dựng.`]}),`
`,c.jsxs(n.li,{children:[`✅ `,c.jsx(n.em,{children:`Mẫu thiết kế chuẩn:`}),` Bọc chính template HTML đó bên trong `,c.jsx(n.code,{children:`<MySkeleton :active="isLoading">`}),` với các modifier skeleton.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sử dụng:`}),` Được script `,c.jsx(n.code,{children:`dxt-types`}),` phân tích khi tạo tài liệu để tự động hình thành các trigger trong khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` của `,c.jsx(n.code,{children:`ai-description.md`}),`. AI chỉ tải tệp hướng dẫn cụ thể khi nhiệm vụ được giao liên quan trực tiếp đến chủ đề đó.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-types.md`}),` (Đặc tả TypeScript API tối ưu hóa)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Được tạo tự động bởi lệnh `,c.jsx(n.code,{children:`dxt-types`}),`. Chứa các khai báo kiểu, interface, class và hàm đã được lọc sạch kèm chú thích JSDoc và thẻ tìm kiếm (`,c.jsx(n.code,{children:`@keywords`}),`), loại bỏ hoàn toàn các thuộc tính private và chi tiết cài đặt.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-screenshot/`}),` (Ngữ cảnh trực quan của package)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Chứa ảnh chụp giao diện (`,c.jsx(n.code,{children:`.webp`}),`), cây DOM kết xuất (`,c.jsx(n.code,{children:`screenshot-code.html`}),`) và CSS áp dụng (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`) do `,c.jsx(n.code,{children:`dxt-screenshot`}),` tạo ra.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-mcp-resources.json`}),` (Định nghĩa tài nguyên MCP của package)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị trí:`}),` Thư mục gốc package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mục đích:`}),` Bản đồ URI tài nguyên của package để xuất sang giao thức Model Context Protocol.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};