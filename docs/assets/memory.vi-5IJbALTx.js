import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/3. Bộ nhớ dự án`}),`
`,c.jsx(n.h1,{id:`bộ-nhớ-cục-bộ-của-package-ai-memorymd`,children:`Bộ nhớ cục bộ của Package (ai-memory.md)`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`ai-memory.md`}),` là cơ chế lưu giữ bộ nhớ dài hạn cho các trợ lý AI ở cấp độ từng package riêng biệt trong monorepo. Nó cho phép ghi nhớ kinh nghiệm kiến trúc, các quyết định thiết kế, ràng buộc phát hiện được và sở thích của lập trình viên qua các phiên làm việc.`]}),`
`,c.jsx(n.p,{children:`Khác với các tệp lời nhắc toàn cục tĩnh, bộ nhớ package được bổ sung động trong quá trình cộng tác và có quyền ưu tiên cục bộ cao nhất khi AI đưa ra quyết định.`}),`
`,c.jsx(n.h2,{id:`tại-sao-bộ-nhớ-cục-bộ-lại-quan-trọng-trong-monorepo`,children:`Tại sao bộ nhớ cục bộ lại quan trọng trong Monorepo`}),`
`,c.jsxs(n.p,{children:[`Trong một dự án monorepo phức tạp với nhiều package độc lập (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, v.v.), mỗi phần của mã nguồn đều có những đặc thù riêng:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập ngữ cảnh`}),` — Các quy tắc và ràng buộc định kiểu của `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` không được làm ô nhiễm hoặc gây nhiễu ngữ cảnh của `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ngăn ngừa lỗi lặp lại`}),` — Khi lập trình viên chỉ ra một lưu ý đặc thù (ví dụ: không dùng bảng trong MDX cho `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`), AI sẽ ghi lại ràng buộc này vào bộ nhớ và không bao giờ lặp lại lỗi đó nữa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không phụ thuộc vào lịch sử chat`}),` — Khi làm mới ngữ cảnh hoặc mở phiên làm việc mới, AI đọc `,c.jsx(n.code,{children:`ai-memory.md`}),` ở bước đầu tiên và lập tức nắm bắt toàn bộ thỏa thuận cục bộ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`quy-tắc-nghiêm-ngặt-khi-duy-trì-ai-memorymd`,children:`Quy tắc nghiêm ngặt khi duy trì ai-memory.md`}),`
`,c.jsx(n.p,{children:`Để duy trì tính trong sạch và hiệu quả của bộ nhớ, các quy tắc sau bắt buộc phải tuân thủ:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Vị trí cục bộ (Bắt buộc ở thư mục gốc của package)`}),`
Tệp `,c.jsx(n.code,{children:`ai-memory.md`}),` chỉ được đặt trực tiếp trong thư mục gốc của package tương ứng (ví dụ: `,c.jsx(n.code,{children:`packages/scripts/ai-memory.md`}),`). Nghiêm cấm ghi quy tắc của từng package vào tệp bộ nhớ ở gốc monorepo.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Kích hoạt rõ ràng từ lập trình viên`}),`
AI `,c.jsx(n.strong,{children:`chỉ`}),` cập nhật `,c.jsx(n.code,{children:`ai-memory.md`}),` khi có lệnh trực tiếp từ lập trình viên (từ khóa: «Запомни», «Remember», «Save to memory») hoặc khi xác nhận các sửa đổi kiến trúc quan trọng.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Bảo toàn tính toàn vẹn và loại bỏ trùng lặp (Integrity & Deduplication)`}),`
Khi thêm quy tắc mới, AI `,c.jsx(n.strong,{children:`chỉ được phép loại bỏ các câu trùng lặp hoặc giải quyết các xung đột trực tiếp`}),`. Nội dung và cách diễn đạt của các quy tắc hiện có không được thay đổi, rút gọn hoặc viết lại. Nghiêm cấm xóa bỏ các quy tắc và ràng buộc đã thiết lập trước đó.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Chỉ ghi quy tắc kiến trúc quan trọng`}),`
Nghiêm cấm ghi nhật ký thay đổi thông thường, đoạn hội thoại chat hoặc ghi chú tạm thời vào tệp bộ nhớ. Tệp chỉ chứa các ràng buộc kiến trúc, hợp đồng kiểu và quy ước định dạng thực tế.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Đường dẫn tương đối`}),`
Chỉ sử dụng đường dẫn tương đối từ thư mục gốc của package; nghiêm cấm sử dụng đường dẫn tuyệt đối của máy tính.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-tệp-ai-memorymd`,children:`Ví dụ tệp ai-memory.md`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# AI Workspace Memory (packages/scripts)

This file contains package-specific guidelines for @dxtmisha/scripts.

## Guidelines
- Follow strictly all global development principles from root ai-prompt.md.
- Documentation formatting rules for Storybook:
  - Do NOT use horizontal lines (---).
  - Do NOT use markdown tables (| ... |) — format all structured items as bullet lists (- **Key**: description).
  - Focus on practical developer workflows and actions, not internal engine details.
`})}),`
`,c.jsx(n.h2,{id:`so-sánh-ai-memorymd-với-bộ-nhớ-tích-hợp-sẵn-của-ide`,children:`So sánh ai-memory.md với bộ nhớ tích hợp sẵn của IDE`}),`
`,c.jsx(n.p,{children:`Các trình soạn thảo mã hiện đại và plugin AI (Cursor, Windsurf, Claude Code) đều cung cấp cơ chế lưu trữ bộ nhớ và quy tắc tích hợp sẵn. Tuy nhiên, đối với quy trình phát triển theo nhóm chuyên nghiệp và duy trì thư viện, bộ nhớ tích hợp sẵn của IDE bộc lộ 3 nhược điểm cốt lõi:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Phụ thuộc vào nhà cung cấp (Vendor Lock-in):`}),`
Bộ nhớ được lưu trong Cursor không thể chuyển sang Windsurf, Claude Code, GitHub Copilot hay Antigravity IDE. Tệp `,c.jsx(n.code,{children:`ai-memory.md`}),` sử dụng định dạng Markdown chuẩn, tương thích hoàn hảo với mọi trợ lý AI hiện đại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Không được quản lý phiên bản qua Git:`}),`
Bộ nhớ tích hợp sẵn của IDE được lưu cục bộ trên máy tính của từng lập trình viên và không được commit vào Git. Khi một lập trình viên mới tham gia dự án, AI của họ sẽ bắt đầu từ trang giấy trắng và lặp lại các lỗi cũ. Tệp `,c.jsx(n.code,{children:`ai-memory.md`}),` được lưu trong Git, giúp đồng bộ ngữ cảnh kiến trúc cho toàn bộ đội ngũ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Thiếu khả năng cô lập theo phạm vi module (Package Scopes):`}),`
Bộ nhớ của IDE thường có tính toàn cục cho toàn bộ repository. Trong môi trường monorepo, các quy tắc cho UI kit giao diện sẽ vô tình làm nhiễu ngữ cảnh khi viết tiện ích logic hoặc backend. Tệp `,c.jsx(n.code,{children:`ai-memory.md`}),` được giới hạn nghiêm ngặt bên trong thư mục package của nó.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-bộ-nhớ-trong-công-việc`,children:`Cách sử dụng bộ nhớ trong công việc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu lại quy ước:`}),`
Lập trình viên: `,c.jsx(n.em,{children:`«Hãy nhớ: trong tất cả tài liệu storybook của package này, không bao giờ dùng dấu gạch ngang phân cách và bảng markdown»`}),`.
AI: Ghi thêm mục này vào tệp `,c.jsx(n.code,{children:`ai-memory.md`}),` của package hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Đọc khi bắt đầu phiên:`}),`
Khi nhận bất kỳ nhiệm vụ nào trong package, AI tuân theo quy tắc `,c.jsx(n.strong,{children:`Chronological Guard`}),`, mở `,c.jsx(n.code,{children:`ai-memory.md`}),` đầu tiên để áp dụng mọi ràng buộc đã lưu.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};