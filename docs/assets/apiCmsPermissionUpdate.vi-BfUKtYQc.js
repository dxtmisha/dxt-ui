import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsPermissionUpdate - Cập nhật bản ghi quyền hạn CMS`}),`
`,c.jsx(t.h1,{id:`apicmspermissionupdate`,children:c.jsx(t.code,{children:`apiCmsPermissionUpdate`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật bản ghi quyền hạn CMS hiện có theo `,c.jsx(t.code,{children:`id`}),` qua `,c.jsx(t.code,{children:`CmsPermissionItem`}),` và `,c.jsx(t.code,{children:`executeCmsApiUpdate()`}),`, trả về bản chụp mới nhất trong `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn. Kiểm tra tính hợp lệ, phát hiện trùng lặp `,c.jsx(t.code,{children:`code`}),` và bảo vệ các quyền hạn hệ thống không bị chỉnh sửa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionUpdateOptions`}),` — Dữ liệu cập nhật gồm mã định danh và các trường thay đổi:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Mã định danh duy nhất của bản ghi cần cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: string`}),` — Mã quyền hạn duy nhất mới (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Tên hiển thị hoặc khóa dịch mới (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | null`}),` — Mô tả mới (truyền `,c.jsx(t.code,{children:`null`}),` để xóa mô tả).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Trạng thái hệ thống mới (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — Mã nguồn tạo mới (truyền `,c.jsx(t.code,{children:`null`}),` để xóa nguồn tạo).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(t.code,{children:`status`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsDbCreatedOriginJson<CmsPermission>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) chứa bản chụp bản ghi sau khi cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) khi gặp `,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`notFound`}),`, chặn sửa bản ghi hệ thống hoặc lỗi xác thực/CSDL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionUpdate } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionUpdate({
  id: 24,
  name: 'Manage Articles',
  description: 'Updated permission description'
})

if (result.status === 'success') {
  console.log(result.data.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};