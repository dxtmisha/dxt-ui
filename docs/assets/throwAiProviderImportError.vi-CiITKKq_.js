import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/throwAiProviderImportError - Lỗi thiếu SDK của nhà cung cấp`}),`
`,c.jsx(n.h1,{id:`throwaiproviderimporterror`,children:c.jsx(n.code,{children:`throwAiProviderImportError`})}),`
`,c.jsxs(n.p,{children:[`Ghi nhận lỗi nạp SDK của nhà cung cấp qua `,c.jsx(n.code,{children:`ErrorCenter`}),` và ném `,c.jsx(n.code,{children:`ErrorCenterError`}),` kèm hướng dẫn cài đặt. Các hàm bọc nhà cung cấp đám mây gọi hàm này khi không thể nạp peer dependency tùy chọn của chúng.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Ghi nhận nguyên nhân với `,c.jsx(n.code,{children:`group: 'ai-providers'`}),`, `,c.jsx(n.code,{children:`code: 'sdkUnavailable'`}),` và thông báo nêu tên gói cần cài đặt.`]}),`
`,c.jsxs(n.li,{children:[`Giữ lỗi nạp gốc trong `,c.jsx(n.code,{children:`details`}),` và `,c.jsx(n.code,{children:`cause`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ném lại `,c.jsx(n.code,{children:`ErrorCenterError`}),` nhận vào mà không thay đổi và không ghi nhận hai lần.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageName: string`}),` — Tên gói SDK không nạp được.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — Lỗi nạp gốc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`never`}),` — Hàm luôn ném lỗi.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { throwAiProviderImportError } from '@dxtmisha/ai'

try {
  await import('@ai-sdk/openai')
} catch (error) {
  throwAiProviderImportError('@ai-sdk/openai', error)
  // ErrorCenterError: Failed to load "@ai-sdk/openai". Make sure it is installed: npm install @ai-sdk/openai
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};