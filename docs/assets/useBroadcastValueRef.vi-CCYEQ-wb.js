import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useBroadcastValueRef - Đồng bộ dữ liệu giữa các tab`}),`
`,c.jsx(t.h1,{id:`usebroadcastvalueref`,children:c.jsx(t.code,{children:`useBroadcastValueRef`})}),`
`,c.jsxs(t.p,{children:[`Composable để tạo một biến phản hồi (reactive) mà giá trị của nó được đồng bộ hóa trên tất cả các tab trình duyệt đang mở trong cùng một miền (domain). Nó sử dụng `,c.jsx(t.code,{children:`BroadcastChannel`}),` thông qua lớp `,c.jsx(t.code,{children:`BroadcastMessage`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên duy nhất cho giá trị. Tên này sẽ được sử dụng để tạo kênh giao tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — giá trị mặc định. Có thể là giá trị tĩnh hoặc một hàm.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Trả về:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Ref<T | string | undefined>`}),` — một tham chiếu phản hồi (Ref) cho giá trị. Khi giá trị thay đổi trong một tab, nó sẽ tự động cập nhật trong tất cả các tab khác.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tính năng chính:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Sử dụng mẫu `,c.jsx(t.strong,{children:`Singleton`}),`: gọi nó với cùng một `,c.jsx(t.code,{children:`name`}),` trong cùng một ứng dụng sẽ trả về cùng một phiên bản `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Tự động thêm tiền tố `,c.jsx(t.code,{children:`broadcast--`}),` vào tên.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useBroadcastValueRef } from '@dxtmisha/functional'

// Tab 1
const userStatus = useBroadcastValueRef('user-status', 'offline')
userStatus.value = 'online'

// Tab 2 (cùng domain)
const userStatus = useBroadcastValueRef('user-status', 'offline')
// userStatus.value sẽ tự động trở thành 'online'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};