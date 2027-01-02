import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiProviders - Sổ đăng ký & Bộ nhớ đệm nhà cung cấp (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-aiproviders`,children:`Lớp AiProviders`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiProviders`}),` là `,c.jsx(t.strong,{children:`sổ đăng ký tĩnh & bộ nhớ đệm kết nối`}),` cho các hàm bọc nhà cung cấp AI khởi tạo lười (`,c.jsx(t.code,{children:`AiProviderWrapper`}),`) dùng với `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` và Vercel AI SDK. Lớp quản lý việc đăng ký nhà cung cấp, lưu bộ nhớ đệm tất định theo thông số kết nối và tự động xóa bộ nhớ đệm khi cập nhật hoặc khởi tạo thất bại.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đăng ký nhà cung cấp khởi tạo lười`}),` — lưu các hàm nhập SDK động (`,c.jsx(t.code,{children:`aiProviderOpenAi`}),`, `,c.jsx(t.code,{children:`aiProviderClaude`}),`, `,c.jsx(t.code,{children:`aiProviderGoogle`}),`, `,c.jsx(t.code,{children:`aiProviderAntigravity`}),` hoặc hàm tùy chỉnh) mà không tải sẵn các SDK không dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm kết nối LRU tất định`}),` — lưu tối đa `,c.jsx(t.code,{children:`128`}),` promise client (LRU) theo `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),` và `,c.jsx(t.code,{children:`options.providerOptions`}),` đã sắp xếp khóa đệ quy (phân biệt chính xác tham chiếu dùng chung DAG và vòng lặp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự xóa khi lỗi`}),` — tự động loại bỏ promise bị từ chối khỏi bộ nhớ đệm để lần gọi sau có thể thử lại bình thường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API tĩnh nối tiếp`}),` — `,c.jsx(t.code,{children:`add()`}),`, `,c.jsx(t.code,{children:`addList()`}),`, `,c.jsx(t.code,{children:`remove()`}),` và `,c.jsx(t.code,{children:`reset()`}),` đều trả về `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-sổ-đăng-ký`,children:`Kiểm tra sổ đăng ký`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.has(name: string): boolean`}),` — Kiểm tra xem hàm bọc nhà cung cấp có được đăng ký dưới tên `,c.jsx(t.code,{children:`name`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.get(name: string): AiProviderWrapper | undefined`}),` — Trả về hàm bọc nhà cung cấp theo `,c.jsx(t.code,{children:`name`}),` nếu tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.getAll(): AiProviderMap`}),` — Trả về bản sao nông của toàn bộ từ điển hàm bọc đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.getNames(): string[]`}),` — Trả về mảng tên các nhà cung cấp đã đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đăng-ký--vòng-đời`,children:`Đăng ký & Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.add(name: string, wrapper: AiProviderWrapper): typeof AiProviders`}),` — Thêm hoặc thay thế hàm bọc nhà cung cấp và xóa bộ nhớ đệm của nhà cung cấp đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.addList(wrappers: AiProviderMap): typeof AiProviders`}),` — Đăng ký nhiều hàm bọc nhà cung cấp từ một đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.remove(name: string): typeof AiProviders`}),` — Xóa hàm bọc nhà cung cấp và bộ nhớ đệm liên quan.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.reset(): typeof AiProviders`}),` — Xóa toàn bộ hàm bọc đã đăng ký và bộ nhớ đệm thực thể.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`AiProviders.resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>`}),` — Khởi tạo và lưu bộ nhớ đệm nhà máy cung cấp hoặc `,c.jsx(t.code,{children:`LanguageModel`}),` theo cấu hình kết nối, trả về `,c.jsx(t.code,{children:`undefined`}),` nếu `,c.jsx(t.code,{children:`config.provider`}),` chưa đăng ký.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  antigravity: aiProviderAntigravity
})

const factory = await AiProviders.resolve({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};