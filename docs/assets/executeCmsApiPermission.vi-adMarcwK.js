import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiPermission - Kiểm tra quyền truy cập API`}),`
`,c.jsx(n.h1,{id:`executecmsapipermission`,children:c.jsx(n.code,{children:`executeCmsApiPermission`})}),`
`,c.jsxs(n.p,{children:[`Xác thực người dùng hiện tại qua `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),`, kiểm tra quyền truy cập yêu cầu đối với người dùng đã xác thực và chỉ thực thi `,c.jsx(n.code,{children:`callback(authResult)`}),` khi được cấp quyền. Sử dụng cấu hình toàn cục từ `,c.jsx(n.code,{children:`CmsAuth.init()`}),` (không ghi đè `,c.jsx(n.code,{children:`authConfig`}),` cục bộ).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Khi xác thực thất bại, trả về `,c.jsx(n.code,{children:`{ status: 'error', code: 'unauthorized', message }`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khi thiếu quyền, ném lỗi `,c.jsx(n.code,{children:`cms-auth:forbidden`}),` và trả về `,c.jsx(n.code,{children:`{ status: 'error', code: 'forbidden', message }`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Khi được phép truy cập, gọi `,c.jsx(n.code,{children:`callback(authResult)`}),` và trả về trực tiếp `,c.jsx(n.code,{children:`CmsApiResponse<TResult>`}),` mà không bọc hai lần.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permission: CmsPermissionRequirement`}),` — quy tắc kiểm tra quyền truy cập:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — một mã quyền bắt buộc (`,c.jsx(n.code,{children:`user.hasPermission`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly string[]`}),` — danh sách mã quyền hợp lệ; chỉ cần khớp ít nhất một mã (`,c.jsx(n.code,{children:`user.hasAnyPermission`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>`}),` — hàm kiểm tra đồng bộ hoặc bất đồng bộ tùy chỉnh.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>`}),` — thao tác API được thực thi sau khi xác thực quyền thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-kiểu-generic`,children:`Ràng buộc kiểu generic`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult`}),` — kiểu dữ liệu bên trong `,c.jsx(n.code,{children:`CmsApiResponse<TResult>`}),` do `,c.jsx(n.code,{children:`callback`}),` trả về.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — kết quả từ `,c.jsx(n.code,{children:`callback`}),` khi được phép, hoặc phản hồi lỗi chuẩn (`,c.jsx(n.code,{children:`unauthorized`}),` / `,c.jsx(n.code,{children:`forbidden`}),`).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  CmsRoleManager,
  executeCmsApiListCreatedOrigin,
  executeCmsApiPermission,
  getCmsAdminPermissions
} from '@dxtmisha/cms-api'

// 1. Danh sách quyền quản trị viên
const rolesResponse = await executeCmsApiPermission(
  getCmsAdminPermissions(),
  () => executeCmsApiListCreatedOrigin(database => new CmsRoleManager(database))
)

// 2. Một mã quyền duy nhất
const singleResponse = await executeCmsApiPermission(
  'content:read',
  async authResult => ({
    status: 'success',
    data: { userId: authResult.data.user.id }
  })
)

// 3. Hàm kiểm tra bất đồng bộ tùy chỉnh
const customResponse = await executeCmsApiPermission(
  async user => await user.hasRole('editor'),
  async () => ({ status: 'success', data: true })
)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};