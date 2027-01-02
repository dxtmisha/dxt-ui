import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiGetByCode - Truy xuất bản ghi theo ID hoặc Code`}),`
`,c.jsx(t.h1,{id:`executecmsapigetbycode`,children:c.jsx(t.code,{children:`executeCmsApiGetByCode`})}),`
`,c.jsxs(t.p,{children:[`Hàm mở rộng từ `,c.jsx(t.code,{children:`executeCmsApiGet()`}),` dành cho các thực thể CMS hỗ trợ tra cứu theo mã duy nhất (`,c.jsx(t.code,{children:`loadByCode()`}),`). Khi `,c.jsx(t.code,{children:`options.id !== undefined`}),`, hàm tải bản ghi theo `,c.jsx(t.code,{children:`id`}),`; ngược lại khi `,c.jsx(t.code,{children:`options.code !== undefined`}),`, hàm tải nghiêm ngặt qua `,c.jsx(t.code,{children:`item.loadByCode(options.code, true)`}),` (ném lỗi `,c.jsx(t.code,{children:`invalidCode`}),` nếu mã rỗng hoặc chứa khoảng trắng).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể hỗ trợ `,c.jsx(t.code,{children:`loadByCode()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: TOptions`}),` — Tham số tra cứu:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — Định danh bản ghi (được ưu tiên khi truyền vào).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Mã duy nhất của thực thể.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup: string`}),` — Tên nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),` dùng cho lỗi `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends CmsDbItemAbstract & { loadByCode(code: string, isError?: boolean): Promise<unknown> }`}),` — Lớp thực thể có phương thức `,c.jsx(t.code,{children:`loadByCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TOptions extends ExecuteCmsApiGetByCodeOptions = ExecuteCmsApiGetByCodeOptions`}),` — Giao diện tham số tra cứu mở rộng `,c.jsx(t.code,{children:`{ id?: number; code?: string }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(t.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất trả về bản chụp bản ghi tìm được hoặc `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleItem, executeCmsApiGetByCode } from '@dxtmisha/cms-api'

const byCode = await executeCmsApiGetByCode(
  database => new CmsRoleItem(undefined, database),
  { code: 'admin' },
  'cms-role'
)

if (byCode.status === 'success') {
  console.log(byCode.data.name, byCode.data.permissions)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};