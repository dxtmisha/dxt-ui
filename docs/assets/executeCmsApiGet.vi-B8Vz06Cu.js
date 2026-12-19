import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiGet - Luồng API truy xuất bản ghi chuẩn`}),`
`,c.jsx(n.h1,{id:`executecmsapiget`,children:c.jsx(n.code,{children:`executeCmsApiGet`})}),`
`,c.jsxs(n.p,{children:[`Thực thi luồng API truy xuất một bản ghi thực thể CMS chuẩn bên trong `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo thực thể qua `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, gọi trình tải `,c.jsx(n.code,{children:`load(item, options)`}),` (mặc định tải theo `,c.jsx(n.code,{children:`options.id`}),` khi có), tuần tự hóa kết quả qua `,c.jsx(n.code,{children:`toJSON()`}),` và ném lỗi `,c.jsx(n.code,{children:`errorGroup:notFound`}),` kèm `,c.jsx(n.code,{children:`details: options`}),` nếu không tìm thấy bản ghi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Tham số tìm kiếm (`,c.jsx(n.code,{children:`id?: number`}),` và các trường tùy chọn theo thực thể).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup: string`}),` — Tên nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),` dùng cho lỗi `,c.jsx(n.code,{children:`notFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`load?: (item: TItem, options: TOptions) => Promise<void> | void`}),` — Trình tải tùy chọn thay thế cho tìm kiếm mặc định chỉ theo `,c.jsx(n.code,{children:`id`}),` (`,c.jsx(n.code,{children:`if (data?.id !== undefined) await item.load(data.id)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract`}),` — Lớp thực thể kế thừa `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiGetOptions = ExecuteCmsApiGetOptions`}),` — Kiểu tham số tìm kiếm mở rộng `,c.jsx(n.code,{children:`{ id?: number }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` với bản ghi tìm được hoặc `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`notFound`}),`, `,c.jsx(n.code,{children:`invalidId`}),`, v.v.).`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserItem, executeCmsApiGet } from '@dxtmisha/cms-api'

const result = await executeCmsApiGet(
  database => new CmsUserItem(undefined, database),
  { id: 7 },
  'cms-user'
)

if (result.status === 'success') {
  console.log(result.data.email)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};