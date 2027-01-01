import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiDelete - Luồng API xóa mềm chuẩn`}),`
`,c.jsx(t.h1,{id:`executecmsapidelete`,children:c.jsx(t.code,{children:`executeCmsApiDelete`})}),`
`,c.jsxs(t.p,{children:[`Thực thi luồng API xóa mềm bản ghi thực thể CMS chuẩn bên trong `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, tải bản ghi bằng `,c.jsx(t.code,{children:`item.load(options?.id)`}),`, đánh dấu đã xóa bằng `,c.jsx(t.code,{children:`.softDelete()`}),` và lưu cập nhật bằng `,c.jsx(t.code,{children:`.update()`}),`. Các kiểm tra `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),` và cơ chế bảo vệ bản ghi hệ thống (`,c.jsx(t.code,{children:`isSystem()`}),`) được thực hiện tự động bởi các phương thức lớp thực thể.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể hỗ trợ xóa mềm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ExecuteCmsApiDeleteOptions`}),` — Tùy chọn chứa định danh bản ghi:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Định danh bản ghi là số nguyên dương.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbSystemStatusAbstract`}),` — Lớp thực thể hỗ trợ `,c.jsx(t.code,{children:`load()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),` và `,c.jsx(t.code,{children:`update()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<void>>`}),` — Trả về `,c.jsx(t.code,{children:`{ status: 'success', data: undefined }`}),` khi thành công hoặc `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` khi có lỗi.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiDelete } from '@dxtmisha/cms-api'

const result = await executeCmsApiDelete(
  database => new CmsPermissionItem(undefined, database),
  { id: 8 }
)

if (result.status === 'error') {
  console.error(result.code, result.message)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};