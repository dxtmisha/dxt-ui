import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderOpenCodeCli - Factory nhà cung cấp OpenCode CLI`}),`
`,c.jsx(n.h1,{id:`aiprovideropencodecli`,children:c.jsx(n.code,{children:`aiProviderOpenCodeCli`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsxs(n.strong,{children:[`OpenCode CLI (`,c.jsx(n.code,{children:`opencode`}),`)`]}),`. Khởi tạo `,c.jsx(n.code,{children:`AiOpenCodeCLI`}),` với `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` và trả về factory nhà cung cấp `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Khởi tạo đối tượng `,c.jsx(n.code,{children:`new AiOpenCodeCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`.createFactory()`}),` để kiểm tra lười tính sẵn sàng của `,c.jsx(n.code,{children:`node:child_process`}),` và trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` có thể gọi trực tiếp, hoạt động dựa trên tiến trình `,c.jsx(n.code,{children:`opencode run --format json`}),` cục bộ.`]}),`
`,c.jsxs(n.li,{children:[`Tương thích liền mạch với `,c.jsx(n.code,{children:`AiProviders.add('opencode-cli', aiProviderOpenCodeCli)`}),` và client `,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),`, hoặc dùng trực tiếp với các hàm của Vercel AI SDK (`,c.jsx(n.code,{children:`generateText`}),`, `,c.jsx(n.code,{children:`streamText`}),`) mà không cần cài thêm gói SDK ngoài hay khóa API.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Tùy chọn sinh nội dung và nhà cung cấp bổ sung:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Các tùy chọn riêng của nhà cung cấp truyền vào `,c.jsx(n.code,{children:`AiOpenCodeCLI`}),` dưới khóa `,c.jsx(n.code,{children:`openCodeCli`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command?: string`}),` — Tên hoặc đường dẫn tới tệp thực thi CLI (mặc định `,c.jsx(n.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cwd?: string`}),` — Thư mục làm việc khi khởi chạy tiến trình CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Các tham số CLI bổ sung được thêm trước `,c.jsx(n.code,{children:`-- <prompt>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`env?: Record<string, string>`}),` — Các biến môi trường bổ sung được gộp với `,c.jsx(n.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Thời gian chờ tối đa thực thi tiến trình tính bằng mili-giây (số hữu hạn dương).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp OpenCode CLI đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenCodeCli } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};