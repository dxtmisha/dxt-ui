import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/toApiErrorResponse - Chuẩn hóa phản hồi lỗi API`}),`
`,c.jsx(t.h1,{id:`toapierrorresponse`,children:c.jsx(t.code,{children:`toApiErrorResponse`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi mọi ngoại lệ bị bắt hoặc giá trị lỗi bất kỳ thành đối tượng chuẩn `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`), tương thích với `,c.jsx(t.code,{children:`ApiDataValidation`}),` và `,c.jsx(t.code,{children:`isApiSuccess()`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Hàm giữ nguyên mã và thông báo nghiệp vụ từ `,c.jsx(t.code,{children:`ErrorCenterError`}),`, lấy `,c.jsx(t.code,{children:`error.message`}),` với các thể hiện `,c.jsx(t.code,{children:`Error`}),` tiêu chuẩn, chấp nhận trực tiếp chuỗi khác rỗng và ẩn an toàn các đối tượng lạ hoặc giá trị rỗng bằng `,c.jsx(t.code,{children:`'SERVER_ERROR'`}),` / `,c.jsx(t.code,{children:`'Internal server error'`}),` mà không làm rò rỉ stack trace hay chi tiết nội bộ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — Giá trị lỗi hoặc ngoại lệ tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` — Đối tượng lỗi API đã chuẩn hóa:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: 'error'`}),` — Trạng thái lỗi ngữ nghĩa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string | number`}),` — Mã nghiệp vụ từ `,c.jsx(t.code,{children:`ErrorCenterError`}),` hoặc `,c.jsx(t.code,{children:`'SERVER_ERROR'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: string`}),` — Thông báo lỗi dễ đọc hoặc `,c.jsx(t.code,{children:`'Internal server error'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'
import { toApiErrorResponse } from '@dxtmisha/cms-api'

toApiErrorResponse(new ErrorCenterError({ group: 'cms-user', code: 'notFound' }))
// { status: 'error', code: 'notFound', message: 'notFound' }

toApiErrorResponse(new Error('Database timeout'))
// { status: 'error', code: 'SERVER_ERROR', message: 'Database timeout' }

toApiErrorResponse()
// { status: 'error', code: 'SERVER_ERROR', message: 'Internal server error' }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};