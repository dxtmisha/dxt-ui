import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCli - Bộ điều phối nhà cung cấp CLI trừu tượng`}),`
`,c.jsx(t.h1,{id:`lớp-aicli`,children:`Lớp AiCli`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCli`}),` là `,c.jsx(t.strong,{children:`bộ điều phối nhà cung cấp trừu tượng`}),` tích hợp các công cụ AI CLI (`,c.jsx(t.code,{children:`agy`}),`, `,c.jsx(t.code,{children:`claude`}),`, `,c.jsx(t.code,{children:`codex`}),`, `,c.jsx(t.code,{children:`copilot`}),`, `,c.jsx(t.code,{children:`agent`}),`, `,c.jsx(t.code,{children:`gemini`}),`, `,c.jsx(t.code,{children:`opencode`}),`, `,c.jsx(t.code,{children:`qwen`}),`) với Vercel AI SDK v4 (`,c.jsx(t.code,{children:`LanguageModel`}),`). Lớp kết hợp lười `,c.jsx(t.code,{children:`AiCliConfig`}),`, `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`AiCliParser`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` và `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết hợp trình quản lý con khởi tạo lười`}),` — chỉ tạo `,c.jsx(t.code,{children:`AiCliPrompt`}),`, `,c.jsx(t.code,{children:`AiCliProcess`}),`, `,c.jsx(t.code,{children:`TParser`}),`, `,c.jsx(t.code,{children:`AiCliGenerate`}),` và `,c.jsx(t.code,{children:`AiCliStream`}),` khi được gọi lần đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp đồng Vercel AI SDK v4 chuẩn`}),` — tạo đối tượng `,c.jsx(t.code,{children:`LanguageModel`}),` (`,c.jsx(t.code,{children:`specificationVersion: 'v4'`}),`) và hàm nhà máy `,c.jsx(t.code,{children:`AiProviderFactory`}),` tương thích với `,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`generateText()`}),` và `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển tiếp trực tiếp URL HTTP(S)`}),` — khai báo `,c.jsx(t.code,{children:`supportedUrls: { '*/*': [/^https?:\\/\\//i] }`}),` để URL từ xa đi thẳng vào prompt mà không bị SDK tải trước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mở rộng theo mẫu phương thức`}),` — các lớp điều phối cụ thể chỉ cần truyền `,c.jsx(t.code,{children:`TConfig`}),` vào `,c.jsx(t.code,{children:`super(config)`}),` và triển khai `,c.jsx(t.code,{children:`protected abstract createParser(): TParser`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteCli(config: TConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: TConfig`}),` — trình quản lý cấu hình riêng của nhà cung cấp kế thừa `,c.jsx(t.code,{children:`AiCliConfig`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConfig(): TConfig`}),` — Trả về trình quản lý cấu hình CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGenerator(): AiCliGenerate`}),` — Khởi tạo lười và trả về bộ thực thi không phát luồng `,c.jsx(t.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getParser(): TParser`}),` — Khởi tạo lười và trả về trình phân tích đầu ra tạo bởi `,c.jsx(t.code,{children:`createParser()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProcessManager(): AiCliProcess`}),` — Khởi tạo lười và trả về trình quản lý tiến trình `,c.jsx(t.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPrompt(): AiCliPrompt`}),` — Khởi tạo lười và trả về bộ tuần tự hóa prompt `,c.jsx(t.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStreamer(): AiCliStream`}),` — Khởi tạo lười và trả về bộ thực thi phát luồng `,c.jsx(t.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tạo-nhà-cung-cấp--mô-hình`,children:`Tạo nhà cung cấp & mô hình`}),`
`,c.jsx(t.h4,{id:`createfactory`,children:c.jsx(t.code,{children:`createFactory`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra lười khả năng tải `,c.jsx(t.code,{children:`node:child_process`}),` qua `,c.jsx(t.code,{children:`ensureSpawn()`}),` và trả về hàm nhà máy `,c.jsx(t.code,{children:`AiProviderFactory`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — hàm nhà máy `,c.jsx(t.code,{children:`(modelId: string) => AiCliLanguageModel`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const factory = await cli.createFactory()
const model = factory('model-name')
`})}),`
`,c.jsx(t.h4,{id:`createmodel`,children:c.jsx(t.code,{children:`createModel`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng `,c.jsx(t.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4 gắn với mã định danh mô hình được chỉ định (mặc định `,c.jsx(t.code,{children:`'default'`}),` khi không truyền, `,c.jsx(t.code,{children:`null`}),`, trống hoặc chỉ có khoảng trắng).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId?: string | null`}),` — mã định danh mô hình CLI mục tiêu (tùy chọn).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliLanguageModel`}),` — đối tượng `,c.jsx(t.code,{children:`LanguageModel`}),` phiên bản v4.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const model = cli.createModel('model-name')
const result = await model.doGenerate({
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Xin chào!' }] }]
})
`})}),`
`,c.jsx(t.h3,{id:`hook-mở-rộng-bảo-vệ`,children:`Hook mở rộng bảo vệ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract createParser(): TParser`}),` — Khởi tạo và trả về trình phân tích `,c.jsx(t.code,{children:`AiCliParser`}),` đặc thù của nhà cung cấp trong lần truy cập đầu tiên.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`mở-rộng-aicli`,children:`Mở rộng AiCli`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCli, AiCliConfig, type AiCallOptions } from '@dxtmisha/ai'

class CustomCli extends AiCli<CustomCliConfig, CustomCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new CustomCliConfig(providerOptions))
  }

  protected createParser(): CustomCliParser {
    return new CustomCliParser()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};