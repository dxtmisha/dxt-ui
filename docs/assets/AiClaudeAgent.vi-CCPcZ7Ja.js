import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiClaudeAgent - Bộ điều phối nhà cung cấp Claude Agent SDK`}),`
`,c.jsx(n.h1,{id:`lớp-aiclaudeagent`,children:`Lớp AiClaudeAgent`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiClaudeAgent`}),` tích hợp `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` theo chuẩn `,c.jsx(n.code,{children:`LanguageModel`}),` của Vercel AI SDK v4. Lớp tải lười phụ thuộc tùy chọn của SDK và hỗ trợ cả `,c.jsx(n.code,{children:`doGenerate()`}),` lẫn `,c.jsx(n.code,{children:`doStream()`}),` thông qua bộ lặp bất đồng bộ `,c.jsx(n.code,{children:`query()`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tải lười SDK tùy chọn`}),` — nạp động `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` ở lần gọi đầu tiên, khử trùng lặp lời gọi đồng thời, xác thực hàm `,c.jsx(n.code,{children:`query`}),` và định tuyến lỗi qua `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Gộp tùy chọn không ghi đè & `,c.jsx(n.code,{children:`env`}),` an toàn`]}),` — gộp `,c.jsx(n.code,{children:`config.options.providerOptions.claudeAgent`}),` với tùy chọn theo từng lần gọi (bỏ qua giá trị `,c.jsx(n.code,{children:`undefined`}),`), lọc an toàn bản đồ `,c.jsx(n.code,{children:`env`}),` (chặn `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) và chỉ chuyển `,c.jsx(n.code,{children:`apiKey`}),` vào `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hủy luồng & vòng đời `,c.jsx(n.code,{children:`AbortController`}),` an toàn`]}),` — liên kết `,c.jsx(n.code,{children:`abortSignal`}),` và `,c.jsx(n.code,{children:`abortController`}),` tùy chỉnh vào một `,c.jsx(n.code,{children:`AbortController`}),` duy nhất truyền cho `,c.jsx(n.code,{children:`query()`}),`, lập tức hủy phiên agent và đánh dấu đóng `,c.jsx(n.code,{children:`AiStreamWriter`}),` khi `,c.jsx(n.code,{children:`ReadableStream.cancel()`}),` được gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý lỗi & thống kê token đồng nhất`}),` — chuẩn hóa token bộ nhớ đệm Anthropic qua `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` và báo lỗi thông điệp `,c.jsx(n.code,{children:`result`}),` thất bại qua `,c.jsx(n.code,{children:`ErrorCenter`}),` ở cả chế độ tạo văn bản và phát luồng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển tiếp trực tiếp URL HTTP(S)`}),` — khai báo `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`) để tuần tự hóa URL trực tiếp qua `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiClaudeAgent(config?: AiConfigOptions)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config?: AiConfigOptions`}),` — cấu hình cơ sở tùy chọn của client (bao gồm `,c.jsx(n.code,{children:`key`}),` và `,c.jsx(n.code,{children:`options.providerOptions.claudeAgent`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiClaudeCliParser`}),` — Khởi tạo lười và trả về thực thể `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` dùng để chuẩn hóa kết quả và thống kê token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Khởi tạo lười và trả về bộ tuần tự hóa prompt `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-nhà-cung-cấp--mô-hình`,children:`Tạo nhà cung cấp & mô hình`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Nạp lười `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` và trả về hàm nhà máy `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — hàm nhà máy tương thích với `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const agent = new AiClaudeAgent({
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
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng `,c.jsx(n.code,{children:`LanguageModel`}),` tương thích Vercel AI SDK v4 gắn với mã định danh mô hình được chỉ định.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — mã định danh mô hình mục tiêu (tùy chọn; quay về `,c.jsx(n.code,{children:`'default'`}),` khi bỏ trống, `,c.jsx(n.code,{children:`null`}),`, rỗng hoặc chỉ chứa khoảng trắng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — thực thể `,c.jsx(n.code,{children:`LanguageModel`}),` phiên bản v4 hỗ trợ `,c.jsx(n.code,{children:`doGenerate()`}),` và `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};