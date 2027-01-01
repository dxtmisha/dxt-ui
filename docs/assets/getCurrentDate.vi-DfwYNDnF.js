import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Ngày & Giờ/getCurrentDate - Lấy ngày hiện tại`}),`
`,c.jsx(t.h1,{id:`getcurrentdate`,children:c.jsx(t.code,{children:`getCurrentDate`})}),`
`,c.jsxs(t.p,{children:[`Trả về ngày hiện tại theo định dạng được chỉ định. Hàm này là một wrapper bao quanh lớp `,c.jsx(t.code,{children:`Datetime`}),` và cho phép bạn nhanh chóng lấy chuỗi thời gian hiện tại đã được định dạng.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo (SSR):`}),` Việc sử dụng hàm này để render trong SSR có thể dẫn đến lỗi hydration mismatch vì thời gian hoặc múi giờ trên máy chủ có thể khác với thời gian trên máy khách. Khuyến khích chỉ sử dụng hàm này bên trong các hook phía máy khách (ví dụ: `,c.jsx(t.code,{children:`onMounted`}),` trong Vue hoặc `,c.jsx(t.code,{children:`useEffect`}),` trong React).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format?: GeoDate`}),` — loại định dạng ngày đầu ra (mặc định là `,c.jsx(t.code,{children:`'datetime'`}),`). Hỗ trợ các giá trị: `,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'full'`}),` và các giá trị khác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone?: boolean`}),` — thêm độ lệch múi giờ (mặc định: `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string`}),` — Ngày hiện tại theo định dạng được chỉ định.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getCurrentDate } from '@dxtmisha/functional-basic'

// Định dạng chuẩn (datetime có độ lệch múi giờ)
const now = getCurrentDate()
// Kết quả: "2024-03-15T14:30:00+03:00"

// Không có độ lệch múi giờ
const local = getCurrentDate('datetime', false)
// Kết quả: "2024-03-15T14:30:00"

// Chỉ ngày
const date = getCurrentDate('date')
// Kết quả: "2024-03-15"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};