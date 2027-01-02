import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/getCurrentTime - Lấy thời gian hiện tại`}),`
`,c.jsx(t.h1,{id:`getcurrenttime`,children:c.jsx(t.code,{children:`getCurrentTime`})}),`
`,c.jsx(t.p,{children:`Trả về thời gian hiện tại tính bằng mili giây.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo (SSR):`}),` Việc sử dụng hàm này để render trong SSR gần như chắc chắn sẽ dẫn đến lỗi hydration mismatch vì dấu thời gian (timestamp) trên máy chủ sẽ khác với dấu thời gian trên máy khách.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hàm này là một wrapper bao quanh `,c.jsx(t.code,{children:`Date.now()`}),` và cho phép bạn nhanh chóng lấy dấu thời gian (timestamp).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Thời gian hiện tại tính bằng mili giây.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getCurrentTime } from '@dxtmisha/functional-basic'

const time = getCurrentTime()
// Kết quả: 1710498600000 (ví dụ)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};