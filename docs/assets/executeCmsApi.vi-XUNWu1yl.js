import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApi - Bộ bọc xử lý API thống nhất`}),`
`,c.jsx(t.h1,{id:`executecmsapi`,children:c.jsx(t.code,{children:`executeCmsApi`})}),`
`,c.jsxs(t.p,{children:[`Thực thi an toàn một hàm đồng bộ, bất đồng bộ, `,c.jsx(t.code,{children:`Promise`}),` hoặc giá trị trực tiếp thông qua `,c.jsx(t.code,{children:`executePromise()`}),` và bọc kết quả thành công vào cấu trúc chuẩn `,c.jsx(t.code,{children:`{ status: 'success', data }`}),` (`,c.jsx(t.code,{children:`CmsApiSuccessResponse`}),`). Khi có ngoại lệ, hàm chuyển đổi lỗi qua `,c.jsx(t.code,{children:`toApiErrorResponse()`}),` thành `,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),` (`,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`) và ghi nhận một lần các lỗi không phải `,c.jsx(t.code,{children:`ErrorCenterError`}),` vào nhóm `,c.jsx(t.code,{children:`'api'`}),` qua `,c.jsx(t.code,{children:`ErrorCenter.on()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T`}),` — Hàm thực thi, `,c.jsx(t.code,{children:`Promise`}),` hoặc giá trị trực tiếp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T = unknown`}),` — Kiểu trả về của callback hoặc giá trị bên trong `,c.jsx(t.code,{children:`PromiseLike`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<Awaited<T>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(t.code,{children:`status`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<Awaited<T>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) khi thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) khi bắt được lỗi.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleManager, executeCmsApi } from '@dxtmisha/cms-api'

const result = await executeCmsApi(async () => {
  const manager = new CmsRoleManager().setPage(1, 20)
  return await manager.toJSONList()
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta)
} else {
  console.error(result.code, result.message)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};