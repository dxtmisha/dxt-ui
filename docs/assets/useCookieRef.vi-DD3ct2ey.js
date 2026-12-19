import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useCookieRef - Quản lý Cookie`}),`
`,c.jsx(n.h1,{id:`usecookieref`,children:c.jsx(n.code,{children:`useCookieRef`})}),`
`,c.jsxs(n.p,{children:[`Một composable để làm việc với Cookie trình duyệt. Nó cho phép tạo các biến phản ứng tự động đồng bộ hóa với Cookie. Ngoài ra, nó cũng hỗ trợ đồng bộ hóa giữa các tab trình duyệt thông qua `,c.jsx(n.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Trong trình duyệt, các thay đổi giá trị, đối tượng lồng nhau và mảng được gộp để lưu trong chu kỳ cập nhật Vue tiếp theo. Khi SSR, việc ghi diễn ra đồng bộ, kể cả thay đổi trong `,c.jsx(n.code,{children:`setup()`}),`. Phần tích hợp máy chủ cung cấp hàm ghi cookie vào phản hồi HTTP thông qua `,c.jsx(n.code,{children:`CookieStorage.init`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — Giá trị mặc định. Có thể là một giá trị tĩnh hoặc một hàm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — Các tham số bổ sung để quản lý cookie (expires, path, domain, v.v.).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`Ref<T | string | undefined>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Một tham chiếu phản ứng đến giá trị trong cookie.`}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useCookieRef } from '@dxtmisha/functional'

// Tạo tham chiếu đến cookie 'theme' với giá trị mặc định là 'light'
const theme = useCookieRef('theme', 'light', { age: 365 * 24 * 60 * 60 })

// Cập nhật giá trị (tự động lưu vào cookie)
theme.value = 'dark'

// Giá trị sẽ được đồng bộ hóa trên tất cả các tab trình duyệt trong thời gian thực
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};