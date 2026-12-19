import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderCursorCli - Factory nhà cung cấp Cursor Agent CLI`}),`
`,c.jsx(n.h1,{id:`aiprovidercursorcli`,children:c.jsx(n.code,{children:`aiProviderCursorCli`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsxs(n.strong,{children:[`Cursor Agent CLI (`,c.jsx(n.code,{children:`agent`}),`)`]}),`. Khởi tạo `,c.jsx(n.code,{children:`AiCursorCLI`}),` với `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` và trả về factory nhà cung cấp `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Khởi tạo đối tượng `,c.jsx(n.code,{children:`new AiCursorCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`.createFactory()`}),` để kiểm tra lười khả năng truy cập `,c.jsx(n.code,{children:`node:child_process`}),` (`,c.jsx(n.code,{children:`spawn`}),`) và trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` có thể gọi trực tiếp, hoạt động dựa trên tiến trình `,c.jsx(n.code,{children:`agent`}),` CLI cục bộ (`,c.jsx(n.code,{children:`--output-format json`}),` cho gọi thông thường và `,c.jsx(n.code,{children:`--output-format stream-json --stream-partial-output`}),` cho phát luồng NDJSON từng token).`]}),`
`,c.jsxs(n.li,{children:[`Đăng ký trực tiếp với `,c.jsx(n.code,{children:`AiProviders`}),` (ví dụ: `,c.jsx(n.code,{children:`AiProviders.add('cursor-cli', aiProviderCursorCli)`}),`) để dùng với `,c.jsx(n.code,{children:`AiSingle`}),` / `,c.jsx(n.code,{children:`AiChat`}),` hoặc gọi độc lập cùng `,c.jsx(n.code,{children:`generateText()`}),` / `,c.jsx(n.code,{children:`streamText()`}),` mà không cần cài thêm gói SDK ngoài hay khóa API.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Tùy chọn sinh nội dung bổ sung:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — Tùy chọn riêng của nhà cung cấp chứa đối tượng cấu hình `,c.jsx(n.code,{children:`cursorCli`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command?: string`}),` — Tên lệnh hoặc đường dẫn tệp thực thi CLI (mặc định `,c.jsx(n.code,{children:`'agent'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cwd?: string`}),` — Thư mục làm việc khi khởi chạy tiến trình CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Các tham số dòng lệnh bổ sung truyền vào `,c.jsx(n.code,{children:`agent`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`env?: Record<string, string>`}),` — Biến môi trường tùy chỉnh được gộp với `,c.jsx(n.code,{children:`process.env`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Thời gian chờ thực thi tính bằng mili-giây (số hữu hạn dương).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Cursor Agent CLI đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderCursorCli } from '@dxtmisha/ai'

// Khởi tạo trực tiếp factory nhà cung cấp
const factory = await aiProviderCursorCli({
  options: {
    providerOptions: {
      cursorCli: {
        cwd: '/path/to/workspace',
        args: ['--mode', 'ask'],
        timeoutMs: 60_000
      }
    }
  }
})

const model = factory('gpt-5')

// Đăng ký với AiProviders và sử dụng cùng client Ai
AiProviders.add('cursor-cli', aiProviderCursorCli)

const ai = new AiSingle({
  provider: 'cursor-cli',
  model: 'gpt-5',
  options: {
    providerOptions: {
      cursorCli: {
        cwd: process.cwd(),
        timeoutMs: 60_000
      }
    }
  }
})

const reply = await ai.generate('Tóm tắt kiến trúc kho mã.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};