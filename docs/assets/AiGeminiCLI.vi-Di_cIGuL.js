import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiGeminiCLI - Bộ điều phối nhà cung cấp Google Gemini CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aigeminicli`,children:`Lớp AiGeminiCLI`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiGeminiCLI`}),` kế thừa `,c.jsx(n.code,{children:`AiCli<AiGeminiCliConfig, AiGeminiCliParser>`}),` để tích hợp Google Gemini CLI (`,c.jsx(n.code,{children:`gemini`}),`) như một nhà cung cấp `,c.jsx(n.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4. Lớp kết hợp lười `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),`, `,c.jsx(n.code,{children:`AiGeminiCliParser`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` và `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiến trúc trình quản lý con khởi tạo lười`}),` — kế thừa cơ chế khởi tạo lười của `,c.jsx(n.code,{children:`AiCli`}),`, chỉ tạo bộ tuần tự hóa prompt, trình quản lý tiến trình, bộ phân tích đầu ra, bộ thực thi tạo văn bản và phát luồng khi cần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích Vercel AI SDK v4`}),` — tạo thực thể `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` (`,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),`) và hàm nhà máy `,c.jsx(n.code,{children:`AiProviderFactory`}),` dùng trực tiếp với `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),` và `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát luồng NDJSON & thống kê token đa cấu trúc`}),` — sử dụng `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),` (`,c.jsx(n.code,{children:`--output-format json`}),` / `,c.jsx(n.code,{children:`--output-format stream-json`}),`) và `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` để phân tích các sự kiện `,c.jsx(n.code,{children:`init`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`result`}),` đồng thời chuẩn hóa số liệu từ `,c.jsx(n.code,{children:`stats`}),` phẳng, `,c.jsx(n.code,{children:`stats.tokens`}),` và `,c.jsx(n.code,{children:`stats.models`}),` (bao gồm token bộ nhớ đệm và token suy luận `,c.jsx(n.code,{children:`thoughts`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển tiếp trực tiếp URL HTTP(S)`}),` — khai báo `,c.jsx(n.code,{children:`supportedUrls`}),` (`,c.jsx(n.code,{children:`/^https?:\\/\\//i`}),`) để URL tệp và hình ảnh được đưa thẳng vào prompt CLI mà không bị SDK tải trước qua mạng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dự phòng mô hình CLI mặc định`}),` — khi bỏ trống hoặc truyền `,c.jsx(n.code,{children:`null`}),`, chuỗi rỗng hay chỉ chứa khoảng trắng cho `,c.jsx(n.code,{children:`modelId`}),`, lớp tự động dùng mô hình mặc định của `,c.jsx(n.code,{children:`gemini`}),` (`,c.jsx(n.code,{children:`modelId: 'default'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiGeminiCLI(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — tùy chọn cấu hình nhà cung cấp chứa khối `,c.jsx(n.code,{children:`geminiCli`}),` (`,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): AiGeminiCliConfig`}),` — Trả về trình quản lý cấu hình `,c.jsx(n.code,{children:`AiGeminiCliConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Khởi tạo lười và trả về bộ thực thi không phát luồng `,c.jsx(n.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): AiGeminiCliParser`}),` — Khởi tạo lười và trả về bộ phân tích đầu ra `,c.jsx(n.code,{children:`AiGeminiCliParser`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Khởi tạo lười và trả về trình quản lý tiến trình `,c.jsx(n.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Khởi tạo lười và trả về bộ tuần tự hóa prompt `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Khởi tạo lười và trả về bộ thực thi phát luồng `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-nhà-cung-cấp--mô-hình`,children:`Tạo nhà cung cấp & mô hình`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Đảm bảo `,c.jsx(n.code,{children:`node:child_process`}),` sẵn sàng và trả về hàm nhà máy `,c.jsx(n.code,{children:`AiProviderFactory`}),` (`,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — hàm nhà máy tương thích với `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const cli = new AiGeminiCLI({ geminiCli: { cwd: '/workspace/app' } })
const factory = await cli.createFactory()
const model = factory('gemini-2.5-pro')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng `,c.jsx(n.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4 gắn với mã định danh mô hình được chỉ định (`,c.jsx(n.code,{children:`doGenerate`}),` và `,c.jsx(n.code,{children:`doStream`}),` tự động khởi tạo `,c.jsx(n.code,{children:`node:child_process`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — mã định danh mô hình CLI mục tiêu (tùy chọn; quay về `,c.jsx(n.code,{children:`'default'`}),` khi bỏ trống, `,c.jsx(n.code,{children:`null`}),`, rỗng hoặc chỉ chứa khoảng trắng).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — đối tượng `,c.jsx(n.code,{children:`LanguageModel`}),` phiên bản v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = new AiSingle({
  provider: 'gemini-cli',
  model: 'gemini-2.5-pro',
  options: {
    providerOptions: {
      geminiCli: { cwd: process.cwd(), timeoutMs: 60000 }
    }
  }
})

const reply = await ai.generate('Tóm tắt cấu trúc kho mã.', false)
`})}),`
`,c.jsx(n.h3,{id:`điểm-mở-rộng-protected`,children:`Điểm mở rộng protected`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected createParser(): AiGeminiCliParser`}),` — Khởi tạo và trả về thực thể `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` mới ở lần gọi `,c.jsx(n.code,{children:`getParser()`}),` đầu tiên.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};