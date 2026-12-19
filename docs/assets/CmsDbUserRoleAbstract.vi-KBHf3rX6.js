import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbUserRoleAbstract - Quản lý vai trò người dùng (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdbuserroleabstract`,children:`Lớp CmsDbUserRoleAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, cung cấp cơ chế tải và lưu bộ nhớ đệm các vai trò người dùng qua bảng liên kết `,c.jsx(n.code,{children:`userRoles`}),`, kiểm tra vai trò (`,c.jsx(n.code,{children:`hasRole`}),`), truy xuất bản sao dữ liệu `,c.jsx(n.code,{children:`CmsRole`}),` (`,c.jsx(n.code,{children:`getRoleData`}),`) và tuần tự hóa JSON kèm thuộc tính `,c.jsx(n.code,{children:`roles`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tải và lưu bộ nhớ đệm vai trò (`,c.jsx(n.code,{children:`getRoleItems`}),`)`]}),` — truy vấn các vai trò liên kết qua `,c.jsx(n.code,{children:`userRoles`}),` bằng `,c.jsx(n.code,{children:`this.getRelation().getItems()`}),` với khóa `,c.jsx(n.code,{children:`'roles'`}),`, trả về `,c.jsx(n.code,{children:`CmsRoleItem[]`}),` và lưu đệm theo từng thể hiện và ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Truy xuất bản sao an toàn (`,c.jsx(n.code,{children:`getRoleData`}),`)`]}),` — ánh xạ các thể hiện `,c.jsx(n.code,{children:`CmsRoleItem`}),` đã lưu đệm thành mảng bản sao `,c.jsx(n.code,{children:`CmsRole[]`}),` mà không phát sinh truy vấn CSDL bổ sung.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kiểm tra vai trò đã chuẩn hóa (`,c.jsx(n.code,{children:`hasRole`}),`)`]}),` — chuẩn hóa mã vai trò qua `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(roleCode, false)`}),` và trả về `,c.jsx(n.code,{children:`false`}),` ngay lập tức không truy vấn CSDL khi mã không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tuần tự hóa JSON mở rộng (`,c.jsx(n.code,{children:`toJSON`}),`)`]}),` — mở rộng `,c.jsx(n.code,{children:`super.toJSON()`}),` bằng cách đính kèm `,c.jsx(n.code,{children:`roles: CmsRoleJson[]`}),` (mỗi phần tử được giải quyết qua `,c.jsx(n.code,{children:`roleItem.toJSON()`}),` gồm các quyền và `,c.jsx(n.code,{children:`createdOriginData`}),` tùy chọn).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`các-phương-thức-công-khai`,children:`Các phương thức công khai`}),`
`,c.jsx(n.h4,{id:`hasrole`,children:c.jsx(n.code,{children:`hasRole`})}),`
`,c.jsx(n.p,{children:`Kiểm tra xem vai trò với mã đã chuẩn hóa có được gán cho bản ghi người dùng hiện tại hay không.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roleCode: string`}),` — Mã vai trò duy nhất.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu vai trò đã được gán, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isAdmin = await userItem.hasRole('  admin  ')
`})}),`
`,c.jsx(n.h4,{id:`getroledata`,children:c.jsx(n.code,{children:`getRoleData`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc đọc từ bộ nhớ đệm) và trả về mảng bản sao nông các bản ghi `,c.jsx(n.code,{children:`CmsRole`}),` được gán cho người dùng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsRole[]>`}),` — Mảng bản sao bản ghi vai trò đã gán.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const roles = await userItem.getRoleData()
`})}),`
`,c.jsx(n.h4,{id:`getroleitems`,children:c.jsx(n.code,{children:`getRoleItems`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) danh sách các thể hiện `,c.jsx(n.code,{children:`CmsRoleItem`}),` được liên kết với người dùng qua `,c.jsx(n.code,{children:`userRoles`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsRoleItem[]>`}),` — Danh sách thể hiện `,c.jsx(n.code,{children:`CmsRoleItem`}),` đã lưu đệm hoặc mới tải.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const roleItems = await userItem.getRoleItems()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Trả về đối tượng JSON của bản ghi (bao gồm `,c.jsx(n.code,{children:`createdOriginData`}),` tùy chọn) được bổ sung `,c.jsx(n.code,{children:`roles: CmsRoleJson[]`}),`, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi chưa có dữ liệu bản ghi.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<(CmsDbCreatedOriginJson<TData> & { roles: CmsRoleJson[] }) | undefined>`}),` — Bản chụp JSON mở rộng hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await userItem.toJSON()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};