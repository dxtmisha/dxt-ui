import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiListCreatedOrigin - Danh sách phân trang lọc theo createdOrigin`}),`
`,c.jsx(t.h1,{id:`executecmsapilistcreatedorigin`,children:c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Hàm mở rộng từ `,c.jsx(t.code,{children:`executeCmsApiList()`}),` dành cho các trình quản lý danh sách CMS có hỗ trợ `,c.jsx(t.code,{children:`setCreatedOrigin()`}),` (như `,c.jsx(t.code,{children:`CmsPermissionManager`}),`, `,c.jsx(t.code,{children:`CmsRoleManager`}),`, `,c.jsx(t.code,{children:`CmsUserManager`}),`). Hàm tự động truyền `,c.jsx(t.code,{children:`options.createdOrigin`}),` vào `,c.jsx(t.code,{children:`manager.setCreatedOrigin()`}),` trước khi chạy hook tùy chọn `,c.jsx(t.code,{children:`prepare(manager, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Hàm nhà máy trả về trình quản lý danh sách hỗ trợ `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions = {} as TOptions`}),` — Tham số truy vấn tùy chọn mở rộng `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — Mã nguồn tạo dùng để lọc (giá trị rỗng hoặc không hợp lệ sẽ bỏ lọc).`]}),`
`,c.jsxs(t.li,{children:[`Hỗ trợ đầy đủ các trường `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`page`}),`, `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),` và `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Hook đồng bộ hoặc bất đồng bộ tùy chọn chạy sau `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TManager extends CmsDbListSystemStatusAbstract & { setCreatedOrigin(createdOrigin?: string): TManager }`}),` — Trình quản lý danh sách hỗ trợ `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiListCreatedOriginOptions = ExecuteCmsApiListCreatedOriginOptions`}),` — Giao diện tham số mở rộng `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),` với `,c.jsx(t.code,{children:`createdOrigin?: string`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Dữ liệu trả về phân trang `,c.jsx(t.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất trả về `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` hoặc `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionManager, executeCmsApiListCreatedOrigin } from '@dxtmisha/cms-api'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};