import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/toAiProviderSettings - Trích xuất cài đặt SDK nhà cung cấp`}),`
`,c.jsx(n.h1,{id:`toaiprovidersettings`,children:c.jsx(n.code,{children:`toAiProviderSettings`})}),`
`,c.jsxs(n.p,{children:[`Trích xuất các cài đặt khởi tạo SDK nhà cung cấp chuẩn của `,c.jsx(n.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`) từ `,c.jsx(n.code,{children:`AiConfigOptions`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Ánh xạ `,c.jsx(n.code,{children:`options.key`}),` sang `,c.jsx(n.code,{children:`apiKey`}),` và `,c.jsx(n.code,{children:`options.baseURL`}),` sang `,c.jsx(n.code,{children:`baseURL`}),` chỉ khi chúng là chuỗi không rỗng (bỏ qua giá trị rỗng hoặc `,c.jsx(n.code,{children:`undefined`}),` để SDK nhà cung cấp có thể dùng biến môi trường mặc định).`]}),`
`,c.jsxs(n.li,{children:[`Sao chép nông `,c.jsx(n.code,{children:`options.headers`}),` (`,c.jsx(n.code,{children:`{ ...options.headers }`}),`) khi được cung cấp nhằm tránh làm biến đổi đối tượng gốc của người gọi.`]}),`
`,c.jsxs(n.li,{children:[`Trả về đối tượng rỗng `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`options`}),` không được truyền hoặc không có trường phù hợp.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API của nhà cung cấp (ánh xạ sang `,c.jsx(n.code,{children:`apiKey`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh cho yêu cầu.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiProviderSettings`}),` — Đối tượng cài đặt SDK nhà cung cấp đã chuẩn hóa:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiKey?: string`}),` — Khóa API đã trích xuất (chỉ có khi `,c.jsx(n.code,{children:`options.key`}),` không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc đã trích xuất (chỉ có khi `,c.jsx(n.code,{children:`options.baseURL`}),` không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Bản sao nông của các tiêu đề HTTP tùy chỉnh (chỉ có khi `,c.jsx(n.code,{children:`options.headers`}),` được định nghĩa).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiProviderSettings } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};