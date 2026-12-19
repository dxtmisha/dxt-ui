import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsRoleDelete - Xóa bản ghi vai trò CMS`}),`
`,c.jsx(n.h1,{id:`apicmsroledelete`,children:c.jsx(n.code,{children:`apiCmsRoleDelete`})}),`
`,c.jsxs(n.p,{children:[`Xác thực `,c.jsx(n.code,{children:`id`}),` bản ghi, tải và xóa vai trò CMS tương ứng qua `,c.jsx(n.code,{children:`CmsRoleItem`}),`, bọc kết quả trong `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn bằng `,c.jsx(n.code,{children:`executeCmsApiDelete()`}),`. Bảo vệ vai trò hệ thống khỏi bị xóa và chuyển lỗi thiếu bản ghi hoặc xác thực thành `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsRoleDeleteOptions`}),` — Tùy chọn chỉ định bản ghi cần xóa:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Mã định danh duy nhất của bản ghi vai trò.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<void>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(n.code,{children:`status`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<undefined>`}),` (`,c.jsx(n.code,{children:`{ status: 'success' }`}),`) khi xóa bản ghi thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) nếu `,c.jsx(n.code,{children:`id`}),` không hợp lệ, bản ghi không tồn tại, không được phép xóa vai trò hệ thống hoặc có lỗi CSDL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsRoleDelete } from '@dxtmisha/cms-api'

const result = await apiCmsRoleDelete({
  id: 8
})

if (result.status === 'success') {
  console.log('Role deleted')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};