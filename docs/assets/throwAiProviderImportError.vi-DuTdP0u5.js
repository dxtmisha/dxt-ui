import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/throwAiProviderImportError - Lỗi thiếu SDK của nhà cung cấp`}),`
`,c.jsx(t.h1,{id:`throwaiproviderimporterror`,children:c.jsx(t.code,{children:`throwAiProviderImportError`})}),`
`,c.jsxs(t.p,{children:[`Ghi nhận lỗi nạp SDK của nhà cung cấp qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và ném `,c.jsx(t.code,{children:`ErrorCenterError`}),` kèm hướng dẫn cài đặt. Các hàm bọc nhà cung cấp đám mây gọi hàm này khi không thể nạp peer dependency tùy chọn của chúng.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Ghi nhận nguyên nhân với `,c.jsx(t.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(t.code,{children:`code: 'sdkUnavailable'`}),` và thông báo nêu tên gói cần cài đặt.`]}),`
`,c.jsxs(t.li,{children:[`Giữ lỗi nạp gốc trong `,c.jsx(t.code,{children:`details`}),` và `,c.jsx(t.code,{children:`cause`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ném lại `,c.jsx(t.code,{children:`ErrorCenterError`}),` nhận vào mà không thay đổi và không ghi nhận hai lần.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — Tên gói SDK không nạp được.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — Lỗi nạp gốc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`never`}),` — Hàm luôn ném lỗi.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { throwAiProviderImportError } from '@dxtmisha/ai'

try {
  await import('@ai-sdk/openai')
} catch (error) {
  throwAiProviderImportError('@ai-sdk/openai', error)
  // ErrorCenterError: Failed to load "@ai-sdk/openai". Make sure it is installed: npm install @ai-sdk/openai
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};