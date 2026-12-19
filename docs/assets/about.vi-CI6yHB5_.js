import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/# Giới thiệu`}),`
`,c.jsx(n.h1,{id:`dxtmishaai`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`@dxtmisha/ai`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` là thư viện TypeScript dạng mô-đun để làm việc với các mô hình AI trên nền `,c.jsx(n.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(n.code,{children:`ai`}),`). Thư viện cung cấp API thống nhất cho yêu cầu đơn lẻ, trò chuyện nhiều lượt (chat), đầu ra JSON có cấu trúc, gọi công cụ (tools), tệp đính kèm đa phương thức, nhà cung cấp CLI/Agent cục bộ và proxy máy chủ an toàn cho trình duyệt.`]}),`
`,c.jsx(n.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsxs(n.p,{children:[`Cài đặt gói lõi cùng `,c.jsx(n.code,{children:`ai`}),` và chỉ những SDK nhà cung cấp mà bạn thực sự sử dụng:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/ai ai
`})}),`
`,c.jsx(n.p,{children:`Các SDK nhà cung cấp tùy chọn:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`# Nhà cung cấp API đám mây
npm i @ai-sdk/openai
npm i @ai-sdk/anthropic
npm i @ai-sdk/google
npm i @ai-sdk/xai

# Claude Agent SDK (Node.js)
npm i @anthropic-ai/claude-agent-sdk

# Tích hợp design.config.json tùy chọn (Node.js, qua @dxtmisha/ai/config)
npm i @dxtmisha/config
`})}),`
`,c.jsx(n.h2,{id:`tại-sao-nên-dùng-thư-viện-này`,children:`Tại sao nên dùng thư viện này?`}),`
`,c.jsx(n.p,{children:`Làm việc trực tiếp với nhiều nhà cung cấp LLM thường lặp lại nhiều mã nguồn: chuyển đổi SDK, chuẩn hóa thống kê token, quản lý lịch sử hội thoại, xử lý xung đột luồng đồng thời, nén hình ảnh hoặc ẩn khóa API phía sau backend proxy.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` đóng gói toàn bộ các tác vụ này thành các lớp có kiểu dữ liệu chặt chẽ, nạp lười SDK và tối ưu tree-shaking.`]}),`
`,c.jsx(n.h2,{id:`có-gì-bên-trong`,children:`Có gì bên trong?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Yêu cầu đơn lẻ (`,c.jsx(n.code,{children:`AiSingle`}),`)`]}),` — tạo văn bản, phát luồng (streaming), đầu ra JSON theo lược đồ (`,c.jsx(n.code,{children:`Output.object()`}),`), gọi công cụ, ghép ngữ cảnh và tự động nén hình ảnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Trò chuyện nhiều lượt (`,c.jsx(n.code,{children:`AiChat`}),`)`]}),` — quản lý lịch sử hội thoại, giới hạn độ dài lịch sử, phát luồng từng lượt, hủy yêu cầu và chính sách đồng thời (`,c.jsx(n.code,{children:`reject`}),`, `,c.jsx(n.code,{children:`queue`}),`, `,c.jsx(n.code,{children:`abort-previous`}),`, `,c.jsx(n.code,{children:`allow`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bộ đăng ký nhà cung cấp nạp lười (`,c.jsx(n.code,{children:`AiProviders`}),`)`]}),` — chỉ đăng ký các nhà cung cấp cần thiết kèm bộ nhớ đệm LRU cho các client đã khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhà cung cấp API đám mây`}),` — OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Groq, OpenRouter, Qwen (DashScope), xAI (Grok) và Z.ai (GLM) với biến môi trường khóa API tách biệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhà cung cấp CLI & Agent cục bộ (Node.js)`}),` — tích hợp công cụ CLI (`,c.jsx(n.code,{children:`agy`}),`, `,c.jsx(n.code,{children:`claude`}),`, `,c.jsx(n.code,{children:`codex`}),`, `,c.jsx(n.code,{children:`copilot`}),`, `,c.jsx(n.code,{children:`agent`}),`, `,c.jsx(n.code,{children:`gemini`}),`, `,c.jsx(n.code,{children:`opencode`}),`, `,c.jsx(n.code,{children:`qwen`}),`) và `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` theo chuẩn `,c.jsx(n.code,{children:`LanguageModel`}),` v4 của Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Proxy an toàn cho trình duyệt (`,c.jsx(n.code,{children:`AiEndpoint`}),` / `,c.jsx(n.code,{children:`aiProviderEndpoint`}),`)`]}),` — chuyển tiếp yêu cầu của `,c.jsx(n.code,{children:`AiSingle`}),` và `,c.jsx(n.code,{children:`AiChat`}),` qua điểm cuối JSON/SSE `,c.jsx(n.code,{children:`/api/chat`}),` của riêng bạn để khóa API không bao giờ lộ ra trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Điểm vào cấu hình (`,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`)`]}),` — điểm vào riêng cho Node xuất `,c.jsx(n.code,{children:`createAiByConfig()`}),` để khởi tạo `,c.jsx(n.code,{children:`AiSingle`}),` từ `,c.jsx(n.code,{children:`design.config.json`}),` mà không kéo `,c.jsx(n.code,{children:`node:fs`}),` vào gói trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nguyên-tắc`,children:`Nguyên tắc`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không phụ thuộc nhà cung cấp`}),` — chuyển đổi giữa OpenAI, Claude, Gemini, API tương thích OpenAI, CLI cục bộ hoặc backend tùy chỉnh mà không cần sửa logic nghiệp vụ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TypeScript chặt chẽ`}),` — định kiểu đầy đủ cho cấu hình, sự kiện luồng, đầu ra có cấu trúc, công cụ và token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn cho SSR và trình duyệt`}),` — các client cốt lõi (`,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiChat`}),`, `,c.jsx(n.code,{children:`AiEndpoint`}),`) hoạt động tốt trên trình duyệt, Edge và Node.js SSR mà không rò rỉ trạng thái giữa các yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nạp lười SDK`}),` — các gói SDK chỉ được nhập động khi thực sự được gọi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};