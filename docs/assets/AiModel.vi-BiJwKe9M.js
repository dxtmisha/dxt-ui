import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiModel - Trình quản lý mô hình ngôn ngữ khởi tạo lười`}),`
`,c.jsx(n.h1,{id:`lớp-aimodel`,children:`Lớp AiModel`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiModel`}),` quản lý quá trình khởi tạo lười, lưu bộ nhớ đệm, chuyển đổi mô hình và làm mới thực thể `,c.jsx(n.code,{children:`LanguageModel`}),` của Vercel AI SDK thông qua `,c.jsx(n.code,{children:`AiProviders`}),`, `,c.jsx(n.code,{children:`AiConfig`}),` và `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười`}),` — chỉ khởi tạo provider client ở lần gọi `,c.jsx(n.code,{children:`ensure()`}),` đầu tiên và ghi thông tin chẩn đoán qua `,c.jsx(n.code,{children:`AiLogger`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi mô hình nhanh`}),` — khi hàm bọc trả về nhà máy (`,c.jsx(n.code,{children:`AiProviderFactory`}),`), `,c.jsx(n.code,{children:`invalidate(false)`}),` chuyển sang `,c.jsx(n.code,{children:`model`}),` mới đồng bộ mà không cần tạo lại provider client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chống tranh chấp & gọi trùng đồng thời`}),` — gộp các lệnh gọi `,c.jsx(n.code,{children:`ensure()`}),` song song qua `,c.jsx(n.code,{children:`initPromise`}),`, đọc `,c.jsx(n.code,{children:`config.getModel()`}),` mới nhất sau khi tải xong và theo dõi bộ đếm hủy đơn điệu (`,c.jsx(n.code,{children:`initVersion`}),`) để các lệnh khởi tạo cũ không ghi đè trạng thái mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ cả Factory và Model trực tiếp`}),` — tương thích mượt mà với cả `,c.jsx(n.code,{children:`AiProviderFactory`}),` lẫn `,c.jsx(n.code,{children:`LanguageModel`}),` cụ thể.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiModel(config: AiConfig, logger: AiLogger)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình AI client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger: AiLogger`}),` — trình ghi nhật ký chẩn đoán gắn với cùng cấu hình.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): LanguageModel | undefined`}),` — Trả về thực thể `,c.jsx(n.code,{children:`LanguageModel`}),` hiện tại hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu chưa khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ensure(): Promise<LanguageModel | undefined>`}),` — Khởi tạo lười và lưu bộ nhớ đệm `,c.jsx(n.code,{children:`LanguageModel`}),` qua `,c.jsx(n.code,{children:`AiProviders.resolve()`}),`, ghi nhật ký thông tin khi thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`invalidate(resetClient?: boolean): void`}),` — Đặt lại cả `,c.jsx(n.code,{children:`LanguageModel`}),` và `,c.jsx(n.code,{children:`providerFactory`}),` khi `,c.jsx(n.code,{children:`resetClient`}),` là `,c.jsx(n.code,{children:`true`}),`; ngược lại gọi lại nhà máy đã lưu với `,c.jsx(n.code,{children:`config.getModel()`}),` mới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger, AiModel, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const config = new AiConfig(
  { provider: 'openai', key: process.env.OPENAI_API_KEY, model: 'gpt-4o' },
  resetClient => aiModel.invalidate(resetClient)
)
const aiModel = new AiModel(config, new AiLogger(config))

const model = await aiModel.ensure()
config.setModel('gpt-4.1') // Tái sử dụng nhà máy nhà cung cấp đã lưu đệm
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};