import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/nitro-basic/Functions/getContextValue - Lấy giá trị ngữ cảnh`}),`
`,c.jsx(r.h1,{id:`getcontextvalue`,children:c.jsx(r.code,{children:`getContextValue`})}),`
`,c.jsx(r.p,{children:`Một hàm tiện ích giúp truy xuất một giá trị cụ thể từ ngữ cảnh ứng dụng Server-Side Rendering (SSR) đang hoạt động dựa trên tên khóa của nó.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`key: string`}),` — Khóa của giá trị cần truy xuất (ví dụ: `,c.jsx(r.code,{children:`'headers'`}),`, `,c.jsx(r.code,{children:`'storage'`}),`, hoặc `,c.jsx(r.code,{children:`'cookie'`}),`).`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`T | undefined`}),` — Giá trị ngữ cảnh được truy xuất, hoặc `,c.jsx(r.code,{children:`undefined`}),` nếu ngữ cảnh không hoạt động hoặc khóa không tồn tại.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getContextValue } from '@dxtmisha/nitro-basic'

// Lấy cookie hoặc headers từ ngữ cảnh yêu cầu đang hoạt động trong quá trình SSR:
const cookies = getContextValue<string>('cookie')
const headers = getContextValue<Headers>('headers')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};