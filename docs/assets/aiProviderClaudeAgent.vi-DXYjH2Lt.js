import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderClaudeAgent - Factory nhà cung cấp Claude Agent SDK`}),`
`,c.jsx(t.h1,{id:`aiproviderclaudeagent`,children:c.jsx(t.code,{children:`aiProviderClaudeAgent`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(t.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),`). Khởi tạo `,c.jsx(t.code,{children:`AiClaudeAgent`}),` với `,c.jsx(t.code,{children:`AiConfigOptions`}),` và trả về factory nhà cung cấp chuẩn `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Tạo một thực thể `,c.jsx(t.code,{children:`AiClaudeAgent(options)`}),` độc lập cho mỗi lần gọi và ủy quyền cho `,c.jsx(t.code,{children:`createFactory()`}),`, đảm bảo không chia sẻ trạng thái có thể thay đổi giữa các lời gọi hoặc các yêu cầu SSR.`]}),`
`,c.jsxs(t.li,{children:[`Nạp lười `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` bằng `,c.jsx(t.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(t.li,{children:[`Xác thực hàm `,c.jsx(t.code,{children:`query`}),` được xuất ra (định tuyến lỗi thiếu hoặc sai định dạng qua `,c.jsx(t.code,{children:`ErrorCenter`}),`) và trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` có thể gọi được, hỗ trợ cả `,c.jsx(t.code,{children:`doGenerate()`}),` lẫn `,c.jsx(t.code,{children:`doStream()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Chuyển `,c.jsx(t.code,{children:`options.key`}),` (hoặc `,c.jsx(t.code,{children:`options.providerOptions.claudeAgent.apiKey`}),`) vào `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),`, gộp không ghi đè `,c.jsx(t.code,{children:`providerOptions.claudeAgent`}),` với tùy chọn theo từng lần gọi và lọc bỏ các khóa gây ô nhiễm prototype trong bản đồ `,c.jsx(t.code,{children:`env`}),` tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API Anthropic tùy chọn được chuyển vào `,c.jsx(t.code,{children:`env.ANTHROPIC_API_KEY`}),` (mặc định dùng `,c.jsx(t.code,{children:`process.env.ANTHROPIC_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Cài đặt cuộc gọi tùy chọn, bao gồm `,c.jsx(t.code,{children:`providerOptions.claudeAgent`}),` (`,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`permissionMode`}),`, `,c.jsx(t.code,{children:`allowDangerouslySkipPermissions`}),`, `,c.jsx(t.code,{children:`maxTurns`}),`, `,c.jsx(t.code,{children:`allowedTools`}),`, `,c.jsx(t.code,{children:`disallowedTools`}),`, v.v.).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Claude Agent SDK đã khởi tạo (`,c.jsx(t.code,{children:`(modelId: string) => LanguageModel`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

// Sử dụng factory trực tiếp
const factory = await aiProviderClaudeAgent({
  key: process.env.ANTHROPIC_API_KEY,
  options: {
    providerOptions: {
      claudeAgent: {
        cwd: process.cwd(),
        permissionMode: 'acceptEdits',
        maxTurns: 5
      }
    }
  }
})

const model = factory('claude-sonnet-4-5')

// Đăng ký làm nhà cung cấp nạp lười trong AiProviders
AiProviders.add('claude-agent', aiProviderClaudeAgent)

const ai = new AiSingle({
  provider: 'claude-agent',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5'
})

const reply = await ai.generate('Kiểm tra cấu trúc kho mã.')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};