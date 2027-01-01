import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/toAiProviderSettings - Trích xuất cài đặt SDK nhà cung cấp`}),`
`,c.jsx(t.h1,{id:`toaiprovidersettings`,children:c.jsx(t.code,{children:`toAiProviderSettings`})}),`
`,c.jsxs(t.p,{children:[`Trích xuất các cài đặt khởi tạo SDK nhà cung cấp chuẩn của `,c.jsx(t.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(t.code,{children:`apiKey`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`) từ `,c.jsx(t.code,{children:`AiConfigOptions`}),`.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Ánh xạ `,c.jsx(t.code,{children:`options.key`}),` sang `,c.jsx(t.code,{children:`apiKey`}),` và `,c.jsx(t.code,{children:`options.baseURL`}),` sang `,c.jsx(t.code,{children:`baseURL`}),` chỉ khi chúng là chuỗi không rỗng (bỏ qua giá trị rỗng hoặc `,c.jsx(t.code,{children:`undefined`}),` để SDK nhà cung cấp có thể dùng biến môi trường mặc định).`]}),`
`,c.jsxs(t.li,{children:[`Sao chép nông `,c.jsx(t.code,{children:`options.headers`}),` (`,c.jsx(t.code,{children:`{ ...options.headers }`}),`) khi được cung cấp nhằm tránh làm biến đổi đối tượng gốc của người gọi.`]}),`
`,c.jsxs(t.li,{children:[`Trả về đối tượng rỗng `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`options`}),` không được truyền hoặc không có trường phù hợp.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — Khóa API của nhà cung cấp (ánh xạ sang `,c.jsx(t.code,{children:`apiKey`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc API tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh cho yêu cầu.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiProviderSettings`}),` — Đối tượng cài đặt SDK nhà cung cấp đã chuẩn hóa:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiKey?: string`}),` — Khóa API đã trích xuất (chỉ có khi `,c.jsx(t.code,{children:`options.key`}),` không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — URL gốc đã trích xuất (chỉ có khi `,c.jsx(t.code,{children:`options.baseURL`}),` không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Bản sao nông của các tiêu đề HTTP tùy chỉnh (chỉ có khi `,c.jsx(t.code,{children:`options.headers`}),` được định nghĩa).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiProviderSettings } from '@dxtmisha/ai'

const settings = toAiProviderSettings({
  key: 'sk-example',
  baseURL: 'https://api.example.com/v1',
  headers: { 'X-App': 'dxt-ui' }
})

// {
//   apiKey: 'sk-example',
//   baseURL: 'https://api.example.com/v1',
//   headers: { 'X-App': 'dxt-ui' }
// }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};