import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiUpdate - Luồng API cập nhật bản ghi chuẩn`}),`
`,c.jsx(t.h1,{id:`executecmsapiupdate`,children:c.jsx(t.code,{children:`executeCmsApiUpdate`})}),`
`,c.jsxs(t.p,{children:[`Thực thi luồng API cập nhật bản ghi thực thể CMS chuẩn bên trong `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, tải bản ghi theo `,c.jsx(t.code,{children:`options.id`}),` bằng `,c.jsx(t.code,{children:`item.load()`}),`, áp dụng các thay đổi từng phần qua `,c.jsx(t.code,{children:`.setData(options).update()`}),` và trả về bản chụp JSON cập nhật từ `,c.jsx(t.code,{children:`toJSON()`}),`. ID không hợp lệ (`,c.jsx(t.code,{children:`invalidId`}),`), không tìm thấy (`,c.jsx(t.code,{children:`notFound`}),`), khóa bảo vệ bản ghi hệ thống (`,c.jsx(t.code,{children:`isSystem()`}),`) và lỗi xác thực cột được tự động chuyển thành `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Dữ liệu cập nhật bao gồm định danh bản ghi:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Định danh bản ghi là số nguyên dương.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — Lớp thực thể kế thừa `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiUpdateOptions = ExecuteCmsApiUpdateOptions`}),` — Giao diện tham số cập nhật yêu cầu `,c.jsx(t.code,{children:`{ id: number }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` chứa bản ghi đã cập nhật hoặc `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` khi thất bại.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiUpdate } from '@dxtmisha/cms-api'

const result = await executeCmsApiUpdate(
  database => new CmsPermissionItem(undefined, database),
  {
    id: 5,
    name: 'Updated Name'
  }
)

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};