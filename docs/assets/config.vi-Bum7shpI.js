import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/2. AI/10. Cấu hình (design.config.json)`}),`
`,c.jsx(n.h1,{id:`cấu-hình-designconfigjson-cho-ai--tạo-kiểu-dữ-liệu`,children:`Cấu hình design.config.json cho AI & Tạo kiểu dữ liệu`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`design.config.json`}),` là trung tâm điều khiển tập trung để quản lý các tham số tạo tài liệu AI, biên dịch khai báo kiểu TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`), quét mã nguồn và kết nối các mô hình ngôn ngữ.`]}),`
`,c.jsxs(n.p,{children:[`Tệp cấu hình được đặt ở thư mục gốc của monorepo hoặc thư mục gốc của từng package. Các package có thể ghi đè cài đặt cơ sở và kế thừa thông qua cơ chế `,c.jsx(n.code,{children:`"extends"`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-cấu-hình-tối-thiểu-cho-ai`,children:`Ví dụ cấu hình tối thiểu cho AI`}),`
`,c.jsxs(n.p,{children:[`Để bộ sinh `,c.jsx(n.code,{children:`dxt-types`}),` và bộ tổng hợp lời nhắc `,c.jsx(n.code,{children:`dxt-prompt`}),` hoạt động, chỉ cần chỉ định thông tin nhà cung cấp AI:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(n.h2,{id:`ví-dụ-cấu-hình-đầy-đủ-cho-dts--kiểu-ai`,children:`Ví dụ cấu hình đầy đủ cho .d.ts & Kiểu AI`}),`
`,c.jsx(n.p,{children:`Dưới đây là ví dụ cấu hình đầy đủ bao gồm toàn bộ các tham số kiểm soát quá trình biên dịch khai báo và xây dựng ngữ cảnh AI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "extends": "../../design.config.json",
  "packagePrefix": "@dxtmisha",
  "typesPaths": [
    "src"
  ],
  "typesMatch": [
    "Button",
    "Input"
  ],
  "typesExclude": [
    "\\\\.wiki\\\\.(d\\\\.)?ts$",
    "wiki/",
    "library/"
  ],
  "typesWithoutVue": false,
  "typesDir": "ai-types-temp",
  "distDir": "dist",
  "aiResourcesDir": "ai-resources",
  "promptScanDepth": 6,
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  },
  "aiTypesConcurrency": 8
}
`})}),`
`,c.jsx(n.h2,{id:`giải-thích-các-thuộc-tính-cho-ai--tạo-kiểu-dữ-liệu`,children:`Giải thích các thuộc tính cho AI & Tạo kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`1-cài-đặt-kết-nối-nhà-cung-cấp-ai`,children:`1. Cài đặt kết nối nhà cung cấp AI`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiType`})}),` (`,c.jsx(n.code,{children:`string`}),`, mặc định: `,c.jsx(n.code,{children:`'gemini'`}),`) — Nhà cung cấp trí tuệ nhân tạo để tối ưu hóa JSDoc và tạo mô tả (xem phần `,c.jsx(n.em,{children:`«11. Các nhà cung cấp AI được hỗ trợ»`}),` để biết chi tiết). Hỗ trợ:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gemini`}),` — Google Gemini API chính thức (qua `,c.jsx(n.code,{children:`@google/genai`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gemini-cli`}),` — Gọi qua giao diện dòng lệnh Gemini CLI cục bộ (`,c.jsx(n.code,{children:`gemini`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`antigravity-cli`}),` — Gọi qua giao diện dòng lệnh Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude`}),` — Anthropic Claude API chính thức (qua `,c.jsx(n.code,{children:`@anthropic-ai/sdk`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude-cli`}),` — Gọi qua công cụ dòng lệnh Claude Code CLI (`,c.jsx(n.code,{children:`claude`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude-agent`}),` — Chế độ tác tử tự trị qua Anthropic Claude Agent SDK (`,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`openai`}),` — Các mô hình OpenAI (GPT-4o, GPT-4o-mini và các endpoint tương thích).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`zai`}),` — Các mô hình xAI Grok (qua `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` và Vercel AI SDK).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiModel`})}),` (`,c.jsx(n.code,{children:`string`}),`) — Định danh chính xác của mô hình AI (ví dụ: `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gpt-4o`}),`, `,c.jsx(n.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(n.code,{children:`grok-4.5`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiKey`})}),` (`,c.jsx(n.code,{children:`string`}),`) — Khóa API để xác thực với nhà cung cấp đã chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiConfig`})}),` (`,c.jsx(n.code,{children:`object`}),`) — Đối tượng tùy chỉnh nâng cao (ví dụ: nhiệt độ tạo `,c.jsx(n.code,{children:`temperature: 0.2`}),`, giới hạn token, tiêu đề tùy chỉnh).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiTypesConcurrency`})}),` (`,c.jsx(n.code,{children:`number`}),`, mặc định: `,c.jsx(n.code,{children:`8`}),`) — Số lượng tệp định nghĩa kiểu tối đa được AI xử lý đồng thời trong quá trình chạy `,c.jsx(n.code,{children:`dxt-types`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-tham-số-quét-và-biên-dịch-dts`,children:`2. Tham số quét và biên dịch .d.ts`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesPaths`})}),` (`,c.jsx(n.code,{children:`string[]`}),`, mặc định: `,c.jsx(n.code,{children:`['src']`}),`) — Mảng đường dẫn thư mục mã nguồn được quét để trích xuất khai báo TypeScript.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesMatch`})}),` (`,c.jsx(n.code,{children:`string | string[]`}),`) — Chuỗi mẫu hoặc biểu thức chính quy để lọc và chỉ đưa vào các component hoặc tệp cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesExclude`})}),` (`,c.jsx(n.code,{children:`string | string[]`}),`) — Mảng biểu thức chính quy hoặc đường dẫn loại trừ tệp phụ trợ, tiện ích kiểm thử và wiki nội bộ khỏi phân tích kiểu (ví dụ: `,c.jsx(n.code,{children:`["\\\\.wiki\\\\.(d\\\\.)?ts$", "wiki/", "library/"]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesWithoutVue`})}),` (`,c.jsx(n.code,{children:`boolean`}),`, mặc định: `,c.jsx(n.code,{children:`false`}),`) — Chuyển đổi chế độ biên dịch. Đặt thành `,c.jsx(n.code,{children:`true`}),` cho các package thuần TypeScript/JavaScript không có component `,c.jsx(n.code,{children:`.vue`}),` để bỏ qua `,c.jsx(n.code,{children:`vue-tsc`}),` và sử dụng `,c.jsx(n.code,{children:`tsc`}),` tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, mặc định: `,c.jsx(n.code,{children:`'ai-types-temp'`}),`) — Tên thư mục tạm nơi `,c.jsx(n.code,{children:`dxt-types`}),` trích xuất tệp `,c.jsx(n.code,{children:`.d.ts`}),` thô trước khi lọc AST và loại bỏ thuộc tính private.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`distDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, mặc định: `,c.jsx(n.code,{children:`'dist'`}),`) — Thư mục chứa bundle đã build, được bộ tạo sử dụng để đối chiếu chữ ký export.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-tích-hợp-vào-lời-nhắc-hệ-thống`,children:`3. Tích hợp vào lời nhắc hệ thống`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiResourcesDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, mặc định: `,c.jsx(n.code,{children:`'ai-resources'`}),`) — Thư mục chứa hướng dẫn chuyên sâu. `,c.jsx(n.code,{children:`dxt-types`}),` quét thư mục này và điền vào khối `,c.jsx(n.code,{children:`## Mandatory Rules`}),` trong `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`promptScanDepth`})}),` (`,c.jsx(n.code,{children:`number`}),`, mặc định: `,c.jsx(n.code,{children:`6`}),`) — Độ sâu quét đệ quy tối đa khi tìm kiếm package và tổng hợp `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`packagePrefix`})}),` (`,c.jsx(n.code,{children:`string`}),`) — Tiền tố scope của monorepo (ví dụ: `,c.jsx(n.code,{children:`@dxtmisha`}),` hoặc `,c.jsx(n.code,{children:`@my-org`}),`) dùng để định dạng đường dẫn import trong prompt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kế-thừa-và-bảo-mật-khóa-api-cục-bộ-local`,children:`Kế thừa và Bảo mật Khóa API cục bộ (.local)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa (`,c.jsx(n.code,{children:`extends`}),`):`]}),`
Trong monorepo, cấu hình cơ sở nằm ở thư mục gốc, các package trong `,c.jsx(n.code,{children:`packages/*`}),` kế thừa qua `,c.jsx(n.code,{children:`"extends": "../../design.config.json"`}),`, chỉ ghi đè các tham số đặc thù của mình (`,c.jsx(n.code,{children:`typesWithoutVue`}),`, `,c.jsx(n.code,{children:`typesPaths`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Khóa cục bộ (`,c.jsx(n.code,{children:`design.config.local.json`}),`):`]}),`
Để tránh commit API key cá nhân (`,c.jsx(n.code,{children:`aiKey`}),`) lên Git, hãy tạo tệp `,c.jsx(n.code,{children:`design.config.local.json`}),` cạnh tệp cấu hình chính. Các script sẽ tự động ghi đè thuộc tính cục bộ lên cấu hình cơ sở. Đảm bảo `,c.jsx(n.code,{children:`*.local.json`}),` đã có trong `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};