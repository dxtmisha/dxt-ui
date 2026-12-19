import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiProviders - Sổ đăng ký & Bộ nhớ đệm nhà cung cấp (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-aiproviders`,children:`Lớp AiProviders`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiProviders`}),` là `,c.jsx(n.strong,{children:`sổ đăng ký tĩnh & bộ nhớ đệm kết nối`}),` cho các hàm bọc nhà cung cấp AI khởi tạo lười (`,c.jsx(n.code,{children:`AiProviderWrapper`}),`) dùng với `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` và Vercel AI SDK. Lớp quản lý việc đăng ký nhà cung cấp, lưu bộ nhớ đệm tất định theo thông số kết nối và tự động xóa bộ nhớ đệm khi cập nhật hoặc khởi tạo thất bại.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đăng ký nhà cung cấp khởi tạo lười`}),` — lưu các hàm nhập SDK động (`,c.jsx(n.code,{children:`aiProviderOpenAi`}),`, `,c.jsx(n.code,{children:`aiProviderClaude`}),`, `,c.jsx(n.code,{children:`aiProviderGoogle`}),`, `,c.jsx(n.code,{children:`aiProviderAntigravity`}),` hoặc hàm tùy chỉnh) mà không tải sẵn các SDK không dùng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm kết nối LRU tất định`}),` — lưu tối đa `,c.jsx(n.code,{children:`128`}),` promise client (LRU) theo `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),` và `,c.jsx(n.code,{children:`options.providerOptions`}),` đã sắp xếp khóa đệ quy (phân biệt chính xác tham chiếu dùng chung DAG và vòng lặp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự xóa khi lỗi`}),` — tự động loại bỏ promise bị từ chối khỏi bộ nhớ đệm để lần gọi sau có thể thử lại bình thường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`API tĩnh nối tiếp`}),` — `,c.jsx(n.code,{children:`add()`}),`, `,c.jsx(n.code,{children:`addList()`}),`, `,c.jsx(n.code,{children:`remove()`}),` và `,c.jsx(n.code,{children:`reset()`}),` đều trả về `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-sổ-đăng-ký`,children:`Kiểm tra sổ đăng ký`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.has(name: string): boolean`}),` — Kiểm tra xem hàm bọc nhà cung cấp có được đăng ký dưới tên `,c.jsx(n.code,{children:`name`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.get(name: string): AiProviderWrapper | undefined`}),` — Trả về hàm bọc nhà cung cấp theo `,c.jsx(n.code,{children:`name`}),` nếu tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.getAll(): AiProviderMap`}),` — Trả về bản sao nông của toàn bộ từ điển hàm bọc đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.getNames(): string[]`}),` — Trả về mảng tên các nhà cung cấp đã đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đăng-ký--vòng-đời`,children:`Đăng ký & Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.add(name: string, wrapper: AiProviderWrapper): typeof AiProviders`}),` — Thêm hoặc thay thế hàm bọc nhà cung cấp và xóa bộ nhớ đệm của nhà cung cấp đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.addList(wrappers: AiProviderMap): typeof AiProviders`}),` — Đăng ký nhiều hàm bọc nhà cung cấp từ một đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.remove(name: string): typeof AiProviders`}),` — Xóa hàm bọc nhà cung cấp và bộ nhớ đệm liên quan.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.reset(): typeof AiProviders`}),` — Xóa toàn bộ hàm bọc đã đăng ký và bộ nhớ đệm thực thể.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`AiProviders.resolve(config: AiConfigOptions): Promise<AiProviderClient | undefined>`}),` — Khởi tạo và lưu bộ nhớ đệm nhà máy cung cấp hoặc `,c.jsx(n.code,{children:`LanguageModel`}),` theo cấu hình kết nối, trả về `,c.jsx(n.code,{children:`undefined`}),` nếu `,c.jsx(n.code,{children:`config.provider`}),` chưa đăng ký.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  antigravity: aiProviderAntigravity
})

const factory = await AiProviders.resolve({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};