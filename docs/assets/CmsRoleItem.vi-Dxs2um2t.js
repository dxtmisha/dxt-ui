import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsRoleItem - Thực thể vai trò`}),`
`,c.jsx(t.h1,{id:`lớp-cmsroleitem`,children:`Lớp CmsRoleItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsRoleItem`}),` đại diện cho một thực thể `,c.jsx(t.strong,{children:`Vai trò CMS`}),` gắn với schema Drizzle `,c.jsx(t.code,{children:`roles`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<typeof roles, CmsRole>`}),`, định tuyến lỗi vận hành qua nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-role'`}),` (`,c.jsx(t.code,{children:`CMS_ROLE_ERROR_GROUP`}),`), và bổ sung khả năng tải lười có lưu đệm danh sách quyền truy cập (`,c.jsx(t.code,{children:`getPermissionItems`}),`, `,c.jsx(t.code,{children:`getPermissionData`}),`, `,c.jsx(t.code,{children:`hasPermission`}),`) thông qua bảng trung gian `,c.jsx(t.code,{children:`rolePermissions`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ bản nháp và bản ghi đã lưu`}),` — có thể khởi tạo rỗng (`,c.jsx(t.code,{children:`new CmsRoleItem()`}),`), với dữ liệu một phần hoặc với bản chụp đầy đủ từ CSDL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vòng đời CRUD đầy đủ & nguồn tạo`}),` — kế thừa `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`, các setter trạng thái đồng bộ (`,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`) cùng `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` có bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết quyền truy cập tải lười có lưu đệm`}),` — truy vấn các quyền được gán qua `,c.jsx(t.code,{children:`rolePermissions`}),` bằng `,c.jsx(t.code,{children:`CmsDbRelation`}),`, bọc thành các thực thể `,c.jsx(t.code,{children:`CmsPermissionItem`}),` dùng chung `,c.jsx(t.code,{children:`this.databaseInstance`}),`, và tự động hủy bộ nhớ đệm khi gọi `,c.jsx(t.code,{children:`load()`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`reset()`}),` và `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa JSON bất đồng bộ mở rộng`}),` — ghi đè `,c.jsx(t.code,{children:`toJSON()`}),` để trả về `,c.jsx(t.code,{children:`CmsRoleJson`}),` gồm bản chụp vai trò, `,c.jsx(t.code,{children:`createdOriginData`}),` tùy chọn và mảng bản sao `,c.jsx(t.code,{children:`permissions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu hẹp kiểu cho getter`}),` — bên trong khối `,c.jsx(t.code,{children:`if (item.hasId())`}),`, tự động thu hẹp kiểu trả về của `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),` và `,c.jsx(t.code,{children:`getUpdatedAt()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmsroleitem`,children:c.jsx(t.code,{children:`new CmsRoleItem`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp bọc thực thể vai trò gắn với bảng `,c.jsx(t.code,{children:`roles`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsRole>`}),` — Bản chụp một phần hoặc đầy đủ tùy chọn của bản ghi vai trò.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsRoleItem`}),` — Thực thể bọc bản ghi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleItem } from '@dxtmisha/cms-api'

// Tải vai trò theo mã và kiểm tra quyền được gán
const role = new CmsRoleItem()
await role.loadByCode('admin')

if (role.hasId()) {
  const canManageUsers = await role.hasPermission('users:manage')
  const json = await role.toJSON()
}
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`quyền-truy-cập-được-gán-và-tuần-tự-hóa`,children:`Quyền truy cập được gán và tuần tự hóa`}),`
`,c.jsx(t.h4,{id:`haspermission`,children:c.jsx(t.code,{children:`hasPermission`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem vai trò có được gán quyền truy cập khớp với `,c.jsx(t.code,{children:`permissionCode`}),` đã chuẩn hóa hay không. Trả về `,c.jsx(t.code,{children:`false`}),` mà không truy vấn CSDL khi `,c.jsx(t.code,{children:`permissionCode`}),` rỗng, chỉ chứa khoảng trắng, không hợp lệ hoặc khi vai trò chưa có `,c.jsx(t.code,{children:`id`}),` hợp lệ.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCode: string`}),` — Mã quyền truy cập cần kiểm tra (tự động cắt khoảng trắng đầu/cuối).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu quyền được gán cho vai trò, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canEdit = await role.hasPermission('  posts:edit  ')
`})}),`
`,c.jsx(t.h4,{id:`getpermissiondata`,children:c.jsx(t.code,{children:`getPermissionData`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc đọc từ bộ nhớ đệm) và trả về danh sách bản sao nông `,c.jsx(t.code,{children:`CmsPermission`}),` cho toàn bộ quyền truy cập được gán cho vai trò này.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — Danh sách bản sao bản ghi quyền truy cập được gán.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionsData = await role.getPermissionData()
`})}),`
`,c.jsx(t.h4,{id:`getpermissionitems`,children:c.jsx(t.code,{children:`getPermissionItems`})}),`
`,c.jsxs(t.p,{children:[`Tải (hoặc trả về từ bộ nhớ đệm) danh sách các thực thể `,c.jsx(t.code,{children:`CmsPermissionItem`}),` được gán cho vai trò thông qua bảng trung gian `,c.jsx(t.code,{children:`rolePermissions`}),` bằng `,c.jsx(t.code,{children:`this.getRelation().getItems(...)`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermissionItem[]>`}),` — Bản sao nông danh sách các thực thể `,c.jsx(t.code,{children:`CmsPermissionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionItems = await role.getPermissionItems()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Trả về đối tượng thuần (`,c.jsx(t.code,{children:`CmsRoleJson`}),`) biểu diễn bản ghi vai trò bao gồm `,c.jsx(t.code,{children:`createdOriginData`}),` tùy chọn và mảng `,c.jsx(t.code,{children:`permissions`}),` được gán, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi bản chụp cục bộ rỗng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsRoleJson | undefined>`}),` — Bản chụp JSON của vai trò hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await role.toJSON()
// { ...roleRecord, createdOriginData?: CmsCreatedOrigin, permissions: CmsPermission[] }
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsrolejson`,children:`CmsRoleJson`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsDbCreatedOriginJson<CmsRole>`}),` (`,c.jsx(t.code,{children:`CmsRole`}),` + `,c.jsx(t.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissions: CmsPermission[]`}),` — Danh sách bản sao bản ghi quyền truy cập CMS được gán.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thay đổi cục bộ`}),`: `,c.jsx(t.code,{children:`setData(data?)`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thao tác CSDL`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xây dựng payload`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};