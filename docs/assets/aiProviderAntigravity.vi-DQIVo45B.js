import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/aiProviderAntigravity - Factory nhà cung cấp Google Antigravity CLI`}),`
`,c.jsx(t.h1,{id:`aiproviderantigravity`,children:c.jsx(t.code,{children:`aiProviderAntigravity`})}),`
`,c.jsxs(t.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsxs(t.strong,{children:[`Google Antigravity CLI (`,c.jsx(t.code,{children:`agy`}),`)`]}),`. Khởi tạo `,c.jsx(t.code,{children:`AiAntigravityCLI`}),` với `,c.jsx(t.code,{children:`options?.options?.providerOptions`}),` và trả về factory nhà cung cấp `,c.jsx(t.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(t.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Khởi tạo đối tượng `,c.jsx(t.code,{children:`new AiAntigravityCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Gọi `,c.jsx(t.code,{children:`.createFactory()`}),` để trả về `,c.jsx(t.code,{children:`AiProviderFactory`}),` có thể gọi trực tiếp, hoạt động dựa trên tiến trình `,c.jsx(t.code,{children:`agy`}),` CLI cục bộ.`]}),`
`,c.jsxs(t.li,{children:[`Tương thích sẵn với `,c.jsx(t.code,{children:`AiConfig`}),` / `,c.jsx(t.code,{children:`AiSingle`}),` (dưới dạng nhà cung cấp `,c.jsx(t.code,{children:`'antigravity'`}),` tích hợp hoặc hàm tùy chỉnh) mà không cần cài thêm gói SDK ngoài hay khóa API.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiOptions`}),` — Tùy chọn sinh nội dung bổ sung:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiAntigravityCliOptions`}),` — Các tùy chọn truyền vào `,c.jsx(t.code,{children:`AiAntigravityCLI`}),` (ví dụ: `,c.jsx(t.code,{children:`binary`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`extraArgs`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Antigravity CLI đã khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { aiProviderAntigravity } from '@dxtmisha/ai'

const factory = await aiProviderAntigravity({
  options: {
    providerOptions: {
      cwd: '/path/to/workspace',
      timeout: 60_000
    }
  }
})

const model = factory('gemini-2.5-pro')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};