import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/1. Lời nhắc hệ thống`}),`
`,c.jsx(n.h1,{id:`lời-nhắc-hệ-thống-hợp-nhất-ai-promptmd`,children:`Lời nhắc hệ thống hợp nhất (ai-prompt.md)`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` là tài liệu tổng hợp trung tâm của monorepo, đóng vai trò là `,c.jsx(n.strong,{children:`Nguồn chân lý duy nhất (Single Source of Truth)`}),` cho tất cả các mô hình trí tuệ nhân tạo và trợ lý lập trình AI (Claude, Gemini, Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(n.p,{children:[`Tệp này được tạo tự động bởi công cụ `,c.jsx(n.code,{children:`dxt-prompt`}),`, kết hợp các nguyên tắc kỹ thuật cốt lõi, tiêu chuẩn thành phần Vue và tài liệu của tất cả các package trong monorepo cùng các thư viện phụ thuộc.`]}),`
`,c.jsxs(n.h2,{id:`các-vấn-đề-chính-được-giải-quyết-bởi-ai-promptmd`,children:[`Các vấn đề chính được giải quyết bởi `,c.jsx(n.code,{children:`ai-prompt.md`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại bỏ "Chứng hay quên ngữ cảnh"`}),` — Lập trình viên không còn phải viết lời nhắc hệ thống thủ công, giải thích quy tắc BEM hay cấm sử dụng kiểu `,c.jsx(n.code,{children:`any`}),`. Trợ lý AI tự động nhận được toàn bộ tiêu chuẩn monorepo ngay khi bắt đầu phiên làm việc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chống ảo giác (Zero Hallucinations)`}),` — Tài liệu tích hợp danh mục chính xác của tất cả các thư viện có sẵn kèm theo mô tả mục đích, khả năng chức năng và liên kết đến các khai báo kiểu đã được làm sạch (`,c.jsx(n.code,{children:`ai-types.md`}),`). AI chỉ sử dụng các phương thức và interface thực sự tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa tức thì trong Monorepo`}),` — Khi các phương thức hoặc component công khai được cập nhật trong bất kỳ package nào (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, v.v.), chỉ cần chạy `,c.jsx(n.code,{children:`npm run prompt`}),`: tệp ở thư mục gốc sẽ được cập nhật và tất cả trợ lý AI lập tức có dữ liệu mới nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độc lập với môi trường phát triển`}),` — Tệp quy tắc markdown chuẩn hóa hoạt động ổn định và nhất quán trên mọi IDE, trình biên tập mã và mô hình AI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-nội-bộ-của-ai-promptmd`,children:`Cấu trúc nội bộ của ai-prompt.md`}),`
`,c.jsx(n.p,{children:`Tệp được cấu thành từ bốn khối logic liên kết chặt chẽ:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`System Role & Global Principles (AI Code Promise)`}),`
Các quy tắc nghiêm ngặt về chất lượng mã và kỷ luật của AI:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chronological Guard`}),` — Trình tự đọc ngữ cảnh bắt buộc (`,c.jsx(n.code,{children:`ai-prompt.md`}),` ➔ `,c.jsx(n.code,{children:`ai-memory.md`}),` ➔ `,c.jsx(n.code,{children:`ai-types.md`}),` ➔ `,c.jsx(n.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Copy-Paste Ready`}),` — Sinh mã hoàn chỉnh, sẵn sàng chạy ngay mà không có phần giữ chỗ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Uncompromising TS`}),` — Kiểu dữ liệu chặt chẽ, cấm `,c.jsx(n.code,{children:`any`}),`, bắt buộc interface cho mọi I/O.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Scope Lock`}),` — Nghiêm cấm tự ý tái cấu trúc mã hoặc sửa đổi các tệp ngoài phạm vi.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Vue Component Implementation Rules (Vue.js Style Guide)`}),`
Tiêu chuẩn phát triển UI component:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Sử dụng strictly `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsx(n.li,{children:`Tên component dạng PascalCase và class CSS theo chuẩn BEM (kebab-case).`}),`
`,c.jsx(n.li,{children:`Luồng dữ liệu một chiều (Props Down, Events Up).`}),`
`,c.jsx(n.li,{children:`Nghiêm cấm sửa đổi trực tiếp style gốc của các UI component có sẵn.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Danh mục Package và Thư viện (Package Registry)`}),`
Tổng quan metadata cho từng package được phát hiện:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Tên package và đường dẫn vị trí.`}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Description`}),` — Mô tả ngắn gọn về mục đích kỹ thuật của thư viện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Triggers for Studying ai-types.md`}),` — Điều kiện cụ thể khi AI bắt buộc phải đọc toàn bộ chữ ký kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Capabilities`}),` — Danh sách các nhóm tính năng cốt lõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Rules`}),` — Danh sách quy tắc chuyên môn bắt buộc kèm trigger nghiên cứu từ `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Đường dẫn tham chiếu đến `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-developer.md`}),` và thư mục `,c.jsx(n.code,{children:`ai-screenshot/`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`High-Priority Directives`}),`
Các chỉ thị ưu tiên cao từ tệp `,c.jsx(n.code,{children:`ai-instruction.md`}),` (nếu có ở thư mục gốc dự án), ghi đè lên mọi quy tắc mặc định.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Mandatory Final Self-Audit`}),`
Danh sách kiểm tra bắt buộc trước khi hoàn thành bất kỳ nhiệm vụ nào.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-trích-đoạn-ai-promptmd`,children:`Ví dụ trích đoạn ai-prompt.md`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# System Role: AI Coding Assistant & Project Analyzer
Consolidated documentation, architectural guidelines, and mandatory rules for the project.

## Global Code Implementation Rules
### Global Development Principles (AI Code Promise)
0. Mandatory Deep Study (CHRONOLOGICAL GUARD):
   - Step 1: Read root ai-prompt.md and study library descriptions.
   - Step 2: Read/create local ai-memory.md strictly in current package root.
   - Step 3: Study ai-types.md via search BEFORE writing code.
   - Step 4: Study ai-developer.md when directly modifying package code.
1. "Copy-Paste Ready": Generate complete runnable files. No placeholders.
2. Zero Hallucinations: Strictly use package.json dependencies.
3. Uncompromising TS: No any. Interfaces for all I/O.

# @dxtmisha/d1
## Project location: Root directory
The project is located at: 'node_modules/@dxtmisha/d1'.

## Package Description & Module Overview
This package provides a comprehensive collection of Vue 3 UI components and design system utilities built on top of constructor primitives.

Key Capabilities: UI Components, Form Controls, Navigation Elements, Layout Containers, Data Display

## Mandatory Rules
You MUST evaluate whether your task relates to any of the following topics:
- 'node_modules/@dxtmisha/d1/ai-resources/d1-color-tokens-palettes-and-dark-mode.md': D1 color tokens, palettes, dark-mode scopes, and utility classes.
- 'node_modules/@dxtmisha/d1/ai-resources/d1-sizing-spacing-grid-and-border-radius-tokens.md': D1 sizing, spacing, grid, and border-radius tokens.

## Package Type Definitions (Must Read in Full When Working with Package)
'node_modules/@dxtmisha/d1/ai-types.md'

## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
`})}),`
`,c.jsx(n.h2,{id:`chạy-công-cụ-tạo-lời-nhắc`,children:`Chạy công cụ tạo lời nhắc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thông qua npm script:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thông qua npx CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kèm theo tạo tài nguyên MCP (Model Context Protocol):`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};