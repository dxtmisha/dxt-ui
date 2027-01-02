import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderClaudeCli - Factory nhà cung cấp Claude Code CLI`}),`
`,c.jsx(t.h1,{id:`aiproviderclaudecli`,children:c.jsx(t.code,{children:`aiProviderClaudeCli`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsxs(t.strong,{children:[`Claude Code CLI (`,c.jsx(t.code,{children:`claude`}),`)`]}),`. Khởi tạo `,c.jsx(t.code,{children:`AiClaudeCLI`}),` với `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` và trả về factory nhà cung cấp `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Khởi tạo đối tượng `,c.jsx(t.code,{children:`new AiClaudeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Gọi `,c.jsx(t.code,{children:`.createFactory()`}),` để kiểm tra lười khả năng truy cập `,c.jsx(t.code,{children:`node:child_process`}),` (`,c.jsx(t.code,{children:`spawn`}),`) và trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` có thể gọi trực tiếp, hoạt động dựa trên tiến trình `,c.jsx(t.code,{children:`claude`}),` CLI cục bộ (`,c.jsx(t.code,{children:`--output-format json`}),` cho gọi thông thường và `,c.jsx(t.code,{children:`--output-format stream-json --verbose --include-partial-messages`}),` cho phát luồng NDJSON từng token).`]}),`
`,c.jsxs(t.li,{children:[`Đăng ký trực tiếp với `,c.jsx(t.code,{children:`AiProviders`}),` (ví dụ: `,c.jsx(t.code,{children:`AiProviders.add('claude-cli', aiProviderClaudeCli)`}),`) để dùng với `,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),` hoặc gọi độc lập cùng `,c.jsx(t.code,{children:`generateText()`}),` / `,c.jsx(t.code,{children:`streamText()`}),` mà không cần cài thêm gói SDK ngoài hay khóa API.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Tùy chọn sinh nội dung bổ sung:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Tùy chọn riêng của nhà cung cấp chứa đối tượng cấu hình `,c.jsx(t.code,{children:`claudeCli`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command?: string`}),` — Tên lệnh hoặc đường dẫn tệp thực thi CLI (mặc định `,c.jsx(t.code,{children:`'claude'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cwd?: string`}),` — Thư mục làm việc khi khởi chạy tiến trình CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Các tham số dòng lệnh bổ sung truyền vào `,c.jsx(t.code,{children:`claude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`env?: Record<string, string>`}),` — Biến môi trường tùy chỉnh được gộp với `,c.jsx(t.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Thời gian chờ thực thi tính bằng mili-giây (số hữu hạn dương).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Claude Code CLI đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

// Khởi tạo trực tiếp factory nhà cung cấp
const factory = await aiProviderClaudeCli({
  options: {
    providerOptions: {
      claudeCli: {
        cwd: '/path/to/workspace',
        args: ['--permission-mode', 'plan'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('claude-sonnet-4-5')

// Đăng ký với AiProviders và sử dụng cùng client Ai
AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = new AiSingle({
  provider: 'claude-cli',
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeCli: {
        cwd: process.cwd(),
        timeoutMs: 60_000
      }
    }
  }
})

const reply = await ai.generate('Tóm tắt kiến trúc kho mã.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};