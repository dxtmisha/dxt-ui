import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbUserPermissionAbstract - Quản lý quyền của người dùng (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbuserpermissionabstract`,children:`Lớp CmsDbUserPermissionAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract<TTable, TData, TFilled>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, thực hiện tổng hợp, loại bỏ trùng lặp và sắp xếp các quyền được cấp thông qua các vai trò của người dùng, đồng thời cung cấp các hàm kiểm tra RBAC đã chuẩn hóa (`,c.jsx(n.code,{children:`hasPermission`}),`, `,c.jsx(n.code,{children:`hasAnyPermission`}),`, `,c.jsx(n.code,{children:`hasAllPermissions`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tổng hợp quyền qua vai trò (`,c.jsx(n.code,{children:`getPermissionItems`}),`)`]}),` — đọc `,c.jsx(n.code,{children:`getRoleItems()`}),`, tải song song `,c.jsx(n.code,{children:`getPermissionItems()`}),` của từng vai trò (tận dụng bộ nhớ đệm `,c.jsx(n.code,{children:`CmsDbRelation`}),` của mỗi vai trò), loại bỏ trùng lặp theo `,c.jsx(n.code,{children:`id`}),` và sắp xếp tăng dần theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Truy xuất bản sao an toàn (`,c.jsx(n.code,{children:`getPermissionData`}),`)`]}),` — ánh xạ danh sách `,c.jsx(n.code,{children:`CmsPermissionItem[]`}),` thành các bản sao nông `,c.jsx(n.code,{children:`CmsPermission[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ phương thức kiểm tra RBAC đầy đủ`}),` — triển khai `,c.jsx(n.code,{children:`hasPermission`}),`, `,c.jsx(n.code,{children:`hasAnyPermission`}),` (`,c.jsx(n.code,{children:`OR`}),`) và `,c.jsx(n.code,{children:`hasAllPermissions`}),` (`,c.jsx(n.code,{children:`AND`}),`) bằng `,c.jsx(n.code,{children:`CmsVerification.normalizeCode`}),` và `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes`}),` mà không truy vấn CSDL khi danh sách rỗng hoặc mã không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra chặn sớm an toàn`}),` — `,c.jsx(n.code,{children:`hasAnyPermission([])`}),` trả về `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`hasAllPermissions([])`}),` trả về `,c.jsx(n.code,{children:`true`}),`, và bất kỳ phần tử không hợp lệ nào trong `,c.jsx(n.code,{children:`hasAllPermissions`}),` sẽ trả về `,c.jsx(n.code,{children:`false`}),` ngay lập tức.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`hasallpermissions`,children:c.jsx(n.code,{children:`hasAllPermissions`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem người dùng có tất cả các mã quyền được chỉ định thông qua các vai trò đã gán hay không (`,c.jsx(n.code,{children:`AND`}),`). Trả về `,c.jsx(n.code,{children:`true`}),` nếu danh sách rỗng và trả về `,c.jsx(n.code,{children:`false`}),` ngay nếu có bất kỳ mã nào không hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCodes: readonly string[]`}),` — Danh sách mã quyền truy cập.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu có đầy đủ mọi quyền, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canManage = await userItem.hasAllPermissions(['users:read', 'users:update'])
`})}),`
`,c.jsx(n.h4,{id:`hasanypermission`,children:c.jsx(n.code,{children:`hasAnyPermission`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem người dùng có ít nhất một trong các mã quyền được chỉ định thông qua các vai trò đã gán hay không (`,c.jsx(n.code,{children:`OR`}),`). Các phần tử rỗng hoặc không hợp lệ được lọc bỏ qua `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes(..., false, true)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCodes: readonly string[]`}),` — Danh sách mã quyền truy cập.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu có ít nhất một quyền hợp lệ, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canEdit = await userItem.hasAnyPermission(['posts:update', 'posts:publish'])
`})}),`
`,c.jsx(n.h4,{id:`haspermission`,children:c.jsx(n.code,{children:`hasPermission`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem người dùng có quyền truy cập với mã chỉ định thông qua bất kỳ vai trò nào được gán hay không.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCode: string`}),` — Mã quyền truy cập.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu quyền được cấp, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canRead = await userItem.hasPermission('users:read')
`})}),`
`,c.jsx(n.h4,{id:`getpermissiondata`,children:c.jsx(n.code,{children:`getPermissionData`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc đọc qua bộ nhớ đệm liên kết vai trò) và trả về danh sách bản sao nông các bản ghi `,c.jsx(n.code,{children:`CmsPermission`}),` được sắp xếp theo ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — Danh sách bản sao quyền không trùng lặp, sắp xếp theo ID.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissions = await userItem.getPermissionData()
`})}),`
`,c.jsx(n.h4,{id:`getpermissionitems`,children:c.jsx(n.code,{children:`getPermissionItems`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc đọc qua bộ nhớ đệm liên kết vai trò) danh sách các thể hiện `,c.jsx(n.code,{children:`CmsPermissionItem`}),` không trùng lặp được cấp qua mọi vai trò đã gán, sắp xếp tăng dần theo ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermissionItem[]>`}),` — Danh sách thể hiện `,c.jsx(n.code,{children:`CmsPermissionItem`}),` đã khử trùng lặp và sắp xếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionItems = await userItem.getPermissionItems()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};