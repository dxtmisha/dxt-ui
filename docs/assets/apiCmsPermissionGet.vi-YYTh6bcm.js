import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsPermissionGet - Lấy quyền hạn theo ID hoặc mã`}),`
`,c.jsx(t.h1,{id:`apicmspermissionget`,children:c.jsx(t.code,{children:`apiCmsPermissionGet`})}),`
`,c.jsxs(t.p,{children:[`Truy xuất một bản ghi quyền hạn CMS theo `,c.jsx(t.code,{children:`id`}),` hoặc `,c.jsx(t.code,{children:`code`}),` thông qua `,c.jsx(t.code,{children:`CmsPermissionItem`}),` và `,c.jsx(t.code,{children:`executeCmsApiGetByCode()`}),`, bọc kết quả trong `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn. Nếu cả `,c.jsx(t.code,{children:`id`}),` và `,c.jsx(t.code,{children:`code`}),` đều không hợp lệ hoặc không tìm thấy bản ghi, hàm trả về `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),` sử dụng `,c.jsx(t.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionGetOptions`}),` — Tiêu chí tra cứu (cung cấp `,c.jsx(t.code,{children:`id`}),` hoặc `,c.jsx(t.code,{children:`code`}),`):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: number`}),` — Mã định danh duy nhất của bản ghi quyền hạn (được ưu tiên kiểm tra trước khi cung cấp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Mã quyền hạn duy nhất (được dùng khi không truyền `,c.jsx(t.code,{children:`id`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(t.code,{children:`status`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa bản chụp quyền hạn khớp điều kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) khi gặp `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`invalidCode`}),` hoặc `,c.jsx(t.code,{children:`notFound`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionGet } from '@dxtmisha/cms-api'

const permission = await apiCmsPermissionGet({
  code: 'posts:publish'
})

if (permission.status === 'success') {
  console.log(permission.data.id, permission.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};