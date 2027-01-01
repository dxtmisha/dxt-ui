import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiClaudeAgent - Bộ điều phối nhà cung cấp Claude Agent SDK`}),`
`,c.jsx(t.h1,{id:`lớp-aiclaudeagent`,children:`Lớp AiClaudeAgent`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeAgent`}),` tích hợp `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` theo chuẩn `,c.jsx(t.code,{children:`LanguageModel`}),` của Vercel AI SDK v4. Lớp tải lười phụ thuộc tùy chọn của SDK và hỗ trợ cả `,c.jsx(t.code,{children:`doGenerate()`}),` lẫn `,c.jsx(t.code,{children:`doStream()`}),` thông qua bộ lặp bất đồng bộ `,c.jsx(t.code,{children:`query()`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tải lười SDK tùy chọn`}),` — nạp động `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` ở lần gọi đầu tiên, khử trùng lặp lời gọi đồng thời, xác thực hàm `,c.jsx(t.code,{children:`query`}),` và định tuyến lỗi qua `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Gộp tùy chọn không ghi đè & `,c.jsx(t.code,{children:`env`}),` an toàn`]}),` — gộp `,c.jsx(t.code,{children:`config.options.providerOptions.claudeAgent`}),` với tùy chọn theo từng lần gọi (bỏ qua giá trị `,c.jsx(t.code,{children:`undefined`}),`), lọc an toàn bản đồ `,c.jsx(t.code,{children:`env`}),` (chặn `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) và chỉ chuyển `,c.jsx(t.code,{children:`apiKey`}),` vào `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hủy luồng & vòng đời `,c.jsx(t.code,{children:`AbortController`}),` an toàn`]}),` — liên kết `,c.jsx(t.code,{children:`abortSignal`}),` và `,c.jsx(t.code,{children:`abortController`}),` tùy chỉnh vào một `,c.jsx(t.code,{children:`AbortController`}),` duy nhất truyền cho `,c.jsx(t.code,{children:`query()`}),`, lập tức hủy phiên agent và đánh dấu đóng `,c.jsx(t.code,{children:`AiStreamWriter`}),` khi `,c.jsx(t.code,{children:`ReadableStream.cancel()`}),` được gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý lỗi & thống kê token đồng nhất`}),` — chuẩn hóa token bộ nhớ đệm Anthropic qua `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` và báo lỗi thông điệp `,c.jsx(t.code,{children:`result`}),` thất bại qua `,c.jsx(t.code,{children:`ErrorCenter`}),` ở cả chế độ tạo văn bản và phát luồng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển tiếp trực tiếp URL HTTP(S)`}),` — khai báo `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`) để tuần tự hóa URL trực tiếp qua `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiClaudeAgent(config?: AiConfigOptions)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config?: AiConfigOptions`}),` — cấu hình cơ sở tùy chọn của client (bao gồm `,c.jsx(t.code,{children:`key`}),` và `,c.jsx(t.code,{children:`options.providerOptions.claudeAgent`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiClaudeCliParser`}),` — Khởi tạo lười và trả về thực thể `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` dùng để chuẩn hóa kết quả và thống kê token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Khởi tạo lười và trả về bộ tuần tự hóa prompt `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tạo-nhà-cung-cấp--mô-hình`,children:`Tạo nhà cung cấp & mô hình`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Nạp lười `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` và trả về hàm nhà máy `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — hàm nhà máy tương thích với `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent({
  key: process.env.ANTHROPIC_API_KEY,
  options: {
    providerOptions: {
      claudeAgent: { cwd: '/workspace/app', permissionMode: 'acceptEdits' }
    }
  }
})

const factory = await agent.createFactory()
const model = factory('claude-sonnet-4-5')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng `,c.jsx(t.code,{children:`LanguageModel`}),` tương thích Vercel AI SDK v4 gắn với mã định danh mô hình được chỉ định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — mã định danh mô hình mục tiêu (tùy chọn; quay về `,c.jsx(t.code,{children:`'default'`}),` khi bỏ trống, `,c.jsx(t.code,{children:`null`}),`, rỗng hoặc chỉ chứa khoảng trắng).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — thực thể `,c.jsx(t.code,{children:`LanguageModel`}),` phiên bản v4 hỗ trợ `,c.jsx(t.code,{children:`doGenerate()`}),` và `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

AiProviders.add('claude-agent', aiProviderClaudeAgent)

const ai = new AiSingle({
  provider: 'claude-agent',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeAgent: {
        cwd: process.cwd(),
        permissionMode: 'default',
        maxTurns: 5
      }
    }
  }
})

const reply = await ai.generate('Kiểm tra cấu trúc kho mã.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};