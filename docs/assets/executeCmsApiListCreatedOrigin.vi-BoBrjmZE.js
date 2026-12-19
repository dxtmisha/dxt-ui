import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiListCreatedOrigin - Danh sách phân trang lọc theo createdOrigin`}),`
`,c.jsx(n.h1,{id:`executecmsapilistcreatedorigin`,children:c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Hàm mở rộng từ `,c.jsx(n.code,{children:`executeCmsApiList()`}),` dành cho các trình quản lý danh sách CMS có hỗ trợ `,c.jsx(n.code,{children:`setCreatedOrigin()`}),` (như `,c.jsx(n.code,{children:`CmsPermissionManager`}),`, `,c.jsx(n.code,{children:`CmsRoleManager`}),`, `,c.jsx(n.code,{children:`CmsUserManager`}),`). Hàm tự động truyền `,c.jsx(n.code,{children:`options.createdOrigin`}),` vào `,c.jsx(n.code,{children:`manager.setCreatedOrigin()`}),` trước khi chạy hook tùy chọn `,c.jsx(n.code,{children:`prepare(manager, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Hàm nhà máy trả về trình quản lý danh sách hỗ trợ `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions = {} as TOptions`}),` — Tham số truy vấn tùy chọn mở rộng `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — Mã nguồn tạo dùng để lọc (giá trị rỗng hoặc không hợp lệ sẽ bỏ lọc).`]}),`
`,c.jsxs(n.li,{children:[`Hỗ trợ đầy đủ các trường `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),` và `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Hook đồng bộ hoặc bất đồng bộ tùy chọn chạy sau `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo khi bỏ qua).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TManager extends CmsDbListSystemStatusAbstract & { setCreatedOrigin(createdOrigin?: string): TManager }`}),` — Trình quản lý danh sách hỗ trợ `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions`}),` — Giao diện tham số mở rộng `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),` với `,c.jsx(n.code,{children:`createdOrigin?: string`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Dữ liệu trả về phân trang `,c.jsx(n.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất trả về `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` hoặc `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionManager, executeCmsApiListCreatedOrigin } from '@dxtmisha/cms-api'

const result = await executeCmsApiListCreatedOrigin(
  database => new CmsPermissionManager(database),
  {
    createdOrigin: 'system',
    page: 1,
    limit: 20
  }
)

if (result.status === 'success') {
  console.log(result.data.items)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};