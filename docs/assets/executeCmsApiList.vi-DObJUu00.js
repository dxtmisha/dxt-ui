import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiList - Luồng API danh sách phân trang`}),`
`,c.jsx(t.h1,{id:`executecmsapilist`,children:c.jsx(t.code,{children:`executeCmsApiList`})}),`
`,c.jsxs(t.p,{children:[`Thực thi luồng API lấy danh sách thực thể CMS chuẩn bên trong `,c.jsx(t.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo trình quản lý danh sách qua `,c.jsx(t.code,{children:`callback(databaseInstance)`}),`, áp dụng `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),` và `,c.jsx(t.code,{children:`orderBy`}),`, chỉ gọi `,c.jsx(t.code,{children:`setPage()`}),` khi `,c.jsx(t.code,{children:`options.page !== undefined`}),` (giữ nguyên `,c.jsx(t.code,{children:`offset`}),` khi không có `,c.jsx(t.code,{children:`page`}),`), gọi hook tùy chọn `,c.jsx(t.code,{children:`prepare(manager, options)`}),` và trả về `,c.jsx(t.code,{children:`manager.toJSONList()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Hàm nhà máy trả về trình quản lý danh sách mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions = {} as TOptions`}),` — Tham số lọc, tìm kiếm, sắp xếp và phân trang tùy chọn:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Chuỗi tìm kiếm văn bản không phân biệt hoa thường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Bộ lọc theo trạng thái hệ thống (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),` hoặc `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number`}),` — Số trang bắt đầu từ 1 (ghi đè `,c.jsx(t.code,{children:`offset`}),` khi được truyền).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Số bản ghi tối đa trên mỗi trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Số bản ghi bỏ qua.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — Biểu thức sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Hook đồng bộ hoặc bất đồng bộ tùy chọn để áp dụng thêm bộ lọc riêng trước khi tuần tự hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TManager extends CmsDbListSystemStatusAbstract`}),` — Lớp quản lý danh sách hỗ trợ `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`systemStatus`}),` và `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions`}),` — Giao diện tham số mở rộng `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Dữ liệu trả về phân trang `,c.jsx(t.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất trả về `,c.jsx(t.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(t.code,{children:`{ items, meta }`}),`) hoặc `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus, executeCmsApiList } from '@dxtmisha/cms-api'

const result = await executeCmsApiList(
  database => new CmsCreatedOriginManager(database),
  {
    search: 'admin',
    systemStatus: CmsSystemStatus.active,
    page: 1,
    limit: 20
  }
)

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};