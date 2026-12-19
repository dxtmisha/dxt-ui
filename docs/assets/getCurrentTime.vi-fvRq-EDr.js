import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/getCurrentTime - Lấy thời gian hiện tại`}),`
`,c.jsx(n.h1,{id:`getcurrenttime`,children:c.jsx(n.code,{children:`getCurrentTime`})}),`
`,c.jsx(n.p,{children:`Trả về thời gian hiện tại tính bằng mili giây.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo (SSR):`}),` Việc sử dụng hàm này để render trong SSR gần như chắc chắn sẽ dẫn đến lỗi hydration mismatch vì dấu thời gian (timestamp) trên máy chủ sẽ khác với dấu thời gian trên máy khách.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Hàm này là một wrapper bao quanh `,c.jsx(n.code,{children:`Date.now()`}),` và cho phép bạn nhanh chóng lấy dấu thời gian (timestamp).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Thời gian hiện tại tính bằng mili giây.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getCurrentTime } from '@dxtmisha/functional-basic'

const time = getCurrentTime()
// Kết quả: 1710498600000 (ví dụ)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};