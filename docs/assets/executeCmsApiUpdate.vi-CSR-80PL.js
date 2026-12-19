import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiUpdate - Luồng API cập nhật bản ghi chuẩn`}),`
`,c.jsx(n.h1,{id:`executecmsapiupdate`,children:c.jsx(n.code,{children:`executeCmsApiUpdate`})}),`
`,c.jsxs(n.p,{children:[`Thực thi luồng API cập nhật bản ghi thực thể CMS chuẩn bên trong `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, tải bản ghi theo `,c.jsx(n.code,{children:`options.id`}),` bằng `,c.jsx(n.code,{children:`item.load()`}),`, áp dụng các thay đổi từng phần qua `,c.jsx(n.code,{children:`.setData(options).update()`}),` và trả về bản chụp JSON cập nhật từ `,c.jsx(n.code,{children:`toJSON()`}),`. ID không hợp lệ (`,c.jsx(n.code,{children:`invalidId`}),`), không tìm thấy (`,c.jsx(n.code,{children:`notFound`}),`), khóa bảo vệ bản ghi hệ thống (`,c.jsx(n.code,{children:`isSystem()`}),`) và lỗi xác thực cột được tự động chuyển thành `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Dữ liệu cập nhật bao gồm định danh bản ghi:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Định danh bản ghi là số nguyên dương.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — Lớp thực thể kế thừa `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiUpdateOptions = ExecuteCmsApiUpdateOptions`}),` — Giao diện tham số cập nhật yêu cầu `,c.jsx(n.code,{children:`{ id: number }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` chứa bản ghi đã cập nhật hoặc `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` khi thất bại.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiUpdate } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};