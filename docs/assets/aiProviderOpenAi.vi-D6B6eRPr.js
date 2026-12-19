import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderOpenAi - Factory nhà cung cấp OpenAI`}),`
`,c.jsx(n.h1,{id:`aiprovideropenai`,children:c.jsx(n.code,{children:`aiProviderOpenAi`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsx(n.strong,{children:`OpenAI (ChatGPT)`}),` thông qua `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`. Tự động nạp động `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` tại thời điểm chạy và khởi tạo `,c.jsx(n.code,{children:`createOpenAI`}),` bằng các cài đặt đã chuẩn hóa từ `,c.jsx(n.code,{children:`toAiProviderSettings`}),`.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Nạp lười `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` bằng `,c.jsx(n.code,{children:`import()`}),` động, giữ gói này như một peer dependency tùy chọn cho đến khi thực sự được gọi.`]}),`
`,c.jsxs(n.li,{children:[`Trích xuất `,c.jsx(n.code,{children:`apiKey`}),`, `,c.jsx(n.code,{children:`baseURL`}),` và `,c.jsx(n.code,{children:`headers`}),` từ `,c.jsx(n.code,{children:`options`}),` thông qua `,c.jsx(n.code,{children:`toAiProviderSettings(options)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khởi tạo và trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` do `,c.jsx(n.code,{children:`createOpenAI(...)`}),` tạo ra.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API OpenAI (mặc định dùng `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),` nếu bỏ trống).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tương thích OpenAI tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các tiêu đề HTTP tùy chỉnh.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp OpenAI đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderOpenAi } from '@dxtmisha/ai'

const factory = await aiProviderOpenAi({
  key: process.env.OPENAI_API_KEY,
  baseURL: 'https://api.openai.com/v1'
})

const model = factory('gpt-4o')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};