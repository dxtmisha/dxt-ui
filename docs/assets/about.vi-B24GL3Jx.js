import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/# Về phương pháp tiếp cận`}),`
`,c.jsx(n.h1,{id:`khái-niệm-ai-driven-development-aidd`,children:`Khái niệm AI-Driven Development (AIDD)`}),`
`,c.jsxs(n.p,{children:[`Quá trình phát triển trong hệ sinh thái `,c.jsx(n.code,{children:`dxt-ui`}),` được thiết kế để tích hợp sâu rộng và chặt chẽ với các trợ lý trí tuệ nhân tạo (LLM). Dự án xây dựng một cơ sở hạ tầng hoàn chỉnh cho AI, vượt xa các gợi ý tự động hoàn thành mã nguồn thông thường.`]}),`
`,c.jsx(n.p,{children:`Khái niệm cốt lõi dựa trên việc tự động cung cấp dữ liệu có cấu trúc cho AI trước khi bắt đầu tạo mã. Mỗi package trong monorepo đều chứa các quy tắc, hợp đồng kiểu và bộ nhớ máy có thể đọc được, sau đó được tổng hợp thành một ngữ cảnh toàn cục duy nhất.`}),`
`,c.jsx(n.h2,{id:`thách-thức-của-phương-pháp-tiếp-cận-thông-thường`,children:`Thách thức của phương pháp tiếp cận thông thường`}),`
`,c.jsx(n.p,{children:`Việc sử dụng AI mà không có cơ sở hạ tầng chuyên biệt thường gặp phải những vấn đề sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thiếu ngữ cảnh dự án.`}),` AI không có kiến thức cập nhật về kiến trúc, hệ thống thiết kế, SCSS token và tiêu chuẩn đặt tên của repository cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biến dạng dữ liệu và ảo giác (Hallucinations).`}),` Do thiếu thông tin chính xác về kiểu dữ liệu và các tiện ích có sẵn, mã nguồn do AI tạo ra thường chứa các phương thức không tồn tại hoặc chữ ký cũ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phụ thuộc công cụ (Vendor Lock-in).`}),` Các hướng dẫn thường bị gắn chặt vào định dạng của một công cụ cụ thể (ví dụ: `,c.jsx(n.code,{children:`.cursorrules`}),` hoặc Claude Projects). Khi đổi trợ lý hoặc IDE, lập trình viên phải cấu hình lại từ đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Không truy cập được thư viện bên ngoài (`,c.jsx(n.code,{children:`node_modules`}),`).`]}),` Các trợ lý lập trình thường bỏ qua thư mục `,c.jsx(n.code,{children:`node_modules`}),` do giới hạn ngữ cảnh token. Do đó, AI không nhìn thấy các hàm, component và kiểu dữ liệu được export, dẫn đến việc tự bịa ra chữ ký hàm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu thập ngữ cảnh thủ công.`}),` Lập trình viên phải tự đính kèm hàng chục tệp mã nguồn vào khung chat để giải thích kiến trúc component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mất ngữ cảnh giữa các phiên làm việc.`}),` Các sửa đổi kiến trúc và ràng buộc được thống nhất trong một nhiệm vụ sẽ bị mất trong các phiên hội thoại tiếp theo.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Mục tiêu của kiến trúc AIDD trong `,c.jsx(n.code,{children:`dxt-ui`}),` là loại bỏ hoàn toàn các rủi ro này bằng cách xác định rõ phạm vi trách nhiệm của AI và cung cấp ngữ cảnh tất định, đáng tin cậy và độc lập với nền tảng.`]}),`
`,c.jsx(n.h2,{id:`nguyên-tắc-cốt-lõi-của-phương-pháp-tiếp-cận`,children:`Nguyên tắc cốt lõi của phương pháp tiếp cận`}),`
`,c.jsxs(n.p,{children:[`Nền tảng của AIDD là `,c.jsx(n.strong,{children:`quản lý ngữ cảnh tất định`}),` và bắt buộc AI phải nghiên cứu kỹ lưỡng trước khi viết dòng mã đầu tiên. Cầu nối trung tâm và nguồn chân lý duy nhất cho mọi AI agent là tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsx(n.p,{children:`Các nguyên tắc kiến trúc chính:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Nguồn chân lý duy nhất (Single Source of Truth)`}),`
Thay vì hướng dẫn phân mảnh và sao chép thủ công, AI nhận được tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` tập trung được tự động tổng hợp từ hợp đồng, tài liệu và quy tắc của tất cả các package trong monorepo cũng như các dependency trong `,c.jsx(n.code,{children:`node_modules`}),`.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Bắt buộc nghiên cứu kỹ lưỡng trước khi sinh mã (Chronological Guard)`}),`
AI bị nghiêm cấm viết mã hoặc đưa ra kế hoạch sơ sài mà chưa đọc ngữ cảnh. Trình tự đọc bắt buộc bao gồm:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Đọc bộ nhớ cục bộ của package (`,c.jsx(n.code,{children:`ai-memory.md`}),`);`]}),`
`,c.jsxs(n.li,{children:[`Nghiên cứu lời nhắc toàn cục (`,c.jsx(n.code,{children:`ai-prompt.md`}),`) và yêu cầu của các thư viện được sử dụng (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, v.v.);`]}),`
`,c.jsxs(n.li,{children:[`Đọc chính xác các hợp đồng kiểu (`,c.jsx(n.code,{children:`ai-types.md`}),`), tiêu chuẩn nội bộ (`,c.jsx(n.code,{children:`ai-developer.md`}),`) và quy tắc chuyên biệt (`,c.jsx(n.code,{children:`ai-resources/`}),`) của package liên quan;`]}),`
`,c.jsx(n.li,{children:`Đọc toàn bộ tệp mục tiêu trước khi chỉnh sửa.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Phát triển dựa trên hợp đồng & Không ảo giác (Zero Hallucinations)`}),`
AI chỉ dựa vào các export thực tế từ `,c.jsx(n.code,{children:`ai-types.md`}),` và dependency đã khai báo trong `,c.jsx(n.code,{children:`package.json`}),`. Nghiêm cấm bịa ra phương thức không tồn tại. Mã nguồn sinh ra phải đầy đủ, có kiểu dữ liệu chặt chẽ và sẵn sàng chạy ngay («Copy-Paste Ready») mà không có phần giữ chỗ (placeholders).`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Khóa phạm vi nghiêm ngặt (Strict Scope Lock)`}),`
AI thực hiện chính xác và duy nhất những gì được yêu cầu trong nhiệm vụ, không vượt ra ngoài phạm vi component hoặc package mục tiêu. Nghiêm cấm tự ý tái cấu trúc mã (refactoring) hoặc chạy các lệnh build không được yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Phân tán quy tắc & Lưu giữ kinh nghiệm`}),`
Các quy tắc và quyết định kiến trúc được mô tả ở cấp độ từng package riêng biệt, đồng thời cơ chế bộ nhớ cục bộ (`,c.jsx(n.code,{children:`ai-memory.md`}),`) giúp ghi lại các chỉ dẫn quan trọng của lập trình viên để tránh lặp lại lỗi trong các phiên làm việc sau.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tự kiểm tra bắt buộc (Self-Audit)`}),`
Trước khi hoàn thành nhiệm vụ, AI bắt buộc phải rà soát từng dòng mã đã thay đổi để đảm bảo tuân thủ 100% tất cả các tiêu chuẩn trong `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`so-sánh-cách-đặt-yêu-cầu-khi-không-có-aidd-vs-khi-có-aidd`,children:`So sánh cách đặt yêu cầu: Khi không có AIDD vs Khi có AIDD`}),`
`,c.jsxs(n.p,{children:[`Dưới đây là minh họa trực quan về sự khác biệt khi giao việc cho AI giữa phương pháp thông thường và hệ sinh thái `,c.jsx(n.code,{children:`dxt-ui`}),`.`]}),`
`,c.jsx(n.h3,{id:`yêu-cầu-khi-không-có-cơ-sở-hạ-tầng-aidd-phương-pháp-thông-thường`,children:`Yêu cầu KHI KHÔNG CÓ cơ sở hạ tầng AIDD (Phương pháp thông thường)`}),`
`,c.jsx(n.p,{children:`Lập trình viên liên tục phải mất thời gian viết các prompt dài hàng trang, sao chép thủ công hàng chục đoạn mã và nhắc lại các quy tắc kiến trúc:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`«Hãy tạo component Vue 3 thông báo D1Notification.
CHÚ Ý: bắt buộc dùng <script setup lang="ts">, tuyệt đối không dùng any!
Props phải định kiểu qua TypeScript interface, emits cũng phải có interface chặt chẽ.
Đặt tên class theo chuẩn BEM, class gốc là d1-notification.
Đây là mixin SCSS từ package @dxtmisha/styles của chúng tôi (dán 200 dòng SCSS).
Đây là danh sách token màu (dán JSON). Không dùng inline style!
Để quản lý logic hãy dùng constructor từ @dxtmisha/constructor (dán 150 dòng mã ví dụ).
Đừng quên trạng thái skeleton! Đây là quy tắc cho skeleton (dán thêm tệp nữa).
Và nhớ: khoảng cách icon phải là sm, không phải md như lần trước bạn làm sai!
Để hiển thị thông báo dùng composable useSnackbar từ functional, đây là chữ ký hàm...»
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả:`}),` Tiêu tốn lượng lớn token ngữ cảnh, dễ trôi thông tin, nguy cơ ảo giác cao, phát sinh nhiều lỗi và phải sửa thủ công nhiều lần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`yêu-cầu-khi-có-cơ-sở-hạ-tầng-aidd-hệ-sinh-thái-dxt-ui`,children:`Yêu cầu KHI CÓ cơ sở hạ tầng AIDD (Hệ sinh thái dxt-ui)`}),`
`,c.jsxs(n.p,{children:[`Nhờ khả năng tự động tạo `,c.jsx(n.code,{children:`ai-prompt.md`}),`, `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-resources/`}),` và bộ nhớ cục bộ `,c.jsx(n.code,{children:`ai-memory.md`}),`, lập trình viên chỉ cần diễn đạt yêu cầu ngắn gọn trong một câu:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`«Tạo component D1Notification trong package @dxtmisha/d1»
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`AI tự động nắm vững toàn bộ tiêu chuẩn BEM, SCSS và Vue Style Guide từ `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`AI tự động đọc các ràng buộc và kinh nghiệm đã lưu từ `,c.jsx(n.code,{children:`packages/d1/ai-memory.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`AI mở `,c.jsx(n.code,{children:`ai-resources/colors-and-palettes.md`}),` và `,c.jsx(n.code,{children:`ai-resources/skeleton.md`}),` theo nhu cầu dựa trên trigger trong `,c.jsx(n.code,{children:`Mandatory Rules`}),`.`]}),`
`,c.jsx(n.li,{children:`AI tạo ra mã nguồn sạch sẽ, có kiểu chặt chẽ và sẵn sàng sử dụng ngay («Copy-Paste Ready»).`}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dễ dàng điều chỉnh nhanh:`}),` Ngay cả khi mô hình đôi lúc mắc lỗi nhỏ, việc chỉnh sửa trở nên đơn giản và nhanh chóng hơn rất nhiều: lập trình viên không cần giải thích lại toàn bộ kiến trúc hay dán mã thư viện — chỉ cần một câu nhắc ngắn gọn hoặc lệnh «Запомни: ...» / «Remember: ...» là AI lập tức sửa đổi chính xác và lưu kinh nghiệm cho các phiên sau.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`mở-rộng-và-tiến-hóa-ngữ-cảnh-tĩnh-vs-mcp`,children:`Mở rộng và Tiến hóa: Ngữ cảnh tĩnh vs MCP`}),`
`,c.jsxs(n.p,{children:[`Khi hệ thống thiết kế mở rộng và kết nối hàng chục package nội bộ, một thách thức kiến trúc tự nhiên xuất hiện giữa kích thước tệp tổng hợp `,c.jsx(n.code,{children:`ai-prompt.md`}),` và dung lượng cửa sổ ngữ cảnh của các LLM hiện đại.`]}),`
`,c.jsxs(n.p,{children:[`Hệ sinh thái `,c.jsx(n.code,{children:`dxt-ui`}),` hỗ trợ hai mô hình phân phối ngữ cảnh tương hỗ:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Hợp đồng Markdown tĩnh (Nền tảng hiện tại):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu điểm:`}),` Rào cản tiếp cận bằng 0, độ tin cậy 100%, không cần duy trì tiến trình máy chủ nền, hỗ trợ gốc trên mọi môi trường phát triển (Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ứng dụng:`}),` Hoàn hảo cho phần lớn các dự án và đội ngũ sản phẩm, đảm bảo hành vi nhất quán của AI với chi phí hạ tầng tối thiểu.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Giao thức Model Context Protocol động (MCP):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu điểm:`}),` Truy vấn tài nguyên thông minh theo nhu cầu (on-demand). Trợ lý chỉ yêu cầu các kiểu dữ liệu, token hoặc quy tắc chuyên biệt vào đúng thời điểm gọi công cụ, giúp tiết kiệm token trong các monorepo doanh nghiệp quy mô lớn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sẵn sàng ngay lập tức:`}),` Script `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` đồng thời tạo ra các tệp đặc tả tài nguyên `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` và `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`. Nhờ đó, mã nguồn đã sẵn sàng hoàn toàn để triển khai máy chủ MCP cục bộ mà không cần viết lại hệ thống tạo siêu dữ liệu.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};