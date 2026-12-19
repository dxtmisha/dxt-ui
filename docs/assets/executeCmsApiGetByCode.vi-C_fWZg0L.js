import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApiGetByCode - Truy xuất bản ghi theo ID hoặc Code`}),`
`,c.jsx(n.h1,{id:`executecmsapigetbycode`,children:c.jsx(n.code,{children:`executeCmsApiGetByCode`})}),`
`,c.jsxs(n.p,{children:[`Hàm mở rộng từ `,c.jsx(n.code,{children:`executeCmsApiGet()`}),` dành cho các thực thể CMS hỗ trợ tra cứu theo mã duy nhất (`,c.jsx(n.code,{children:`loadByCode()`}),`). Khi `,c.jsx(n.code,{children:`options.id !== undefined`}),`, hàm tải bản ghi theo `,c.jsx(n.code,{children:`id`}),`; ngược lại khi `,c.jsx(n.code,{children:`options.code !== undefined`}),`, hàm tải nghiêm ngặt qua `,c.jsx(n.code,{children:`item.loadByCode(options.code, true)`}),` (ném lỗi `,c.jsx(n.code,{children:`invalidCode`}),` nếu mã rỗng hoặc chứa khoảng trắng).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (databaseInstance?: CmsDbInstance) => TItem`}),` — Hàm nhà máy trả về thực thể hỗ trợ `,c.jsx(n.code,{children:`loadByCode()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: TOptions`}),` — Tham số tra cứu:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: number`}),` — Định danh bản ghi (được ưu tiên khi truyền vào).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Mã duy nhất của thực thể.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup: string`}),` — Tên nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),` dùng cho lỗi `,c.jsx(n.code,{children:`notFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` trong hàm khởi tạo thực thể khi bỏ qua).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends CmsDbItemAbstract & { loadByCode(code: string, isError?: boolean): Promise<unknown> }`}),` — Lớp thực thể có phương thức `,c.jsx(n.code,{children:`loadByCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TOptions extends ExecuteCmsApiGetByCodeOptions = ExecuteCmsApiGetByCodeOptions`}),` — Giao diện tham số tra cứu mở rộng `,c.jsx(n.code,{children:`{ id?: number; code?: string }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult = CmsDbItemJson<TItem>`}),` — Kiểu bản ghi JSON trả về bởi `,c.jsx(n.code,{children:`item.toJSON()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — Kiểu hợp nhất trả về bản chụp bản ghi tìm được hoặc `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleItem, executeCmsApiGetByCode } from '@dxtmisha/cms-api'

const byCode = await executeCmsApiGetByCode(
  database => new CmsRoleItem(undefined, database),
  { code: 'admin' },
  'cms-role'
)

if (byCode.status === 'success') {
  console.log(byCode.data.name, byCode.data.permissions)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};