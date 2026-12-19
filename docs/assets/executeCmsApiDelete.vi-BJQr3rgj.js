import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiDelete - Luồng API xóa mềm chuẩn`}),`
`,c.jsx(n.h1,{id:`executecmsapidelete`,children:c.jsx(n.code,{children:`executeCmsApiDelete`})}),`
`,c.jsxs(n.p,{children:[`Thực thi luồng API xóa mềm bản ghi thực thể CMS chuẩn bên trong `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, tải bản ghi bằng `,c.jsx(n.code,{children:`item.load(options?.id)`}),`, đánh dấu đã xóa bằng `,c.jsx(n.code,{children:`.softDelete()`}),` và lưu cập nhật bằng `,c.jsx(n.code,{children:`.update()`}),`. Các kiểm tra `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),` và cơ chế bảo vệ bản ghi hệ thống (`,c.jsx(n.code,{children:`isSystem()`}),`) được thực hiện tự động bởi các phương thức lớp thực thể.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể hỗ trợ xóa mềm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ExecuteCmsApiDeleteOptions`}),` — Tùy chọn chứa định danh bản ghi:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Định danh bản ghi là số nguyên dương.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbSystemStatusAbstract`}),` — Lớp thực thể hỗ trợ `,c.jsx(n.code,{children:`load()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),` và `,c.jsx(n.code,{children:`update()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<void>>`}),` — Trả về `,c.jsx(n.code,{children:`{ status: 'success', data: undefined }`}),` khi thành công hoặc `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` khi có lỗi.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiDelete } from '@dxtmisha/cms-api'

const result = await executeCmsApiDelete(
  database => new CmsPermissionItem(undefined, database),
  { id: 8 }
)

if (result.status === 'error') {
  console.error(result.code, result.message)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};