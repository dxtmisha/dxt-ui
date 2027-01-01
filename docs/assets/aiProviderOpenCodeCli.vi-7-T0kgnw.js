import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderOpenCodeCli - Factory nhà cung cấp OpenCode CLI`}),`
`,c.jsx(t.h1,{id:`aiprovideropencodecli`,children:c.jsx(t.code,{children:`aiProviderOpenCodeCli`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsxs(t.strong,{children:[`OpenCode CLI (`,c.jsx(t.code,{children:`opencode`}),`)`]}),`. Khởi tạo `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` với `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` và trả về factory nhà cung cấp `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Khởi tạo đối tượng `,c.jsx(t.code,{children:`new AiOpenCodeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Gọi `,c.jsx(t.code,{children:`.createFactory()`}),` để kiểm tra lười tính sẵn sàng của `,c.jsx(t.code,{children:`node:child_process`}),` và trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` có thể gọi trực tiếp, hoạt động dựa trên tiến trình `,c.jsx(t.code,{children:`opencode run --format json`}),` cục bộ.`]}),`
`,c.jsxs(t.li,{children:[`Tương thích liền mạch với `,c.jsx(t.code,{children:`AiProviders.add('opencode-cli', aiProviderOpenCodeCli)`}),` và client `,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),`, hoặc dùng trực tiếp với các hàm của Vercel AI SDK (`,c.jsx(t.code,{children:`generateText`}),`, `,c.jsx(t.code,{children:`streamText`}),`) mà không cần cài thêm gói SDK ngoài hay khóa API.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Tùy chọn sinh nội dung và nhà cung cấp bổ sung:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Các tùy chọn riêng của nhà cung cấp truyền vào `,c.jsx(t.code,{children:`AiOpenCodeCLI`}),` dưới khóa `,c.jsx(t.code,{children:`openCodeCli`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command?: string`}),` — Tên hoặc đường dẫn tới tệp thực thi CLI (mặc định `,c.jsx(t.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cwd?: string`}),` — Thư mục làm việc khi khởi chạy tiến trình CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Các tham số CLI bổ sung được thêm trước `,c.jsx(t.code,{children:`-- <prompt>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`env?: Record<string, string>`}),` — Các biến môi trường bổ sung được gộp với `,c.jsx(t.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Thời gian chờ tối đa thực thi tiến trình tính bằng mili-giây (số hữu hạn dương).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp OpenCode CLI đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenCodeCli } from '@dxtmisha/ai'

// Sử dụng trực tiếp với Vercel AI SDK
const factory = await aiProviderOpenCodeCli({
  options: {
    providerOptions: {
      openCodeCli: {
        cwd: '/path/to/workspace',
        args: ['--agent', 'plan'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('anthropic/claude-sonnet-4-5')

// Đăng ký với AiProviders và sử dụng cùng client Ai
AiProviders.add('opencode-cli', aiProviderOpenCodeCli)

const ai = new AiSingle({
  provider: 'opencode-cli',
  model: 'anthropic/claude-sonnet-4-5',
  options: {
    providerOptions: {
      openCodeCli: { cwd: process.cwd() }
    }
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};