import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiGet - Luồng API truy xuất bản ghi chuẩn`}),`
`,c.jsx(t.h1,{id:`executecmsapiget`,children:c.jsx(t.code,{children:`executeCmsApiGet`})}),`
`,c.jsxs(t.p,{children:[`Thực thi luồng API truy xuất một bản ghi thực thể CMS chuẩn bên trong `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, gọi trình tải `,c.jsx(t.code,{children:`load(item, options)`}),` (mặc định tải theo `,c.jsx(t.code,{children:`options.id`}),` khi có), tuần tự hóa kết quả qua `,c.jsx(t.code,{children:`toJSON()`}),` và ném lỗi `,c.jsx(t.code,{children:`errorGroup:notFound`}),` kèm `,c.jsx(t.code,{children:`details: options`}),` nếu không tìm thấy bản ghi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Tham số tìm kiếm (`,c.jsx(t.code,{children:`id?: number`}),` và các trường tùy chọn theo thực thể).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup: string`}),` — Tên nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),` dùng cho lỗi `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`load?: (item: TItem, options: TOptions) => Promise<void> | void`}),` — Trình tải tùy chọn thay thế cho tìm kiếm mặc định chỉ theo `,c.jsx(t.code,{children:`id`}),` (`,c.jsx(t.code,{children:`if (data?.id !== undefined) await item.load(data.id)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract`}),` — Lớp thực thể kế thừa `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiGetOptions = ExecuteCmsApiGetOptions`}),` — Kiểu tham số tìm kiếm mở rộng `,c.jsx(t.code,{children:`{ id?: number }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` với bản ghi tìm được hoặc `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`notFound`}),`, `,c.jsx(t.code,{children:`invalidId`}),`, v.v.).`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserItem, executeCmsApiGet } from '@dxtmisha/cms-api'

const result = await executeCmsApiGet(
  database => new CmsUserItem(undefined, database),
  { id: 7 },
  'cms-user'
)

if (result.status === 'success') {
  console.log(result.data.email)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};