import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/getCurrentTime - Lấy thời gian hiện tại`}),`
`,c.jsx(r.h1,{id:`getcurrenttime`,children:c.jsx(r.code,{children:`getCurrentTime`})}),`
`,c.jsx(r.p,{children:`Trả về thời gian hiện tại tính bằng mili giây.`}),`
`,c.jsxs(r.blockquote,{children:[`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Cảnh báo (SSR):`}),` Việc sử dụng hàm này để render trong SSR gần như chắc chắn sẽ dẫn đến lỗi hydration mismatch vì dấu thời gian (timestamp) trên máy chủ sẽ khác với dấu thời gian trên máy khách.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[`Hàm này là một wrapper bao quanh `,c.jsx(r.code,{children:`Date.now()`}),` và cho phép bạn nhanh chóng lấy dấu thời gian (timestamp).`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`number`}),` — Thời gian hiện tại tính bằng mili giây.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getCurrentTime } from '@dxtmisha/functional-basic'

const time = getCurrentTime()
// Kết quả: 1710498600000 (ví dụ)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};