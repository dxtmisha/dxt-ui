import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbUserRoleAbstract - Quản lý vai trò người dùng (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdbuserroleabstract`,children:`Lớp CmsDbUserRoleAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, cung cấp cơ chế tải và lưu bộ nhớ đệm các vai trò người dùng qua bảng liên kết `,c.jsx(t.code,{children:`userRoles`}),`, kiểm tra vai trò (`,c.jsx(t.code,{children:`hasRole`}),`), truy xuất bản sao dữ liệu `,c.jsx(t.code,{children:`CmsRole`}),` (`,c.jsx(t.code,{children:`getRoleData`}),`) và tuần tự hóa JSON kèm thuộc tính `,c.jsx(t.code,{children:`roles`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tải và lưu bộ nhớ đệm vai trò (`,c.jsx(t.code,{children:`getRoleItems`}),`)`]}),` — truy vấn các vai trò liên kết qua `,c.jsx(t.code,{children:`userRoles`}),` bằng `,c.jsx(t.code,{children:`this.getRelation().getItems()`}),` với khóa `,c.jsx(t.code,{children:`'roles'`}),`, trả về `,c.jsx(t.code,{children:`CmsRoleItem[]`}),` và lưu đệm theo từng thể hiện và ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Truy xuất bản sao an toàn (`,c.jsx(t.code,{children:`getRoleData`}),`)`]}),` — ánh xạ các thể hiện `,c.jsx(t.code,{children:`CmsRoleItem`}),` đã lưu đệm thành mảng bản sao `,c.jsx(t.code,{children:`CmsRole[]`}),` mà không phát sinh truy vấn CSDL bổ sung.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kiểm tra vai trò đã chuẩn hóa (`,c.jsx(t.code,{children:`hasRole`}),`)`]}),` — chuẩn hóa mã vai trò qua `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(roleCode, false)`}),` và trả về `,c.jsx(t.code,{children:`false`}),` ngay lập tức không truy vấn CSDL khi mã không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tuần tự hóa JSON mở rộng (`,c.jsx(t.code,{children:`toJSON`}),`)`]}),` — mở rộng `,c.jsx(t.code,{children:`super.toJSON()`}),` bằng cách đính kèm `,c.jsx(t.code,{children:`roles: CmsRoleJson[]`}),` (mỗi phần tử được giải quyết qua `,c.jsx(t.code,{children:`roleItem.toJSON()`}),` gồm các quyền và `,c.jsx(t.code,{children:`createdOriginData`}),` tùy chọn).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(t.h4,{id:`hasrole`,children:c.jsx(t.code,{children:`hasRole`})}),`
`,c.jsx(t.p,{children:`Kiểm tra xem vai trò với mã đã chuẩn hóa có được gán cho bản ghi người dùng hiện tại hay không.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roleCode: string`}),` — Mã vai trò duy nhất.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu vai trò đã được gán, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isAdmin = await userItem.hasRole('  admin  ')
`})}),`
`,c.jsx(t.h4,{id:`getroledata`,children:c.jsx(t.code,{children:`getRoleData`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc đọc từ bộ nhớ đệm) và trả về mảng bản sao nông các bản ghi `,c.jsx(t.code,{children:`CmsRole`}),` được gán cho người dùng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsRole[]>`}),` — Mảng bản sao bản ghi vai trò đã gán.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const roles = await userItem.getRoleData()
`})}),`
`,c.jsx(t.h4,{id:`getroleitems`,children:c.jsx(t.code,{children:`getRoleItems`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) danh sách các thể hiện `,c.jsx(t.code,{children:`CmsRoleItem`}),` được liên kết với người dùng qua `,c.jsx(t.code,{children:`userRoles`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsRoleItem[]>`}),` — Danh sách thể hiện `,c.jsx(t.code,{children:`CmsRoleItem`}),` đã lưu đệm hoặc mới tải.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const roleItems = await userItem.getRoleItems()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Trả về đối tượng JSON của bản ghi (bao gồm `,c.jsx(t.code,{children:`createdOriginData`}),` tùy chọn) được bổ sung `,c.jsx(t.code,{children:`roles: CmsRoleJson[]`}),`, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi chưa có dữ liệu bản ghi.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<(CmsDbCreatedOriginJson<TData> & { roles: CmsRoleJson[] }) | undefined>`}),` — Bản chụp JSON mở rộng hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await userItem.toJSON()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};