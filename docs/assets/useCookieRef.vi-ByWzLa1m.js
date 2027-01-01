import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useCookieRef - Quản lý Cookie`}),`
`,c.jsx(t.h1,{id:`usecookieref`,children:c.jsx(t.code,{children:`useCookieRef`})}),`
`,c.jsxs(t.p,{children:[`Một composable để làm việc với Cookie trình duyệt. Nó cho phép tạo các biến phản ứng tự động đồng bộ hóa với Cookie. Ngoài ra, nó cũng hỗ trợ đồng bộ hóa giữa các tab trình duyệt thông qua `,c.jsx(t.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Trong trình duyệt, các thay đổi giá trị, đối tượng lồng nhau và mảng được gộp để lưu trong chu kỳ cập nhật Vue tiếp theo. Khi SSR, việc ghi diễn ra đồng bộ, kể cả thay đổi trong `,c.jsx(t.code,{children:`setup()`}),`. Phần tích hợp máy chủ cung cấp hàm ghi cookie vào phản hồi HTTP thông qua `,c.jsx(t.code,{children:`CookieStorage.init`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Tên cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — Giá trị mặc định. Có thể là một giá trị tĩnh hoặc một hàm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CookieOptions`}),` — Các tham số bổ sung để quản lý cookie (expires, path, domain, v.v.).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`Ref<T | string | undefined>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Một tham chiếu phản ứng đến giá trị trong cookie.`}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useCookieRef } from '@dxtmisha/functional'

// Tạo tham chiếu đến cookie 'theme' với giá trị mặc định là 'light'
const theme = useCookieRef('theme', 'light', { age: 365 * 24 * 60 * 60 })

// Cập nhật giá trị (tự động lưu vào cookie)
theme.value = 'dark'

// Giá trị sẽ được đồng bộ hóa trên tất cả các tab trình duyệt trong thời gian thực
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};