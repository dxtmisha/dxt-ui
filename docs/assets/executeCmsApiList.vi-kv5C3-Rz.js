import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiList - Luồng API danh sách phân trang`}),`
`,c.jsx(n.h1,{id:`executecmsapilist`,children:c.jsx(n.code,{children:`executeCmsApiList`})}),`
`,c.jsxs(n.p,{children:[`Thực thi luồng API lấy danh sách thực thể CMS chuẩn bên trong `,c.jsx(n.code,{children:`executeCmsApi()`}),`. Hàm khởi tạo trình quản lý danh sách qua `,c.jsx(n.code,{children:`callback(databaseInstance)`}),`, áp dụng `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),` và `,c.jsx(n.code,{children:`orderBy`}),`, chỉ gọi `,c.jsx(n.code,{children:`setPage()`}),` khi `,c.jsx(n.code,{children:`options.page !== undefined`}),` (giữ nguyên `,c.jsx(n.code,{children:`offset`}),` khi không có `,c.jsx(n.code,{children:`page`}),`), gọi hook tùy chọn `,c.jsx(n.code,{children:`prepare(manager, options)`}),` và trả về `,c.jsx(n.code,{children:`manager.toJSONList()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TManager`}),` — Hàm nhà máy trả về trình quản lý danh sách mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions = {} as TOptions`}),` — Tham số lọc, tìm kiếm, sắp xếp và phân trang tùy chọn:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Chuỗi tìm kiếm văn bản không phân biệt hoa thường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Bộ lọc theo trạng thái hệ thống (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),` hoặc `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number`}),` — Số trang bắt đầu từ 1 (ghi đè `,c.jsx(n.code,{children:`offset`}),` khi được truyền).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Số bản ghi tối đa trên mỗi trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — Số bản ghi bỏ qua.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — Biểu thức sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepare?: (manager: TManager, options: TOptions) => Promise<void> | void`}),` — Hook đồng bộ hoặc bất đồng bộ tùy chọn để áp dụng thêm bộ lọc riêng trước khi tuần tự hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo khi bỏ qua).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TManager extends CmsDbListSystemStatusAbstract`}),` — Lớp quản lý danh sách hỗ trợ `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`systemStatus`}),` và `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiListOptions = ExecuteCmsApiListOptions`}),` — Giao diện tham số mở rộng `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = Awaited<ReturnType<TManager['toJSONList']>>`}),` — Dữ liệu trả về phân trang `,c.jsx(n.code,{children:`{ items, meta }`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất trả về `,c.jsx(n.code,{children:`CmsApiSuccessResponse<TResult>`}),` (`,c.jsx(n.code,{children:`{ items, meta }`}),`) hoặc `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus, executeCmsApiList } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};