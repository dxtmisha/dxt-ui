import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderClaudeAgent - Factory nhà cung cấp Claude Agent SDK`}),`
`,c.jsx(n.h1,{id:`aiproviderclaudeagent`,children:c.jsx(n.code,{children:`aiProviderClaudeAgent`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(n.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),`). Khởi tạo `,c.jsx(n.code,{children:`AiClaudeAgent`}),` với `,c.jsx(n.code,{children:`AiConfigOptions`}),` và trả về factory nhà cung cấp chuẩn `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Tạo một thực thể `,c.jsx(n.code,{children:`AiClaudeAgent(options)`}),` độc lập cho mỗi lần gọi và ủy quyền cho `,c.jsx(n.code,{children:`createFactory()`}),`, đảm bảo không chia sẻ trạng thái có thể thay đổi giữa các lời gọi hoặc các yêu cầu SSR.`]}),`
`,c.jsxs(n.li,{children:[`Nạp lười `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` bằng `,c.jsx(n.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(n.li,{children:[`Xác thực hàm `,c.jsx(n.code,{children:`query`}),` được xuất ra (định tuyến lỗi thiếu hoặc sai định dạng qua `,c.jsx(n.code,{children:`ErrorCenter`}),`) và trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` có thể gọi được, hỗ trợ cả `,c.jsx(n.code,{children:`doGenerate()`}),` lẫn `,c.jsx(n.code,{children:`doStream()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Chuyển `,c.jsx(n.code,{children:`options.key`}),` (hoặc `,c.jsx(n.code,{children:`options.providerOptions.claudeAgent.apiKey`}),`) vào `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),`, gộp không ghi đè `,c.jsx(n.code,{children:`providerOptions.claudeAgent`}),` với tùy chọn theo từng lần gọi và lọc bỏ các khóa gây ô nhiễm prototype trong bản đồ `,c.jsx(n.code,{children:`env`}),` tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API Anthropic tùy chọn được chuyển vào `,c.jsx(n.code,{children:`env.ANTHROPIC_API_KEY`}),` (mặc định dùng `,c.jsx(n.code,{children:`process.env.ANTHROPIC_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Cài đặt cuộc gọi tùy chọn, bao gồm `,c.jsx(n.code,{children:`providerOptions.claudeAgent`}),` (`,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`permissionMode`}),`, `,c.jsx(n.code,{children:`allowDangerouslySkipPermissions`}),`, `,c.jsx(n.code,{children:`maxTurns`}),`, `,c.jsx(n.code,{children:`allowedTools`}),`, `,c.jsx(n.code,{children:`disallowedTools`}),`, v.v.).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Claude Agent SDK đã khởi tạo (`,c.jsx(n.code,{children:`(modelId: string) => LanguageModel`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeAgent } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};