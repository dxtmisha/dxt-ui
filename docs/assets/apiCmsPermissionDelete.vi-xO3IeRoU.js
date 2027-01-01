import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsPermissionDelete - Xóa bản ghi quyền hạn CMS`}),`
`,c.jsx(t.h1,{id:`apicmspermissiondelete`,children:c.jsx(t.code,{children:`apiCmsPermissionDelete`})}),`
`,c.jsxs(t.p,{children:[`Xác thực `,c.jsx(t.code,{children:`id`}),` bản ghi, tải và xóa quyền hạn CMS tương ứng qua `,c.jsx(t.code,{children:`CmsPermissionItem`}),`, bọc kết quả trong `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn bằng `,c.jsx(t.code,{children:`executeCmsApiDelete()`}),`. Bảo vệ quyền hạn hệ thống khỏi bị xóa và chuyển lỗi thiếu bản ghi hoặc xác thực thành `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionDeleteOptions`}),` — Tùy chọn chỉ định bản ghi cần xóa:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Mã định danh duy nhất của bản ghi quyền hạn.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<void>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(t.code,{children:`status`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<undefined>`}),` (`,c.jsx(t.code,{children:`{ status: 'success' }`}),`) khi xóa bản ghi thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) nếu `,c.jsx(t.code,{children:`id`}),` không hợp lệ, bản ghi không tồn tại, không được phép xóa quyền hạn hệ thống hoặc có lỗi CSDL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionDelete } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionDelete({
  id: 24
})

if (result.status === 'success') {
  console.log('Permission deleted')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};