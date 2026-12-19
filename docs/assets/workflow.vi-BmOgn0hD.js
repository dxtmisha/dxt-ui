import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/4. Toàn bộ quy trình làm việc`}),`
`,c.jsx(n.h1,{id:`toàn-bộ-quy-trình-làm-việc-aidd-workflow`,children:`Toàn bộ quy trình làm việc (AIDD Workflow)`}),`
`,c.jsxs(n.p,{children:[`Để duy trì hệ sinh thái AI-Driven Development (AIDD) luôn đồng bộ và đạt hiệu quả cao nhất khi phát triển hoặc bảo trì các package trong thư viện `,c.jsx(n.code,{children:`dxt-ui`}),`, lập trình viên tuân theo chu trình kỹ thuật chuẩn hóa sau đây.`]}),`
`,c.jsx(n.h2,{id:`bước-1-phát-triển-mã-nguồn`,children:`Bước 1: Phát triển mã nguồn`}),`
`,c.jsx(n.p,{children:`Quá trình lập trình chuẩn về logic, component và tiện ích trong monorepo:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Xây dựng component Vue 3 bắt buộc dùng `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Tách biệt logic nghiệp vụ và quản lý trạng thái vào các Composable (`,c.jsx(n.code,{children:`executeUseGlobal`}),`, `,c.jsx(n.code,{children:`executeUseLocal`}),`, `,c.jsx(n.code,{children:`executeUseProvide`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Áp dụng các token và mixin SCSS từ `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` mà không dùng inline style hoặc media query tùy tiện.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`bước-2-tài-liệu-hóa-mã-nguồn-tsdoc--jsdoc`,children:`Bước 2: Tài liệu hóa mã nguồn (TSDoc / JSDoc)`}),`
`,c.jsx(n.p,{children:`Chuẩn bị API công khai để phục vụ phân tích tự động và sinh metadata cho AI:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mô tả JSDoc`}),` — Viết tài liệu cho các class, phương thức, hàm, thuộc tính và interface theo tiêu chuẩn song ngữ (English / Russian).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thẻ đặc biệt`}),` — Sử dụng các thẻ được bộ sinh mã đảm bảo giữ lại trong `,c.jsx(n.code,{children:`ai-types.md`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@example`}),` — Ví dụ mẫu chuẩn về cách gọi phương thức hoặc component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@note`}),` — Lưu ý kiến trúc, quy tắc khởi tạo và tác dụng phụ (side effects).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@warning`}),` — Ràng buộc môi trường thực thi (ví dụ: an toàn SSR hoặc chỉ chạy trên DOM).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@remarks`}),` — Giải thích kỹ thuật mở rộng cho logic phức tạp.
`,c.jsxs(n.em,{children:[`(Thẻ tìm kiếm `,c.jsx(n.code,{children:`@keywords`}),` không cần viết thủ công — bộ sinh `,c.jsx(n.code,{children:`dxt-types`}),` sẽ tự động tạo qua AI ở Bước 3).`]})]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
 * Executes a localized HTTP request with automatic session token binding and error center routing.
 *
 * Выполняет локализованный HTTP-запрос с автоматической привязкой токена сессии и маршрутизацией через центр ошибок.
 * @example
 * const data = await apiRequest.get('/user/profile')
 *
 * @note Automatically attaches Bearer authorization headers when session token is active.
 * @warning Do not call directly in component templates; use executeUseLocal service wrappers.
 * @param url request endpoint url / url адрес эндпоинта запроса
 * @param options request configuration / конфигурация запроса
 * @returns parsed response data / распарсенные данные ответа
 */
export async function fetchApi<T>(url: string, options?: RequestOptions): Promise<T> {
  // ...
}
`})}),`
`,c.jsx(n.h2,{id:`bước-3-tạo-định-nghĩa-kiểu-và-mô-tả-package`,children:`Bước 3: Tạo định nghĩa kiểu và mô tả Package`}),`
`,c.jsx(n.p,{children:`Sau khi hoàn tất viết mã, chạy công cụ tạo định nghĩa kiểu và metadata trong thư mục package:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(n.p,{children:`Lệnh sẽ tự động:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Biên dịch các tệp khai báo `,c.jsx(n.code,{children:`.d.ts`}),` vào thư mục tạm thời.`]}),`
`,c.jsx(n.li,{children:`Lọc bỏ các thuộc tính private và protected.`}),`
`,c.jsxs(n.li,{children:[`Tạo tệp `,c.jsx(n.code,{children:`ai-types.md`}),` gọn gàng với các chữ ký tối ưu hóa và thẻ `,c.jsx(n.code,{children:`@keywords`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Tạo tệp `,c.jsx(n.code,{children:`ai-description.md`}),` chứa mục đích của package, trigger nghiên cứu và khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` từ thư mục `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Cập nhật định nghĩa tài nguyên MCP trong `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`bước-4-chụp-ngữ-cảnh-trực-quan-tùy-chọn-cho-ui`,children:`Bước 4: Chụp ngữ cảnh trực quan (Tùy chọn cho UI)`}),`
`,c.jsxs(n.p,{children:[`Đối với các thư viện component giao diện (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`) hoặc module trực quan, tiến hành chụp trạng thái giao diện:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsxs(n.p,{children:[`Công cụ sẽ tự động khởi động máy chủ dev cục bộ, kết nối qua trình duyệt headless, chụp ảnh màn hình độ phân giải cao (`,c.jsx(n.code,{children:`ai-screenshot/*.webp`}),`), đồng thời xuất cây DOM (`,c.jsx(n.code,{children:`screenshot-code.html`}),`) và CSS đã tính toán (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`).`]}),`
`,c.jsx(n.h2,{id:`bước-5-tổng-hợp-lời-nhắc-toàn-cục`,children:`Bước 5: Tổng hợp lời nhắc toàn cục`}),`
`,c.jsx(n.p,{children:`Để đồng bộ tất cả các thay đổi vào tệp lời nhắc gốc của hệ thống, chạy lệnh tại thư mục gốc monorepo:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(n.p,{children:[`Script `,c.jsx(n.code,{children:`dxt-prompt`}),` sẽ tập hợp metadata từ tất cả các package và dependency đã cập nhật, ghi đè lại `,c.jsx(n.code,{children:`ai-prompt.md`}),` và `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`bước-6-giao-việc-cho-ai-và-lưu-giữ-kinh-nghiệm`,children:`Bước 6: Giao việc cho AI và lưu giữ kinh nghiệm`}),`
`,c.jsx(n.p,{children:`Khi tương tác với trợ lý AI:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`AI đọc `,c.jsx(n.code,{children:`ai-prompt.md`}),` và `,c.jsx(n.code,{children:`ai-types.md`}),` đã cập nhật để tạo ra mã nguồn chính xác, không bị ảo giác.`]}),`
`,c.jsxs(n.li,{children:[`Nếu phát hiện các lưu ý hoặc bài học kiến trúc mới, sử dụng lệnh `,c.jsx(n.strong,{children:`«Запомни»`}),` / `,c.jsx(n.strong,{children:`«Remember»`}),` để AI ghi lại vào `,c.jsx(n.code,{children:`ai-memory.md`}),` của package cho các phiên làm việc sau.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};