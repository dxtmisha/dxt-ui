import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/registerCmsErrorCauses - Đăng ký danh mục lỗi CMS`}),`
`,c.jsx(n.h1,{id:`registercmserrorcauses`,children:c.jsx(n.code,{children:`registerCmsErrorCauses`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký các định nghĩa nguyên nhân lỗi nghiệp vụ CMS (`,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`) vào thực thể `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` mục tiêu mà không ghi đè các mục đã tồn tại trước đó. Hàm kiểm tra `,c.jsx(n.code,{children:`errorCenter.has(cause.code, cause.group)`}),` trước khi gọi `,c.jsx(n.code,{children:`errorCenter.add(cause)`}),`, giúp việc khởi tạo lặp lại luôn an toàn và cho phép ứng dụng tùy biến thông báo lỗi trước khi đăng ký.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter: ErrorCenterInstance = ErrorCenter.getItem()`}),` — Thực thể `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` mục tiêu (mặc định dùng `,c.jsx(n.code,{children:`ErrorCenter`}),` toàn cục).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causes: ErrorCenterCauseList = cmsErrorCauseList`}),` — Danh sách mô tả lỗi cần đăng ký (mặc định gồm đầy đủ nhóm lỗi cho `,c.jsx(n.code,{children:`createdOrigins`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`permissions`}),`, `,c.jsx(n.code,{children:`roles`}),`, `,c.jsx(n.code,{children:`users`}),` và `,c.jsx(n.code,{children:`verification`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'
import { registerCmsErrorCauses } from '@dxtmisha/cms-api'

// Đăng ký toàn bộ mô tả lỗi CMS mặc định vào ErrorCenter toàn cục
registerCmsErrorCauses()

// Hoặc đăng ký trong một ErrorCenterInstance tách biệt
const customCenter = new ErrorCenterInstance()
registerCmsErrorCauses(customCenter)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};