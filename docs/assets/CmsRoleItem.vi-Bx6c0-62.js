import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsRoleItem - Thực thể vai trò`}),`
`,c.jsx(n.h1,{id:`lớp-cmsroleitem`,children:`Lớp CmsRoleItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsRoleItem`}),` đại diện cho một thực thể `,c.jsx(n.strong,{children:`Vai trò CMS`}),` gắn với schema Drizzle `,c.jsx(n.code,{children:`roles`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<typeof roles, CmsRole>`}),`, định tuyến lỗi vận hành qua nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-role'`}),` (`,c.jsx(n.code,{children:`CMS_ROLE_ERROR_GROUP`}),`), và bổ sung khả năng tải lười có lưu đệm danh sách quyền truy cập (`,c.jsx(n.code,{children:`getPermissionItems`}),`, `,c.jsx(n.code,{children:`getPermissionData`}),`, `,c.jsx(n.code,{children:`hasPermission`}),`) thông qua bảng trung gian `,c.jsx(n.code,{children:`rolePermissions`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ bản nháp và bản ghi đã lưu`}),` — có thể khởi tạo rỗng (`,c.jsx(n.code,{children:`new CmsRoleItem()`}),`), với dữ liệu một phần hoặc với bản chụp đầy đủ từ CSDL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vòng đời CRUD đầy đủ & nguồn tạo`}),` — kế thừa `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`, các setter trạng thái đồng bộ (`,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`) cùng `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` có bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Liên kết quyền truy cập tải lười có lưu đệm`}),` — truy vấn các quyền được gán qua `,c.jsx(n.code,{children:`rolePermissions`}),` bằng `,c.jsx(n.code,{children:`CmsDbRelation`}),`, bọc thành các thực thể `,c.jsx(n.code,{children:`CmsPermissionItem`}),` dùng chung `,c.jsx(n.code,{children:`this.databaseInstance`}),`, và tự động hủy bộ nhớ đệm khi gọi `,c.jsx(n.code,{children:`load()`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`reset()`}),` và `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa JSON bất đồng bộ mở rộng`}),` — ghi đè `,c.jsx(n.code,{children:`toJSON()`}),` để trả về `,c.jsx(n.code,{children:`CmsRoleJson`}),` gồm bản chụp vai trò, `,c.jsx(n.code,{children:`createdOriginData`}),` tùy chọn và mảng bản sao `,c.jsx(n.code,{children:`permissions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu hẹp kiểu cho getter`}),` — bên trong khối `,c.jsx(n.code,{children:`if (item.hasId())`}),`, tự động thu hẹp kiểu trả về của `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),` và `,c.jsx(n.code,{children:`getUpdatedAt()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmsroleitem`,children:c.jsx(n.code,{children:`new CmsRoleItem`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp bọc thực thể vai trò gắn với bảng `,c.jsx(n.code,{children:`roles`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsRole>`}),` — Bản chụp một phần hoặc đầy đủ tùy chọn của bản ghi vai trò.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsRoleItem`}),` — Thực thể bọc bản ghi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleItem } from '@dxtmisha/cms-api'

// Tải vai trò theo mã và kiểm tra quyền được gán
const role = new CmsRoleItem()
await role.loadByCode('admin')

if (role.hasId()) {
  const canManageUsers = await role.hasPermission('users:manage')
  const json = await role.toJSON()
}
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`quyền-truy-cập-được-gán-và-tuần-tự-hóa`,children:`Quyền truy cập được gán và tuần tự hóa`}),`
`,c.jsx(n.h4,{id:`haspermission`,children:c.jsx(n.code,{children:`hasPermission`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem vai trò có được gán quyền truy cập khớp với `,c.jsx(n.code,{children:`permissionCode`}),` đã chuẩn hóa hay không. Trả về `,c.jsx(n.code,{children:`false`}),` mà không truy vấn CSDL khi `,c.jsx(n.code,{children:`permissionCode`}),` rỗng, chỉ chứa khoảng trắng, không hợp lệ hoặc khi vai trò chưa có `,c.jsx(n.code,{children:`id`}),` hợp lệ.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCode: string`}),` — Mã quyền truy cập cần kiểm tra (tự động cắt khoảng trắng đầu/cuối).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu quyền được gán cho vai trò, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canEdit = await role.hasPermission('  posts:edit  ')
`})}),`
`,c.jsx(n.h4,{id:`getpermissiondata`,children:c.jsx(n.code,{children:`getPermissionData`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc đọc từ bộ nhớ đệm) và trả về danh sách bản sao nông `,c.jsx(n.code,{children:`CmsPermission`}),` cho toàn bộ quyền truy cập được gán cho vai trò này.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — Danh sách bản sao bản ghi quyền truy cập được gán.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionsData = await role.getPermissionData()
`})}),`
`,c.jsx(n.h4,{id:`getpermissionitems`,children:c.jsx(n.code,{children:`getPermissionItems`})}),`
`,c.jsxs(n.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) danh sách các thực thể `,c.jsx(n.code,{children:`CmsPermissionItem`}),` được gán cho vai trò thông qua bảng trung gian `,c.jsx(n.code,{children:`rolePermissions`}),` bằng `,c.jsx(n.code,{children:`this.getRelation().getItems(...)`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermissionItem[]>`}),` — Bản sao nông danh sách các thực thể `,c.jsx(n.code,{children:`CmsPermissionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionItems = await role.getPermissionItems()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Trả về đối tượng thuần (`,c.jsx(n.code,{children:`CmsRoleJson`}),`) biểu diễn bản ghi vai trò bao gồm `,c.jsx(n.code,{children:`createdOriginData`}),` tùy chọn và mảng `,c.jsx(n.code,{children:`permissions`}),` được gán, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi bản chụp cục bộ rỗng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsRoleJson | undefined>`}),` — Bản chụp JSON của vai trò hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await role.toJSON()
// { ...roleRecord, createdOriginData?: CmsCreatedOrigin, permissions: CmsPermission[] }
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsrolejson`,children:`CmsRoleJson`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsDbCreatedOriginJson<CmsRole>`}),` (`,c.jsx(n.code,{children:`CmsRole`}),` + `,c.jsx(n.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissions: CmsPermission[]`}),` — Danh sách bản sao bản ghi quyền truy cập CMS được gán.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thay đổi cục bộ`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thao tác CSDL`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xây dựng payload`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};