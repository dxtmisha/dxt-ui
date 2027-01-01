import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiPermission - Kiểm tra quyền truy cập API`}),`
`,c.jsx(t.h1,{id:`executecmsapipermission`,children:c.jsx(t.code,{children:`executeCmsApiPermission`})}),`
`,c.jsxs(t.p,{children:[`Xác thực người dùng hiện tại qua `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),`, kiểm tra quyền truy cập yêu cầu đối với người dùng đã xác thực và chỉ thực thi `,c.jsx(t.code,{children:`callback(authResult)`}),` khi được cấp quyền. Sử dụng cấu hình toàn cục từ `,c.jsx(t.code,{children:`CmsAuth.init()`}),` (không ghi đè `,c.jsx(t.code,{children:`authConfig`}),` cục bộ).`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Khi xác thực thất bại, trả về `,c.jsx(t.code,{children:`{ status: 'error', code: 'unauthorized', message }`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khi thiếu quyền, ném lỗi `,c.jsx(t.code,{children:`cms-auth:forbidden`}),` và trả về `,c.jsx(t.code,{children:`{ status: 'error', code: 'forbidden', message }`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Khi được phép truy cập, gọi `,c.jsx(t.code,{children:`callback(authResult)`}),` và trả về trực tiếp `,c.jsx(t.code,{children:`CmsApiResponse<TResult>`}),` mà không bọc hai lần.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permission: CmsPermissionRequirement`}),` — quy tắc kiểm tra quyền truy cập:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — một mã quyền bắt buộc (`,c.jsx(t.code,{children:`user.hasPermission`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly string[]`}),` — danh sách mã quyền hợp lệ; chỉ cần khớp ít nhất một mã (`,c.jsx(t.code,{children:`user.hasAnyPermission`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>`}),` — hàm kiểm tra đồng bộ hoặc bất đồng bộ tùy chỉnh.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>`}),` — thao tác API được thực thi sau khi xác thực quyền thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-kiểu-generic`,children:`Ràng buộc kiểu generic`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult`}),` — kiểu dữ liệu bên trong `,c.jsx(t.code,{children:`CmsApiResponse<TResult>`}),` do `,c.jsx(t.code,{children:`callback`}),` trả về.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — kết quả từ `,c.jsx(t.code,{children:`callback`}),` khi được phép, hoặc phản hồi lỗi chuẩn (`,c.jsx(t.code,{children:`unauthorized`}),` / `,c.jsx(t.code,{children:`forbidden`}),`).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};