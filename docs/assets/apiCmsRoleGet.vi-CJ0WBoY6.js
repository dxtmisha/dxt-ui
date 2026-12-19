import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsRoleGet - Lấy vai trò theo ID hoặc mã`}),`
`,c.jsx(n.h1,{id:`apicmsroleget`,children:c.jsx(n.code,{children:`apiCmsRoleGet`})}),`
`,c.jsxs(n.p,{children:[`Truy xuất một bản ghi vai trò CMS theo `,c.jsx(n.code,{children:`id`}),` hoặc `,c.jsx(n.code,{children:`code`}),` thông qua `,c.jsx(n.code,{children:`CmsRoleItem`}),` và `,c.jsx(n.code,{children:`executeCmsApiGetByCode()`}),`, bọc kết quả trong `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn. Nếu cả `,c.jsx(n.code,{children:`id`}),` và `,c.jsx(n.code,{children:`code`}),` đều không hợp lệ hoặc không tìm thấy bản ghi, hàm trả về `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),` sử dụng `,c.jsx(n.code,{children:`CMS_ROLE_ERROR_GROUP`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsRoleGetOptions`}),` — Tiêu chí tra cứu (cung cấp `,c.jsx(n.code,{children:`id`}),` hoặc `,c.jsx(n.code,{children:`code`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: number`}),` — Mã định danh duy nhất của bản ghi vai trò (được ưu tiên kiểm tra trước khi cung cấp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Mã vai trò duy nhất (được dùng khi không truyền `,c.jsx(n.code,{children:`id`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsRoleJson>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(n.code,{children:`status`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsRoleJson>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) chứa bản chụp vai trò khớp điều kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) khi gặp `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`invalidCode`}),` hoặc `,c.jsx(n.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsRoleGet } from '@dxtmisha/cms-api'

const role = await apiCmsRoleGet({
  code: 'editor'
})

if (role.status === 'success') {
  console.log(role.data.id, role.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};