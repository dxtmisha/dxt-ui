import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/executeCmsApi - Bộ bọc xử lý API thống nhất`}),`
`,c.jsx(n.h1,{id:`executecmsapi`,children:c.jsx(n.code,{children:`executeCmsApi`})}),`
`,c.jsxs(n.p,{children:[`Thực thi an toàn một hàm đồng bộ, bất đồng bộ, `,c.jsx(n.code,{children:`Promise`}),` hoặc giá trị trực tiếp thông qua `,c.jsx(n.code,{children:`executePromise()`}),` và bọc kết quả thành công vào cấu trúc chuẩn `,c.jsx(n.code,{children:`{ status: 'success', data }`}),` (`,c.jsx(n.code,{children:`CmsApiSuccessResponse`}),`). Khi có ngoại lệ, hàm chuyển đổi lỗi qua `,c.jsx(n.code,{children:`toApiErrorResponse()`}),` thành `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` (`,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`) và ghi nhận một lần các lỗi không phải `,c.jsx(n.code,{children:`ErrorCenterError`}),` vào nhóm `,c.jsx(n.code,{children:`'api'`}),` qua `,c.jsx(n.code,{children:`ErrorCenter.on()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (() => PromiseLike<T> | T) | PromiseLike<T> | T`}),` — Hàm thực thi, `,c.jsx(n.code,{children:`Promise`}),` hoặc giá trị trực tiếp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T = unknown`}),` — Kiểu trả về của callback hoặc giá trị bên trong `,c.jsx(n.code,{children:`PromiseLike`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<Awaited<T>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(n.code,{children:`status`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<Awaited<T>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) khi thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) khi bắt được lỗi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleManager, executeCmsApi } from '@dxtmisha/cms-api'

const result = await executeCmsApi(async () => {
  const manager = new CmsRoleManager().setPage(1, 20)
  return await manager.toJSONList()
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta)
} else {
  console.error(result.code, result.message)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};