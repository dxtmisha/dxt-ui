import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/2. Tạo định nghĩa kiểu và lời nhắc AI`}),`
`,c.jsx(n.h1,{id:`tạo-định-nghĩa-kiểu-và-lời-nhắc-ai`,children:`Tạo định nghĩa kiểu và lời nhắc AI`}),`
`,c.jsxs(n.p,{children:[`Trong hệ sinh thái `,c.jsx(n.strong,{children:`DXT UI`}),`, quá trình chuẩn bị ngữ cảnh máy có thể đọc được và đào tạo các trợ lý AI lập trình được tự động hóa hoàn toàn thông qua hai lệnh CLI bổ trợ lẫn nhau: `,c.jsx(n.code,{children:`dxt-types`}),` (`,c.jsx(n.code,{children:`design-types.ts`}),`) và `,c.jsx(n.code,{children:`dxt-prompt`}),` (`,c.jsx(n.code,{children:`design-prompt.ts`}),`).`]}),`
`,c.jsx(n.p,{children:`Các công cụ này giúp giải phóng lập trình viên khỏi gánh nặng sao chép tài liệu thủ công, tạo ra các hợp đồng mã nguồn có kiểu chặt chẽ, tối ưu hóa token và hợp nhất các quy tắc hệ thống.`}),`
`,c.jsx(n.h2,{id:`ưu-điểm-vượt-trội-của-tự-động-hóa`,children:`Ưu điểm vượt trội của tự động hóa`}),`
`,c.jsx(n.h3,{id:`1-không-ảo-giác-nhờ-hợp-đồng-kiểu-chuẩn-xác-zero-hallucinations`,children:`1. Không ảo giác nhờ hợp đồng kiểu chuẩn xác (Zero Hallucinations)`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-types`}),` trích xuất các tệp khai báo TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`), loại bỏ hoàn toàn các thuộc tính private và chi tiết cài đặt bên trong, chỉ giữ lại API công khai. Trợ lý AI chỉ dựa vào các export thực tế của thư viện.`]}),`
`,c.jsx(n.h3,{id:`2-nguồn-chân-lý-duy-nhất-single-source-of-truth`,children:`2. Nguồn chân lý duy nhất (Single Source of Truth)`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-prompt`}),` quét đệ quy các package nội bộ và dependency trong `,c.jsx(n.code,{children:`node_modules`}),`, tổng hợp metadata và tạo tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` tại thư mục gốc monorepo, tự động khởi tạo ngữ cảnh ngay khi bắt đầu bất kỳ phiên làm việc AI nào.`]}),`
`,c.jsx(n.h3,{id:`3-hỗ-trợ-gốc-giao-thức-model-context-protocol-mcp`,children:`3. Hỗ trợ gốc giao thức Model Context Protocol (MCP)`}),`
`,c.jsxs(n.p,{children:[`Cả hai script đều tự động tạo các bản kê tài nguyên `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` và `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`, cho phép các trợ lý AI hiện đại kết nối trực tiếp qua giao thức MCP.`]}),`
`,c.jsx(n.h2,{id:`hướng-dẫn-từng-bước-những-việc-cần-làm`,children:`Hướng dẫn từng bước (Những việc cần làm)`}),`
`,c.jsxs(n.h3,{id:`phần-1-tạo-kiểu-dữ-liệu-và-hồ-sơ-package-dxt-types`,children:[`Phần 1. Tạo kiểu dữ liệu và hồ sơ Package (`,c.jsx(n.code,{children:`dxt-types`}),`)`]}),`
`,c.jsx(n.h4,{id:`bước-11-chạy-lệnh-tạo-kiểu-trong-thư-mục-package`,children:`Bước 1.1. Chạy lệnh tạo kiểu trong thư mục Package`}),`
`,c.jsx(n.p,{children:`Sau khi thêm hoặc chỉnh sửa hàm, component hoặc interface, hãy thực hiện trong thư mục package:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(n.p,{children:`Script sẽ tự động thực hiện các thao tác sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Biên dịch các khai báo TypeScript vào một thư mục tạm thời riêng biệt.`}),`
`,c.jsxs(n.li,{children:[`Loại bỏ chi tiết cài đặt, các thuộc tính `,c.jsx(n.code,{children:`private`}),` và `,c.jsx(n.code,{children:`protected`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Tối ưu hóa chú thích JSDoc bằng AI, giữ lại các thẻ kiến trúc quan trọng (`,c.jsx(n.code,{children:`@example`}),`, `,c.jsx(n.code,{children:`@note`}),`, `,c.jsx(n.code,{children:`@warning`}),`, `,c.jsx(n.code,{children:`@remarks`}),`, `,c.jsx(n.code,{children:`@keywords`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Tạo tệp `,c.jsx(n.code,{children:`ai-types.md`}),` chứa đặc tả kiểu đã nén gọn.`]}),`
`,c.jsxs(n.li,{children:[`Tạo hồ sơ thư viện `,c.jsx(n.code,{children:`ai-description.md`}),` kèm khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` từ thư mục `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ghi tệp tài nguyên `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`DesignTypes: making AI types...
DesignTypes: AI types saved.
`})}),`
`,c.jsxs(n.h4,{id:`bước-12-lưu-nhanh-ngoại-tuyến-không-dùng-ai-dxt-types-save`,children:[`Bước 1.2. Lưu nhanh ngoại tuyến không dùng AI (`,c.jsx(n.code,{children:`dxt-types-save`}),`)`]}),`
`,c.jsx(n.p,{children:`Nếu cần tạo lại tệp kiểu từ bộ nhớ đệm có sẵn mà không cần gọi API AI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(n.h4,{id:`các-tùy-chọn-của-lệnh-dxt-types`,children:[`Các tùy chọn của lệnh `,c.jsx(n.code,{children:`dxt-types`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types [--prompts DIR] [--dir DIR] [--dist DIR]
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`)`]}),`: Đường dẫn tới thư mục quy tắc cục bộ (mặc định là `,c.jsx(n.code,{children:`ai-resources`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`)`]}),`: Thư mục tạm thời chứa các khai báo trung gian (mặc định là `,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`--dist`})}),`: Thư mục chứa các tệp JS/DTS đã biên dịch (mặc định là `,c.jsx(n.code,{children:`dist`}),`).`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`phần-2-hợp-nhất-lời-nhắc-toàn-cục-dxt-prompt`,children:[`Phần 2. Hợp nhất lời nhắc toàn cục (`,c.jsx(n.code,{children:`dxt-prompt`}),`)`]}),`
`,c.jsx(n.h4,{id:`bước-21-chạy-lệnh-tạo-lời-nhắc-hệ-thống`,children:`Bước 2.1. Chạy lệnh tạo lời nhắc hệ thống`}),`
`,c.jsxs(n.p,{children:[`Tại thư mục gốc monorepo, hãy chạy `,c.jsx(n.code,{children:`dxt-prompt`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsx(n.p,{children:`Script sẽ tiến hành xây dựng ngữ cảnh toàn cục:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Quét đệ quy các thư mục module đã cấu hình (`,c.jsx(n.code,{children:`packages/*`}),`, `,c.jsx(n.code,{children:`node_modules/@dxtmisha/*`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Thu thập mô tả package (`,c.jsx(n.code,{children:`ai-description.md`}),`), hướng dẫn (`,c.jsx(n.code,{children:`ai-doc.md`}),`), liên kết kiểu (`,c.jsx(n.code,{children:`ai-types.md`}),`) và ảnh chụp (`,c.jsx(n.code,{children:`ai-screenshot/`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Kết hợp vai trò hệ thống, nguyên tắc AI Code Promise (`,c.jsx(n.code,{children:`aiCodeGlobalPrompt`}),`) và tiêu chuẩn Vue Style Guide (`,c.jsx(n.code,{children:`aiCodeVuePrompt`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Nhúng các chỉ thị ưu tiên cao từ `,c.jsx(n.code,{children:`ai-instruction.md`}),` (nếu có).`]}),`
`,c.jsxs(n.li,{children:[`Thêm danh sách kiểm tra tự đánh giá bắt buộc (`,c.jsx(n.code,{children:`Self-Audit`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Lưu tệp kết quả `,c.jsx(n.code,{children:`ai-prompt.md`}),` tại thư mục gốc dự án.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Generating AI prompt...
end
`})}),`
`,c.jsx(n.h4,{id:`bước-22-tạo-kèm-danh-mục-tài-nguyên-mcp-hợp-nhất`,children:`Bước 2.2. Tạo kèm danh mục tài nguyên MCP hợp nhất`}),`
`,c.jsxs(n.p,{children:[`Để tự động tạo bản kê tài nguyên `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`, thêm tùy chọn `,c.jsx(n.code,{children:`--mcp`}),` (`,c.jsx(n.code,{children:`-m`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsx(n.h2,{id:`cấu-trúc-bên-trong-của-các-công-cụ`,children:`Cấu trúc bên trong của các công cụ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Bộ sinh kiểu dữ liệu (`,c.jsx(n.code,{children:`DesignTypes`}),`)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesBuild`}),` — Quản lý biên dịch tạm thời các khai báo TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesMake`}),` — Làm sạch AST khai báo và loại bỏ thực thể private.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesAi`}),` — Tương tác với mô hình ngôn ngữ để chuẩn hóa JSDoc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesPrompts`}),` — Lưu bộ nhớ đệm và phân tích quy tắc từ `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesDescription`}),` — Tổng hợp mô tả kỹ thuật trong `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesMcp`}),` — Đăng ký tài nguyên có kiểu MIME trong `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Bộ tổng hợp lời nhắc (`,c.jsx(n.code,{children:`LibraryAiPrompt`}),`)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiPromptItem`}),` — Quét từng package riêng lẻ và thu thập metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiMcp`}),` — Tổng hợp danh mục tài nguyên toàn cục `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiWiki`}),` — Đồng bộ hóa cấu trúc tài liệu MDX.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ưu-điểm-so-với-quản-lý-ngữ-cảnh-thủ-công`,children:`Ưu điểm so với quản lý ngữ cảnh thủ công`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ tự động`}),`: Ngữ cảnh AI luôn khớp chính xác 100% với mã nguồn thực tế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiết kiệm tới 80% token`}),`: Việc làm sạch kiểu và tải lười theo trigger ngăn ngừa tràn bộ nhớ ngữ cảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Độc lập với công cụ`}),`: Tệp `,c.jsx(n.code,{children:`ai-prompt.md`}),` hoạt động đồng nhất trên Antigravity, Cursor, Windsurf, Claude Code và GitHub Copilot.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};