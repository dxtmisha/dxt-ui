import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/5. Tạo tài liệu`}),`
`,c.jsx(n.h1,{id:`tạo-tài-liệu-và-định-nghĩa-kiểu-dxt-types`,children:`Tạo tài liệu và định nghĩa kiểu (dxt-types)`}),`
`,c.jsxs(n.p,{children:[`Lệnh `,c.jsx(n.code,{children:`dxt-types`}),` cùng class cốt lõi `,c.jsx(n.code,{children:`DesignTypes`}),` chịu trách nhiệm biên dịch, làm sạch, nén token và tạo ra bộ đầy đủ các tệp tài liệu AI cho bất kỳ package nào trong monorepo.`]}),`
`,c.jsxs(n.p,{children:[`Công cụ chuyển đổi các tệp khai báo TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`) đồ sộ thành tài liệu tra cứu kiểu `,c.jsx(n.code,{children:`ai-types.md`}),` cực kỳ gọn nhẹ, tạo hồ sơ kiến trúc `,c.jsx(n.code,{children:`ai-description.md`}),` và đăng ký tài nguyên cho giao thức MCP.`]}),`
`,c.jsx(n.h2,{id:`quy-trình-kỹ-thuật-tạo-tài-liệu`,children:`Quy trình kỹ thuật tạo tài liệu`}),`
`,c.jsx(n.p,{children:`Quá trình sinh tài liệu được chia thành các giai đoạn rõ ràng:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`1. Biên dịch khai báo (`,c.jsx(n.code,{children:`DesignTypesBuild`}),`)`]}),`
Script biên dịch dự án và xuất các tệp `,c.jsx(n.code,{children:`.d.ts`}),` vào một thư mục tạm thời riêng biệt (ví dụ: `,c.jsx(n.code,{children:`ai-types-temp/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`2. Lọc và làm sạch cấu trúc (`,c.jsx(n.code,{children:`DesignTypesMake`}),`)`]}),`
Tự động loại bỏ toàn bộ phần thân hàm cài đặt, các thuộc tính và phương thức private (`,c.jsx(n.code,{children:`private`}),`) cũng như protected (`,c.jsx(n.code,{children:`protected`}),`), chỉ giữ lại giao diện công khai (API).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`3. Tối ưu hóa thông minh bằng AI (`,c.jsx(n.code,{children:`DesignTypesAi`}),`)`]}),`
Mô hình AI phân tích kiểu dữ liệu và mã JavaScript tương ứng, loại bỏ các chi tiết thừa và chuẩn hóa chú thích JSDoc ngắn gọn bằng tiếng Anh, tạo ra tệp `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`4. Xử lý tài nguyên cục bộ (`,c.jsx(n.code,{children:`DesignTypesPrompts`}),`)`]}),`
Script quét thư mục `,c.jsx(n.code,{children:`ai-resources/`}),` của package, tổng hợp tiêu đề và nội dung quy tắc của các tài liệu chuyên đề.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`5. Tạo hồ sơ Package (`,c.jsx(n.code,{children:`DesignTypesDescription`}),`)`]}),`
Hình thành tệp `,c.jsx(n.code,{children:`ai-description.md`}),` chứa định nghĩa mục đích kỹ thuật, điều kiện trigger nghiên cứu và danh sách `,c.jsx(n.code,{children:`## Mandatory Rules`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`6. Đăng ký tài nguyên MCP (`,c.jsx(n.code,{children:`DesignTypesMcp`}),`)`]}),`
Tạo tệp `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` chứa khai báo URI của tất cả các kiểu, mô tả, ảnh chụp và lời nhắc của package cho các client MCP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`7. Dọn dẹp tệp tạm thời`}),`
Thư mục tạm thời dùng trong quá trình biên dịch được tự động xóa bỏ sau khi hoàn thành.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểm-soát-tạo-tài-liệu-thông-qua-thẻ-jsdoc`,children:`Kiểm soát tạo tài liệu thông qua thẻ JSDoc`}),`
`,c.jsxs(n.p,{children:[`Bộ lọc tự động loại bỏ các chú thích hiển nhiên, nhưng `,c.jsx(n.strong,{children:`đảm bảo giữ lại và chuyển giao`}),` các thẻ kiến trúc đặc biệt vào `,c.jsx(n.code,{children:`ai-types.md`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@example`}),` (Ví dụ sử dụng)`]}),` — Minh họa cho AI cách thức chuẩn mực để gọi phương thức, dịch vụ hoặc component.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@note`}),` (Ghi chú kiến trúc)`]}),` — Ghi lại tác dụng phụ, quy tắc khởi tạo và vòng đời hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@warning`}),` (Cảnh báo và giới hạn)`]}),` — Nhấn mạnh các giới hạn nghiêm ngặt (ví dụ: «chỉ chạy trên trình duyệt / DOM» hoặc «không gọi trong template»).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@remarks`}),` (Chú thích mở rộng)`]}),` — Diễn giải chi tiết về mặt kỹ thuật cho các đoạn logic phức tạp.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@keywords`}),` (Thẻ tìm kiếm)`]}),` — Từ khóa và từ đồng nghĩa giúp AI tìm nhanh interface hoặc hàm cần thiết qua tính năng tìm kiếm văn bản mà không phải quét toàn bộ tệp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-của-tệp-ai-descriptionmd`,children:`Cấu trúc của tệp ai-description.md`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`ai-description.md`}),` đóng vai trò là bản tóm tắt của package cho lời nhắc toàn cục:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Description`}),` — 1-2 câu ngắn gọn nêu bật vai trò kỹ thuật của thư viện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Triggers for Studying ai-types.md`}),` — Danh sách rõ ràng các tình huống mà AI bắt buộc phải đọc `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Capabilities`}),` — Danh sách các nhóm tính năng cốt lõi (mỗi mục từ 1-3 từ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Rules`}),` — Danh mục quy tắc từ `,c.jsx(n.code,{children:`ai-resources/`}),` kèm trigger ngắn gọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-chế-độ-chạy`,children:`Các chế độ chạy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tạo chuẩn có dùng AI:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(n.p,{children:`Thực hiện biên dịch đầy đủ và gọi API AI để nén văn bản và tạo mô tả tối ưu nhất.`}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Lưu nhanh ngoại tuyến không dùng AI (`,c.jsx(n.code,{children:`dxt-types-save`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsx(n.p,{children:`Chế độ nhanh ghép các kiểu đã lưu trong bộ nhớ đệm và cập nhật tài nguyên MCP mà không cần gọi API mạng ra ngoài.`}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};