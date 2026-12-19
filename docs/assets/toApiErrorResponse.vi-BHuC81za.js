import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/toApiErrorResponse - Chuẩn hóa phản hồi lỗi API`}),`
`,c.jsx(n.h1,{id:`toapierrorresponse`,children:c.jsx(n.code,{children:`toApiErrorResponse`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi mọi ngoại lệ bị bắt hoặc giá trị lỗi bất kỳ thành đối tượng chuẩn `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`), tương thích với `,c.jsx(n.code,{children:`ApiDataValidation`}),` và `,c.jsx(n.code,{children:`isApiSuccess()`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Hàm giữ nguyên mã và thông báo nghiệp vụ từ `,c.jsx(n.code,{children:`ErrorCenterError`}),`, lấy `,c.jsx(n.code,{children:`error.message`}),` với các thể hiện `,c.jsx(n.code,{children:`Error`}),` tiêu chuẩn, chấp nhận trực tiếp chuỗi khác rỗng và ẩn an toàn các đối tượng lạ hoặc giá trị rỗng bằng `,c.jsx(n.code,{children:`'SERVER_ERROR'`}),` / `,c.jsx(n.code,{children:`'Internal server error'`}),` mà không làm rò rỉ stack trace hay chi tiết nội bộ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — Giá trị lỗi hoặc ngoại lệ tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` — Đối tượng lỗi API đã chuẩn hóa:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: 'error'`}),` — Trạng thái lỗi ngữ nghĩa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string | number`}),` — Mã nghiệp vụ từ `,c.jsx(n.code,{children:`ErrorCenterError`}),` hoặc `,c.jsx(n.code,{children:`'SERVER_ERROR'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: string`}),` — Thông báo lỗi dễ đọc hoặc `,c.jsx(n.code,{children:`'Internal server error'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from '@dxtmisha/cms-api'

toApiErrorResponse(new ErrorCenterError({ group: 'cms-user', code: 'notFound' }))
// { status: 'error', code: 'notFound', message: 'notFound' }

toApiErrorResponse(new Error('Database timeout'))
// { status: 'error', code: 'SERVER_ERROR', message: 'Database timeout' }

toApiErrorResponse()
// { status: 'error', code: 'SERVER_ERROR', message: 'Internal server error' }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};