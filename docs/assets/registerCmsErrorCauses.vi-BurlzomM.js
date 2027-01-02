import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/registerCmsErrorCauses - Đăng ký danh mục lỗi CMS`}),`
`,c.jsx(t.h1,{id:`registercmserrorcauses`,children:c.jsx(t.code,{children:`registerCmsErrorCauses`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký các định nghĩa nguyên nhân lỗi nghiệp vụ CMS (`,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`) vào thực thể `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` mục tiêu mà không ghi đè các mục đã tồn tại trước đó. Hàm kiểm tra `,c.jsx(t.code,{children:`errorCenter.has(cause.code, cause.group)`}),` trước khi gọi `,c.jsx(t.code,{children:`errorCenter.add(cause)`}),`, giúp việc khởi tạo lặp lại luôn an toàn và cho phép ứng dụng tùy biến thông báo lỗi trước khi đăng ký.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter: ErrorCenterInstance = ErrorCenter.getItem()`}),` — Thực thể `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` mục tiêu (mặc định dùng `,c.jsx(t.code,{children:`ErrorCenter`}),` toàn cục).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causes: ErrorCenterCauseList = cmsErrorCauseList`}),` — Danh sách mô tả lỗi cần đăng ký (mặc định gồm đầy đủ nhóm lỗi cho `,c.jsx(t.code,{children:`createdOrigins`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`users`}),` và `,c.jsx(t.code,{children:`verification`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// Đăng ký toàn bộ mô tả lỗi CMS mặc định vào ErrorCenter toàn cục
registerCmsErrorCauses()

// Hoặc đăng ký trong một ErrorCenterInstance tách biệt
const customCenter = new ErrorCenterInstance()
registerCmsErrorCauses(customCenter)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};