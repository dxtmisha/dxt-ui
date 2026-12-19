import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsPermissionUpdate - Cập nhật bản ghi quyền hạn CMS`}),`
`,c.jsx(n.h1,{id:`apicmspermissionupdate`,children:c.jsx(n.code,{children:`apiCmsPermissionUpdate`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật bản ghi quyền hạn CMS hiện có theo `,c.jsx(n.code,{children:`id`}),` qua `,c.jsx(n.code,{children:`CmsPermissionItem`}),` và `,c.jsx(n.code,{children:`executeCmsApiUpdate()`}),`, trả về bản chụp mới nhất trong `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn. Kiểm tra tính hợp lệ, phát hiện trùng lặp `,c.jsx(n.code,{children:`code`}),` và bảo vệ các quyền hạn hệ thống không bị chỉnh sửa.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionUpdateOptions`}),` — Dữ liệu cập nhật gồm mã định danh và các trường thay đổi:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Mã định danh duy nhất của bản ghi cần cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: string`}),` — Mã quyền hạn duy nhất mới (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Tên hiển thị hoặc khóa dịch mới (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | null`}),` — Mô tả mới (truyền `,c.jsx(n.code,{children:`null`}),` để xóa mô tả).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Trạng thái hệ thống mới (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — Mã nguồn tạo mới (truyền `,c.jsx(n.code,{children:`null`}),` để xóa nguồn tạo).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(n.code,{children:`status`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) chứa bản chụp bản ghi sau khi cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) khi gặp `,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`notFound`}),`, chặn sửa bản ghi hệ thống hoặc lỗi xác thực/CSDL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionUpdate({
  id: 24,
  name: 'Manage Articles',
  description: 'Updated permission description'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};