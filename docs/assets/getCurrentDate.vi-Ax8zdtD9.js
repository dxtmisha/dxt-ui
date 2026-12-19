import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/getCurrentDate - Lấy ngày hiện tại`}),`
`,c.jsx(n.h1,{id:`getcurrentdate`,children:c.jsx(n.code,{children:`getCurrentDate`})}),`
`,c.jsxs(n.p,{children:[`Trả về ngày hiện tại theo định dạng được chỉ định. Hàm này là một wrapper bao quanh lớp `,c.jsx(n.code,{children:`Datetime`}),` và cho phép bạn nhanh chóng lấy chuỗi thời gian hiện tại đã được định dạng.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo (SSR):`}),` Việc sử dụng hàm này để render trong SSR có thể dẫn đến lỗi hydration mismatch vì thời gian hoặc múi giờ trên máy chủ có thể khác với thời gian trên máy khách. Khuyến khích chỉ sử dụng hàm này bên trong các hook phía máy khách (ví dụ: `,c.jsx(n.code,{children:`onMounted`}),` trong Vue hoặc `,c.jsx(n.code,{children:`useEffect`}),` trong React).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format?: GeoDate`}),` — loại định dạng ngày đầu ra (mặc định là `,c.jsx(n.code,{children:`'datetime'`}),`). Hỗ trợ các giá trị: `,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'full'`}),` và các giá trị khác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone?: boolean`}),` — thêm độ lệch múi giờ (mặc định: `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string`}),` — Ngày hiện tại theo định dạng được chỉ định.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getCurrentDate } from '@dxtmisha/functional-basic'

// Định dạng chuẩn (datetime có độ lệch múi giờ)
const now = getCurrentDate()
// Kết quả: "2024-03-15T14:30:00+03:00"

// Không có độ lệch múi giờ
const local = getCurrentDate('datetime', false)
// Kết quả: "2024-03-15T14:30:00"

// Chỉ ngày
const date = getCurrentDate('date')
// Kết quả: "2024-03-15"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};