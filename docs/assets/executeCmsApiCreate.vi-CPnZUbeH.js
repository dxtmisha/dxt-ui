import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiCreate - Luồng API tạo bản ghi chuẩn`}),`
`,c.jsx(t.h1,{id:`executecmsapicreate`,children:c.jsx(t.code,{children:`executeCmsApiCreate`})}),`
`,c.jsxs(t.p,{children:[`Thực thi luồng API tạo bản ghi thực thể CMS chuẩn bên trong `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua hàm nhà máy `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, áp dụng `,c.jsx(t.code,{children:`options`}),` bằng `,c.jsx(t.code,{children:`setData()`}),`, lưu vào cơ sở dữ liệu qua `,c.jsx(t.code,{children:`create()`}),` và trả về bản chụp JSON từ `,c.jsx(t.code,{children:`toJSON()`}),`. Lỗi xác thực, thiếu cột bắt buộc và lỗi CSDL được tự động chuyển thành `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Dữ liệu đầu vào truyền cho `,c.jsx(t.code,{children:`item.setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — Lớp thực thể kế thừa `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends object = object`}),` — Kiểu dữ liệu đầu vào truyền cho `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(t.code,{children:`status`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa bản chụp bản ghi vừa tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) khi xác thực hoặc ghi CSDL thất bại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem, executeCmsApiCreate } from '@dxtmisha/cms-api'

const result = await executeCmsApiCreate(
  database => new CmsPermissionItem(undefined, database),
  {
    code: 'posts:publish',
    name: 'Publish Posts',
    description: 'Allows publishing articles'
  }
)

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};