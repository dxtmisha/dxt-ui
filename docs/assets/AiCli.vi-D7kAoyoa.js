import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCli - Bộ điều phối nhà cung cấp CLI trừu tượng`}),`
`,c.jsx(n.h1,{id:`lớp-aicli`,children:`Lớp AiCli`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCli`}),` là `,c.jsx(n.strong,{children:`bộ điều phối nhà cung cấp trừu tượng`}),` tích hợp các công cụ AI CLI (`,c.jsx(n.code,{children:`agy`}),`, `,c.jsx(n.code,{children:`claude`}),`, `,c.jsx(n.code,{children:`codex`}),`, `,c.jsx(n.code,{children:`copilot`}),`, `,c.jsx(n.code,{children:`agent`}),`, `,c.jsx(n.code,{children:`gemini`}),`, `,c.jsx(n.code,{children:`opencode`}),`, `,c.jsx(n.code,{children:`qwen`}),`) với Vercel AI SDK v4 (`,c.jsx(n.code,{children:`LanguageModel`}),`). Lớp kết hợp lười `,c.jsx(n.code,{children:`AiCliConfig`}),`, `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`AiCliParser`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` và `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết hợp trình quản lý con khởi tạo lười`}),` — chỉ tạo `,c.jsx(n.code,{children:`AiCliPrompt`}),`, `,c.jsx(n.code,{children:`AiCliProcess`}),`, `,c.jsx(n.code,{children:`TParser`}),`, `,c.jsx(n.code,{children:`AiCliGenerate`}),` và `,c.jsx(n.code,{children:`AiCliStream`}),` khi được gọi lần đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp đồng Vercel AI SDK v4 chuẩn`}),` — tạo đối tượng `,c.jsx(n.code,{children:`LanguageModel`}),` (`,c.jsx(n.code,{children:`specificationVersion: 'v4'`}),`) và hàm nhà máy `,c.jsx(n.code,{children:`AiProviderFactory`}),` tương thích với `,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`generateText()`}),` và `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển tiếp trực tiếp URL HTTP(S)`}),` — khai báo `,c.jsx(n.code,{children:`supportedUrls: { '*/*': [/^https?:\\/\\//i] }`}),` để URL từ xa đi thẳng vào prompt mà không bị SDK tải trước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mở rộng theo mẫu phương thức`}),` — các lớp điều phối cụ thể chỉ cần truyền `,c.jsx(n.code,{children:`TConfig`}),` vào `,c.jsx(n.code,{children:`super(config)`}),` và triển khai `,c.jsx(n.code,{children:`protected abstract createParser(): TParser`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteCli(config: TConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: TConfig`}),` — trình quản lý cấu hình riêng của nhà cung cấp kế thừa `,c.jsx(n.code,{children:`AiCliConfig`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`truy-cập-trình-quản-lý`,children:`Truy cập trình quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConfig(): TConfig`}),` — Trả về trình quản lý cấu hình CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGenerator(): AiCliGenerate`}),` — Khởi tạo lười và trả về bộ thực thi không phát luồng `,c.jsx(n.code,{children:`AiCliGenerate`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParser(): TParser`}),` — Khởi tạo lười và trả về trình phân tích đầu ra tạo bởi `,c.jsx(n.code,{children:`createParser()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProcessManager(): AiCliProcess`}),` — Khởi tạo lười và trả về trình quản lý tiến trình `,c.jsx(n.code,{children:`AiCliProcess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPrompt(): AiCliPrompt`}),` — Khởi tạo lười và trả về bộ tuần tự hóa prompt `,c.jsx(n.code,{children:`AiCliPrompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStreamer(): AiCliStream`}),` — Khởi tạo lười và trả về bộ thực thi phát luồng `,c.jsx(n.code,{children:`AiCliStream`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-nhà-cung-cấp--mô-hình`,children:`Tạo nhà cung cấp & mô hình`}),`
`,c.jsx(n.h4,{id:`createfactory`,children:c.jsx(n.code,{children:`createFactory`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra lười khả năng tải `,c.jsx(n.code,{children:`node:child_process`}),` qua `,c.jsx(n.code,{children:`ensureSpawn()`}),` và trả về hàm nhà máy `,c.jsx(n.code,{children:`AiProviderFactory`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — hàm nhà máy `,c.jsx(n.code,{children:`(modelId: string) => AiCliLanguageModel`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const factory = await cli.createFactory()
const model = factory('model-name')
`})}),`
`,c.jsx(n.h4,{id:`createmodel`,children:c.jsx(n.code,{children:`createModel`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng `,c.jsx(n.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4 gắn với mã định danh mô hình được chỉ định (mặc định `,c.jsx(n.code,{children:`'default'`}),` khi không truyền, `,c.jsx(n.code,{children:`null`}),`, trống hoặc chỉ có khoảng trắng).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId?: string | null`}),` — mã định danh mô hình CLI mục tiêu (tùy chọn).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliLanguageModel`}),` — đối tượng `,c.jsx(n.code,{children:`LanguageModel`}),` phiên bản v4.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const model = cli.createModel('model-name')
const result = await model.doGenerate({
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Xin chào!' }] }]
})
`})}),`
`,c.jsx(n.h3,{id:`hook-mở-rộng-bảo-vệ`,children:`Hook mở rộng bảo vệ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract createParser(): TParser`}),` — Khởi tạo và trả về trình phân tích `,c.jsx(n.code,{children:`AiCliParser`}),` đặc thù của nhà cung cấp trong lần truy cập đầu tiên.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`mở-rộng-aicli`,children:`Mở rộng AiCli`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCli, AiCliConfig, type AiCallOptions } from '@dxtmisha/ai'

class CustomCli extends AiCli<CustomCliConfig, CustomCliParser> {
  constructor(providerOptions?: AiCallOptions['providerOptions']) {
    super(new CustomCliConfig(providerOptions))
  }

  protected createParser(): CustomCliParser {
    return new CustomCliParser()
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};