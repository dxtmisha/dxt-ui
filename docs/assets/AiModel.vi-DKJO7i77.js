import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiModel - Trình quản lý mô hình ngôn ngữ khởi tạo lười`}),`
`,c.jsx(t.h1,{id:`lớp-aimodel`,children:`Lớp AiModel`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiModel`}),` quản lý quá trình khởi tạo lười, lưu bộ nhớ đệm, chuyển đổi mô hình và làm mới thực thể `,c.jsx(t.code,{children:`LanguageModel`}),` của Vercel AI SDK thông qua `,c.jsx(t.code,{children:`AiProviders`}),`, `,c.jsx(t.code,{children:`AiConfig`}),` và `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười`}),` — chỉ khởi tạo provider client ở lần gọi `,c.jsx(t.code,{children:`ensure()`}),` đầu tiên và ghi thông tin chẩn đoán qua `,c.jsx(t.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi mô hình nhanh`}),` — khi hàm bọc trả về nhà máy (`,c.jsx(t.code,{children:`AiProviderFactory`}),`), `,c.jsx(t.code,{children:`invalidate(false)`}),` chuyển sang `,c.jsx(t.code,{children:`model`}),` mới đồng bộ mà không cần tạo lại provider client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chống tranh chấp & gọi trùng đồng thời`}),` — gộp các lệnh gọi `,c.jsx(t.code,{children:`ensure()`}),` song song qua `,c.jsx(t.code,{children:`initPromise`}),`, đọc `,c.jsx(t.code,{children:`config.getModel()`}),` mới nhất sau khi tải xong và theo dõi bộ đếm hủy đơn điệu (`,c.jsx(t.code,{children:`initVersion`}),`) để các lệnh khởi tạo cũ không ghi đè trạng thái mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ cả Factory và Model trực tiếp`}),` — tương thích mượt mà với cả `,c.jsx(t.code,{children:`AiProviderFactory`}),` lẫn `,c.jsx(t.code,{children:`LanguageModel`}),` cụ thể.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiModel(config: AiConfig, logger: AiLogger)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình AI client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger: AiLogger`}),` — trình ghi nhật ký chẩn đoán gắn với cùng cấu hình.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): LanguageModel | undefined`}),` — Trả về thực thể `,c.jsx(t.code,{children:`LanguageModel`}),` hiện tại hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu chưa khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ensure(): Promise<LanguageModel | undefined>`}),` — Khởi tạo lười và lưu bộ nhớ đệm `,c.jsx(t.code,{children:`LanguageModel`}),` qua `,c.jsx(t.code,{children:`AiProviders.resolve()`}),`, ghi nhật ký thông tin khi thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`invalidate(resetClient?: boolean): void`}),` — Đặt lại cả `,c.jsx(t.code,{children:`LanguageModel`}),` và `,c.jsx(t.code,{children:`providerFactory`}),` khi `,c.jsx(t.code,{children:`resetClient`}),` là `,c.jsx(t.code,{children:`true`}),`; ngược lại gọi lại nhà máy đã lưu với `,c.jsx(t.code,{children:`config.getModel()`}),` mới.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger, AiModel, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const config = new AiConfig(
  { provider: 'openai', key: process.env.OPENAI_API_KEY, model: 'gpt-4o' },
  resetClient => aiModel.invalidate(resetClient)
)
const aiModel = new AiModel(config, new AiLogger(config))

const model = await aiModel.ensure()
config.setModel('gpt-4.1') // Tái sử dụng nhà máy nhà cung cấp đã lưu đệm
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};