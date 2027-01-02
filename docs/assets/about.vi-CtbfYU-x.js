import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/# Giới thiệu`}),`
`,c.jsx(t.h1,{id:`dxtmishaai`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`@dxtmisha/ai`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` là thư viện TypeScript dạng mô-đun để làm việc với các mô hình AI trên nền `,c.jsx(t.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(t.code,{children:`ai`}),`). Thư viện cung cấp API thống nhất cho yêu cầu đơn lẻ, trò chuyện nhiều lượt (chat), đầu ra JSON có cấu trúc, gọi công cụ (tools), tệp đính kèm đa phương thức, nhà cung cấp CLI/Agent cục bộ và proxy máy chủ an toàn cho trình duyệt.`]}),`
`,c.jsx(t.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsxs(t.p,{children:[`Cài đặt gói lõi cùng `,c.jsx(t.code,{children:`ai`}),` và chỉ những SDK nhà cung cấp mà bạn thực sự sử dụng:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/ai ai
`})}),`
`,c.jsx(t.p,{children:`Các SDK nhà cung cấp tùy chọn:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`# Nhà cung cấp API đám mây
npm i @ai-sdk/openai
npm i @ai-sdk/anthropic
npm i @ai-sdk/google
npm i @ai-sdk/xai

# Claude Agent SDK (Node.js)
npm i @anthropic-ai/claude-agent-sdk

# Tích hợp design.config.json tùy chọn (Node.js, qua @dxtmisha/ai/config)
npm i @dxtmisha/config
`})}),`
`,c.jsx(t.h2,{id:`tại-sao-nên-dùng-thư-viện-này`,children:`Tại sao nên dùng thư viện này?`}),`
`,c.jsx(t.p,{children:`Làm việc trực tiếp với nhiều nhà cung cấp LLM thường lặp lại nhiều mã nguồn: chuyển đổi SDK, chuẩn hóa thống kê token, quản lý lịch sử hội thoại, xử lý xung đột luồng đồng thời, nén hình ảnh hoặc ẩn khóa API phía sau backend proxy.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` đóng gói toàn bộ các tác vụ này thành các lớp có kiểu dữ liệu chặt chẽ, nạp lười SDK và tối ưu tree-shaking.`]}),`
`,c.jsx(t.h2,{id:`có-gì-bên-trong`,children:`Có gì bên trong?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Yêu cầu đơn lẻ (`,c.jsx(t.code,{children:`AiSingle`}),`)`]}),` — tạo văn bản, phát luồng (streaming), đầu ra JSON theo lược đồ (`,c.jsx(t.code,{children:`Output.object()`}),`), gọi công cụ, ghép ngữ cảnh và tự động nén hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Trò chuyện nhiều lượt (`,c.jsx(t.code,{children:`AiChat`}),`)`]}),` — quản lý lịch sử hội thoại, giới hạn độ dài lịch sử, phát luồng từng lượt, hủy yêu cầu và chính sách đồng thời (`,c.jsx(t.code,{children:`reject`}),`, `,c.jsx(t.code,{children:`queue`}),`, `,c.jsx(t.code,{children:`abort-previous`}),`, `,c.jsx(t.code,{children:`allow`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bộ đăng ký nhà cung cấp nạp lười (`,c.jsx(t.code,{children:`AiProviders`}),`)`]}),` — chỉ đăng ký các nhà cung cấp cần thiết kèm bộ nhớ đệm LRU cho các client đã khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhà cung cấp API đám mây`}),` — OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Groq, OpenRouter, Qwen (DashScope), xAI (Grok) và Z.ai (GLM) với biến môi trường khóa API tách biệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhà cung cấp CLI & Agent cục bộ (Node.js)`}),` — tích hợp công cụ CLI (`,c.jsx(t.code,{children:`agy`}),`, `,c.jsx(t.code,{children:`claude`}),`, `,c.jsx(t.code,{children:`codex`}),`, `,c.jsx(t.code,{children:`copilot`}),`, `,c.jsx(t.code,{children:`agent`}),`, `,c.jsx(t.code,{children:`gemini`}),`, `,c.jsx(t.code,{children:`opencode`}),`, `,c.jsx(t.code,{children:`qwen`}),`) và `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` theo chuẩn `,c.jsx(t.code,{children:`LanguageModel`}),` v4 của Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Proxy an toàn cho trình duyệt (`,c.jsx(t.code,{children:`AiEndpoint`}),` / `,c.jsx(t.code,{children:`aiProviderEndpoint`}),`)`]}),` — chuyển tiếp yêu cầu của `,c.jsx(t.code,{children:`AiSingle`}),` và `,c.jsx(t.code,{children:`AiChat`}),` qua điểm cuối JSON/SSE `,c.jsx(t.code,{children:`/api/chat`}),` của riêng bạn để khóa API không bao giờ lộ ra trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Điểm vào cấu hình (`,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`)`]}),` — điểm vào riêng cho Node xuất `,c.jsx(t.code,{children:`createAiByConfig()`}),` để khởi tạo `,c.jsx(t.code,{children:`AiSingle`}),` từ `,c.jsx(t.code,{children:`design.config.json`}),` mà không kéo `,c.jsx(t.code,{children:`node:fs`}),` vào gói trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nguyên-tắc`,children:`Nguyên tắc`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không phụ thuộc nhà cung cấp`}),` — chuyển đổi giữa OpenAI, Claude, Gemini, API tương thích OpenAI, CLI cục bộ hoặc backend tùy chỉnh mà không cần sửa logic nghiệp vụ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`TypeScript chặt chẽ`}),` — định kiểu đầy đủ cho cấu hình, sự kiện luồng, đầu ra có cấu trúc, công cụ và token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn cho SSR và trình duyệt`}),` — các client cốt lõi (`,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiChat`}),`, `,c.jsx(t.code,{children:`AiEndpoint`}),`) hoạt động tốt trên trình duyệt, Edge và Node.js SSR mà không rò rỉ trạng thái giữa các yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nạp lười SDK`}),` — các gói SDK chỉ được nhập động khi thực sự được gọi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};