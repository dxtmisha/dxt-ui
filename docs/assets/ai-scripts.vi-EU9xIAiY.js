import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/2. Tạo định nghĩa kiểu và lời nhắc AI`}),`
`,c.jsx(t.h1,{id:`tạo-định-nghĩa-kiểu-và-lời-nhắc-ai`,children:`Tạo định nghĩa kiểu và lời nhắc AI`}),`
`,c.jsxs(t.p,{children:[`Trong hệ sinh thái `,c.jsx(t.strong,{children:`DXT UI`}),`, quá trình chuẩn bị ngữ cảnh máy có thể đọc được và đào tạo các trợ lý AI lập trình được tự động hóa hoàn toàn thông qua hai lệnh CLI bổ trợ lẫn nhau: `,c.jsx(t.code,{children:`dxt-types`}),` (`,c.jsx(t.code,{children:`design-types.ts`}),`) và `,c.jsx(t.code,{children:`dxt-prompt`}),` (`,c.jsx(t.code,{children:`design-prompt.ts`}),`).`]}),`
`,c.jsx(t.p,{children:`Các công cụ này giúp giải phóng lập trình viên khỏi gánh nặng sao chép tài liệu thủ công, tạo ra các hợp đồng mã nguồn có kiểu chặt chẽ, tối ưu hóa token và hợp nhất các quy tắc hệ thống.`}),`
`,c.jsx(t.h2,{id:`ưu-điểm-vượt-trội-của-tự-động-hóa`,children:`Ưu điểm vượt trội của tự động hóa`}),`
`,c.jsx(t.h3,{id:`1-không-ảo-giác-nhờ-hợp-đồng-kiểu-chuẩn-xác-zero-hallucinations`,children:`1. Không ảo giác nhờ hợp đồng kiểu chuẩn xác (Zero Hallucinations)`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-types`}),` trích xuất các tệp khai báo TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`), loại bỏ hoàn toàn các thuộc tính private và chi tiết cài đặt bên trong, chỉ giữ lại API công khai. Trợ lý AI chỉ dựa vào các export thực tế của thư viện.`]}),`
`,c.jsx(t.h3,{id:`2-nguồn-chân-lý-duy-nhất-single-source-of-truth`,children:`2. Nguồn chân lý duy nhất (Single Source of Truth)`}),`
`,c.jsxs(t.p,{children:[`Lệnh `,c.jsx(t.code,{children:`dxt-prompt`}),` quét đệ quy các package nội bộ và dependency trong `,c.jsx(t.code,{children:`node_modules`}),`, tổng hợp metadata và tạo tệp `,c.jsx(t.code,{children:`ai-prompt.md`}),` tại thư mục gốc monorepo, tự động khởi tạo ngữ cảnh ngay khi bắt đầu bất kỳ phiên làm việc AI nào.`]}),`
`,c.jsx(t.h3,{id:`3-hỗ-trợ-gốc-giao-thức-model-context-protocol-mcp`,children:`3. Hỗ trợ gốc giao thức Model Context Protocol (MCP)`}),`
`,c.jsxs(t.p,{children:[`Cả hai script đều tự động tạo các bản kê tài nguyên `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` và `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`, cho phép các trợ lý AI hiện đại kết nối trực tiếp qua giao thức MCP.`]}),`
`,c.jsx(t.h2,{id:`hướng-dẫn-từng-bước-những-việc-cần-làm`,children:`Hướng dẫn từng bước (Những việc cần làm)`}),`
`,c.jsxs(t.h3,{id:`phần-1-tạo-kiểu-dữ-liệu-và-hồ-sơ-package-dxt-types`,children:[`Phần 1. Tạo kiểu dữ liệu và hồ sơ Package (`,c.jsx(t.code,{children:`dxt-types`}),`)`]}),`
`,c.jsx(t.h4,{id:`bước-11-chạy-lệnh-tạo-kiểu-trong-thư-mục-package`,children:`Bước 1.1. Chạy lệnh tạo kiểu trong thư mục Package`}),`
`,c.jsx(t.p,{children:`Sau khi thêm hoặc chỉnh sửa hàm, component hoặc interface, hãy thực hiện trong thư mục package:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(t.p,{children:`Script sẽ tự động thực hiện các thao tác sau:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Biên dịch các khai báo TypeScript vào một thư mục tạm thời riêng biệt.`}),`
`,c.jsxs(t.li,{children:[`Loại bỏ chi tiết cài đặt, các thuộc tính `,c.jsx(t.code,{children:`private`}),` và `,c.jsx(t.code,{children:`protected`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Tối ưu hóa chú thích JSDoc bằng AI, giữ lại các thẻ kiến trúc quan trọng (`,c.jsx(t.code,{children:`@example`}),`, `,c.jsx(t.code,{children:`@note`}),`, `,c.jsx(t.code,{children:`@warning`}),`, `,c.jsx(t.code,{children:`@remarks`}),`, `,c.jsx(t.code,{children:`@keywords`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Tạo tệp `,c.jsx(t.code,{children:`ai-types.md`}),` chứa đặc tả kiểu đã nén gọn.`]}),`
`,c.jsxs(t.li,{children:[`Tạo hồ sơ thư viện `,c.jsx(t.code,{children:`ai-description.md`}),` kèm khối `,c.jsx(t.code,{children:`## Mandatory Rules`}),` từ thư mục `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ghi tệp tài nguyên `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`DesignTypes: making AI types...
DesignTypes: AI types saved.
`})}),`
`,c.jsxs(t.h4,{id:`bước-12-lưu-nhanh-ngoại-tuyến-không-dùng-ai-dxt-types-save`,children:[`Bước 1.2. Lưu nhanh ngoại tuyến không dùng AI (`,c.jsx(t.code,{children:`dxt-types-save`}),`)`]}),`
`,c.jsx(t.p,{children:`Nếu cần tạo lại tệp kiểu từ bộ nhớ đệm có sẵn mà không cần gọi API AI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(t.h4,{id:`các-tùy-chọn-của-lệnh-dxt-types`,children:[`Các tùy chọn của lệnh `,c.jsx(t.code,{children:`dxt-types`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types [--prompts DIR] [--dir DIR] [--dist DIR]
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`)`]}),`: Đường dẫn tới thư mục quy tắc cục bộ (mặc định là `,c.jsx(t.code,{children:`ai-resources`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`)`]}),`: Thư mục tạm thời chứa các khai báo trung gian (mặc định là `,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`--dist`})}),`: Thư mục chứa các tệp JS/DTS đã biên dịch (mặc định là `,c.jsx(t.code,{children:`dist`}),`).`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`phần-2-hợp-nhất-lời-nhắc-toàn-cục-dxt-prompt`,children:[`Phần 2. Hợp nhất lời nhắc toàn cục (`,c.jsx(t.code,{children:`dxt-prompt`}),`)`]}),`
`,c.jsx(t.h4,{id:`bước-21-chạy-lệnh-tạo-lời-nhắc-hệ-thống`,children:`Bước 2.1. Chạy lệnh tạo lời nhắc hệ thống`}),`
`,c.jsxs(t.p,{children:[`Tại thư mục gốc monorepo, hãy chạy `,c.jsx(t.code,{children:`dxt-prompt`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsx(t.p,{children:`Script sẽ tiến hành xây dựng ngữ cảnh toàn cục:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Quét đệ quy các thư mục module đã cấu hình (`,c.jsx(t.code,{children:`packages/*`}),`, `,c.jsx(t.code,{children:`node_modules/@dxtmisha/*`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Thu thập mô tả package (`,c.jsx(t.code,{children:`ai-description.md`}),`), hướng dẫn (`,c.jsx(t.code,{children:`ai-doc.md`}),`), liên kết kiểu (`,c.jsx(t.code,{children:`ai-types.md`}),`) và ảnh chụp (`,c.jsx(t.code,{children:`ai-screenshot/`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Kết hợp vai trò hệ thống, nguyên tắc AI Code Promise (`,c.jsx(t.code,{children:`aiCodeGlobalPrompt`}),`) và tiêu chuẩn Vue Style Guide (`,c.jsx(t.code,{children:`aiCodeVuePrompt`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Nhúng các chỉ thị ưu tiên cao từ `,c.jsx(t.code,{children:`ai-instruction.md`}),` (nếu có).`]}),`
`,c.jsxs(t.li,{children:[`Thêm danh sách kiểm tra tự đánh giá bắt buộc (`,c.jsx(t.code,{children:`Self-Audit`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Lưu tệp kết quả `,c.jsx(t.code,{children:`ai-prompt.md`}),` tại thư mục gốc dự án.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Generating AI prompt...
end
`})}),`
`,c.jsx(t.h4,{id:`bước-22-tạo-kèm-danh-mục-tài-nguyên-mcp-hợp-nhất`,children:`Bước 2.2. Tạo kèm danh mục tài nguyên MCP hợp nhất`}),`
`,c.jsxs(t.p,{children:[`Để tự động tạo bản kê tài nguyên `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`, thêm tùy chọn `,c.jsx(t.code,{children:`--mcp`}),` (`,c.jsx(t.code,{children:`-m`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsx(t.h2,{id:`cấu-trúc-bên-trong-của-các-công-cụ`,children:`Cấu trúc bên trong của các công cụ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Bộ sinh kiểu dữ liệu (`,c.jsx(t.code,{children:`DesignTypes`}),`)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesBuild`}),` — Quản lý biên dịch tạm thời các khai báo TypeScript.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesMake`}),` — Làm sạch AST khai báo và loại bỏ thực thể private.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesAi`}),` — Tương tác với mô hình ngôn ngữ để chuẩn hóa JSDoc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesPrompts`}),` — Lưu bộ nhớ đệm và phân tích quy tắc từ `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesDescription`}),` — Tổng hợp mô tả kỹ thuật trong `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesMcp`}),` — Đăng ký tài nguyên có kiểu MIME trong `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Bộ tổng hợp lời nhắc (`,c.jsx(t.code,{children:`LibraryAiPrompt`}),`)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiPromptItem`}),` — Quét từng package riêng lẻ và thu thập metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiMcp`}),` — Tổng hợp danh mục tài nguyên toàn cục `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiWiki`}),` — Đồng bộ hóa cấu trúc tài liệu MDX.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ưu-điểm-so-với-quản-lý-ngữ-cảnh-thủ-công`,children:`Ưu điểm so với quản lý ngữ cảnh thủ công`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ tự động`}),`: Ngữ cảnh AI luôn khớp chính xác 100% với mã nguồn thực tế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiết kiệm tới 80% token`}),`: Việc làm sạch kiểu và tải lười theo trigger ngăn ngừa tràn bộ nhớ ngữ cảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Độc lập với công cụ`}),`: Tệp `,c.jsx(t.code,{children:`ai-prompt.md`}),` hoạt động đồng nhất trên Antigravity, Cursor, Windsurf, Claude Code và GitHub Copilot.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};