import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/aiProviderAntigravity - Factory nhà cung cấp Google Antigravity CLI`}),`
`,c.jsx(n.h1,{id:`aiproviderantigravity`,children:c.jsx(n.code,{children:`aiProviderAntigravity`})}),`
`,c.jsxs(n.p,{children:[`Hàm bọc khởi tạo lười cho nhà cung cấp `,c.jsxs(n.strong,{children:[`Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`)`]}),`. Khởi tạo `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` với `,c.jsx(n.code,{children:`options?.options?.providerOptions`}),` và trả về factory nhà cung cấp `,c.jsx(n.strong,{children:`Vercel AI SDK v4`}),` (`,c.jsx(n.code,{children:`AiProviderFactory`}),`).`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Khởi tạo đối tượng `,c.jsx(n.code,{children:`new AiAntigravityCLI(options?.options?.providerOptions)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`.createFactory()`}),` để trả về `,c.jsx(n.code,{children:`AiProviderFactory`}),` có thể gọi trực tiếp, hoạt động dựa trên tiến trình `,c.jsx(n.code,{children:`agy`}),` CLI cục bộ.`]}),`
`,c.jsxs(n.li,{children:[`Tương thích sẵn với `,c.jsx(n.code,{children:`AiConfig`}),` / `,c.jsx(n.code,{children:`AiSingle`}),` (dưới dạng nhà cung cấp `,c.jsx(n.code,{children:`'antigravity'`}),` tích hợp hoặc hàm tùy chỉnh) mà không cần cài thêm gói SDK ngoài hay khóa API.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiConfigOptions`}),` — Tùy chọn cấu hình client:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiOptions`}),` — Tùy chọn sinh nội dung bổ sung:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiAntigravityCliOptions`}),` — Các tùy chọn truyền vào `,c.jsx(n.code,{children:`AiAntigravityCLI`}),` (ví dụ: `,c.jsx(n.code,{children:`binary`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`extraArgs`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiProviderFactory>`}),` — Promise trả về factory nhà cung cấp Antigravity CLI đã khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { aiProviderAntigravity } from '@dxtmisha/ai'

const factory = await aiProviderAntigravity({
  options: {
    providerOptions: {
      cwd: '/path/to/workspace',
      timeout: 60_000
    }
  }
})

const model = factory('gemini-2.5-pro')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};