import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiClaudeCLI - Bộ điều phối nhà cung cấp Claude Code CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aiclaudecli`,children:`Lớp AiClaudeCLI`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiClaudeCLI`}),` kế thừa `,c.jsx(t.code,{children:`AiCli<AiClaudeCliConfig, AiClaudeCliParser>`}),` để tích hợp Claude Code CLI (`,c.jsx(t.code,{children:`claude`}),`) như một nhà cung cấp `,c.jsx(t.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4. Lớp kết hợp lười `,c.jsx(t.code,{children:`AiClaudeCliConfig`}),`, `,c.jsx(t.code,{children:`AiClaudeCliParser`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` và `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiến trúc trình quản lý con khởi tạo lười`}),` — kế thừa cơ chế khởi tạo lười của `,c.jsx(t.code,{children:`AiCli`}),`, chỉ tạo bộ tuần tự hóa prompt, trình quản lý tiến trình, bộ phân tích đầu ra, bộ thực thi tạo văn bản và phát luồng khi cần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tương thích Vercel AI SDK v4`}),` — tạo thực thể `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` (`,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),`) và hàm nhà máy `,c.jsx(t.code,{children:`AiProviderFactory`}),` dùng trực tiếp với `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),` và `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát luồng NDJSON từng token & thống kê bộ nhớ đệm prompt`}),` — sử dụng `,c.jsx(t.code,{children:`AiClaudeCliConfig`}),` (`,c.jsx(t.code,{children:`--verbose --include-partial-messages`}),`) và `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` để phân tích các đoạn `,c.jsx(t.code,{children:`stream_event`}),` lồng nhau và tổng hợp số lượng token bộ nhớ đệm Anthropic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển tiếp trực tiếp URL HTTP(S)`}),` — khai báo `,c.jsx(t.code,{children:`supportedUrls`}),` (`,c.jsx(t.code,{children:`/^https?:\\/\\//i`}),`) để URL tệp và hình ảnh được đưa thẳng vào prompt CLI mà không bị SDK tải trước qua mạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dự phòng mô hình CLI mặc định`}),` — khi bỏ trống hoặc truyền `,c.jsx(t.code,{children:`null`}),`, chuỗi rỗng hay chỉ chứa khoảng trắng cho `,c.jsx(t.code,{children:`modelId`}),`, lớp tự động dùng mô hình mặc định của `,c.jsx(t.code,{children:`claude`}),` (`,c.jsx(t.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiClaudeCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — tùy chọn cấu hình nhà cung cấp chứa khối `,c.jsx(t.code,{children:`claudeCli`}),` (`,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): AiClaudeCliConfig`}),` — Trả về trình quản lý cấu hình `,c.jsx(t.code,{children:`AiClaudeCliConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Khởi tạo lười và trả về bộ thực thi không phát luồng `,c.jsx(t.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): AiClaudeCliParser`}),` — Khởi tạo lười và trả về bộ phân tích đầu ra `,c.jsx(t.code,{children:`AiClaudeCliParser`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Khởi tạo lười và trả về trình quản lý tiến trình `,c.jsx(t.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Khởi tạo lười và trả về bộ tuần tự hóa prompt `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Khởi tạo lười và trả về bộ thực thi phát luồng `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tạo-nhà-cung-cấp--mô-hình`,children:`Tạo nhà cung cấp & mô hình`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Đảm bảo `,c.jsx(t.code,{children:`node:child_process`}),` sẵn sàng và trả về hàm nhà máy `,c.jsx(t.code,{children:`AiProviderFactory`}),` (`,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — hàm nhà máy tương thích với `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const cli = new AiClaudeCLI({ claudeCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('claude-sonnet-4-5')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng `,c.jsx(t.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4 gắn với mã định danh mô hình được chỉ định (`,c.jsx(t.code,{children:`doGenerate`}),` và `,c.jsx(t.code,{children:`doStream`}),` tự động khởi tạo `,c.jsx(t.code,{children:`node:child_process`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — mã định danh mô hình CLI mục tiêu (tùy chọn; quay về `,c.jsx(t.code,{children:`'default'`}),` khi bỏ trống, `,c.jsx(t.code,{children:`null`}),`, rỗng hoặc chỉ chứa khoảng trắng).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — đối tượng `,c.jsx(t.code,{children:`LanguageModel`}),` phiên bản v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = new AiSingle({
  provider: 'claude-cli',
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeCli: { cwd: process.cwd(), timeoutMs: 60000 }
    }
  }
})

const reply = await ai.generate('Tóm tắt cấu trúc kho mã.', false)
`})}),`
`,c.jsx(t.h3,{id:`điểm-mở-rộng-protected`,children:`Điểm mở rộng protected`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected createParser(): AiClaudeCliParser`}),` — Khởi tạo và trả về thực thể `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` mới ở lần gọi `,c.jsx(t.code,{children:`getParser()`}),` đầu tiên.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};