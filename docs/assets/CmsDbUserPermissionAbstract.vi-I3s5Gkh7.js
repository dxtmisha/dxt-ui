import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbUserPermissionAbstract - Quản lý quyền của người dùng (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbuserpermissionabstract`,children:`Lớp CmsDbUserPermissionAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract<TTable, TData, TFilled>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, thực hiện tổng hợp, loại bỏ trùng lặp và sắp xếp các quyền được cấp thông qua các vai trò của người dùng, đồng thời cung cấp các hàm kiểm tra RBAC đã chuẩn hóa (`,c.jsx(t.code,{children:`hasPermission`}),`, `,c.jsx(t.code,{children:`hasAnyPermission`}),`, `,c.jsx(t.code,{children:`hasAllPermissions`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tổng hợp quyền qua vai trò (`,c.jsx(t.code,{children:`getPermissionItems`}),`)`]}),` — đọc `,c.jsx(t.code,{children:`getRoleItems()`}),`, tải song song `,c.jsx(t.code,{children:`getPermissionItems()`}),` của từng vai trò (tận dụng bộ nhớ đệm `,c.jsx(t.code,{children:`CmsDbRelation`}),` của mỗi vai trò), loại bỏ trùng lặp theo `,c.jsx(t.code,{children:`id`}),` và sắp xếp tăng dần theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Truy xuất bản sao an toàn (`,c.jsx(t.code,{children:`getPermissionData`}),`)`]}),` — ánh xạ danh sách `,c.jsx(t.code,{children:`CmsPermissionItem[]`}),` thành các bản sao nông `,c.jsx(t.code,{children:`CmsPermission[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ phương thức kiểm tra RBAC đầy đủ`}),` — triển khai `,c.jsx(t.code,{children:`hasPermission`}),`, `,c.jsx(t.code,{children:`hasAnyPermission`}),` (`,c.jsx(t.code,{children:`OR`}),`) và `,c.jsx(t.code,{children:`hasAllPermissions`}),` (`,c.jsx(t.code,{children:`AND`}),`) bằng `,c.jsx(t.code,{children:`CmsVerification.normalizeCode`}),` và `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes`}),` mà không truy vấn CSDL khi danh sách rỗng hoặc mã không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra chặn sớm an toàn`}),` — `,c.jsx(t.code,{children:`hasAnyPermission([])`}),` trả về `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`hasAllPermissions([])`}),` trả về `,c.jsx(t.code,{children:`true`}),`, và bất kỳ phần tử không hợp lệ nào trong `,c.jsx(t.code,{children:`hasAllPermissions`}),` sẽ trả về `,c.jsx(t.code,{children:`false`}),` ngay lập tức.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`hasallpermissions`,children:c.jsx(t.code,{children:`hasAllPermissions`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem người dùng có tất cả các mã quyền được chỉ định thông qua các vai trò đã gán hay không (`,c.jsx(t.code,{children:`AND`}),`). Trả về `,c.jsx(t.code,{children:`true`}),` nếu danh sách rỗng và trả về `,c.jsx(t.code,{children:`false`}),` ngay nếu có bất kỳ mã nào không hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCodes: readonly string[]`}),` — Danh sách mã quyền truy cập.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có đầy đủ mọi quyền, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canManage = await userItem.hasAllPermissions(['users:read', 'users:update'])
`})}),`
`,c.jsx(t.h4,{id:`hasanypermission`,children:c.jsx(t.code,{children:`hasAnyPermission`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem người dùng có ít nhất một trong các mã quyền được chỉ định thông qua các vai trò đã gán hay không (`,c.jsx(t.code,{children:`OR`}),`). Các phần tử rỗng hoặc không hợp lệ được lọc bỏ qua `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes(..., false, true)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCodes: readonly string[]`}),` — Danh sách mã quyền truy cập.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có ít nhất một quyền hợp lệ, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canEdit = await userItem.hasAnyPermission(['posts:update', 'posts:publish'])
`})}),`
`,c.jsx(t.h4,{id:`haspermission`,children:c.jsx(t.code,{children:`hasPermission`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem người dùng có quyền truy cập với mã chỉ định thông qua bất kỳ vai trò nào được gán hay không.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCode: string`}),` — Mã quyền truy cập.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu quyền được cấp, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canRead = await userItem.hasPermission('users:read')
`})}),`
`,c.jsx(t.h4,{id:`getpermissiondata`,children:c.jsx(t.code,{children:`getPermissionData`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc đọc qua bộ nhớ đệm liên kết vai trò) và trả về danh sách bản sao nông các bản ghi `,c.jsx(t.code,{children:`CmsPermission`}),` được sắp xếp theo ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — Danh sách bản sao quyền không trùng lặp, sắp xếp theo ID.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissions = await userItem.getPermissionData()
`})}),`
`,c.jsx(t.h4,{id:`getpermissionitems`,children:c.jsx(t.code,{children:`getPermissionItems`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc đọc qua bộ nhớ đệm liên kết vai trò) danh sách các thể hiện `,c.jsx(t.code,{children:`CmsPermissionItem`}),` không trùng lặp được cấp qua mọi vai trò đã gán, sắp xếp tăng dần theo ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermissionItem[]>`}),` — Danh sách thể hiện `,c.jsx(t.code,{children:`CmsPermissionItem`}),` đã khử trùng lặp và sắp xếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionItems = await userItem.getPermissionItems()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};