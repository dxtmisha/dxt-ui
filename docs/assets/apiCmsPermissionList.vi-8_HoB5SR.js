import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsPermissionList - Danh sách quyền hạn CMS`}),`
`,c.jsx(n.h1,{id:`apicmspermissionlist`,children:c.jsx(n.code,{children:`apiCmsPermissionList`})}),`
`,c.jsxs(n.p,{children:[`Truy xuất danh sách quyền hạn CMS có lọc, sắp xếp và phân trang thông qua `,c.jsx(n.code,{children:`CmsPermissionManager`}),` và `,c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin()`}),`, bọc kết quả trong `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn. Hỗ trợ lọc theo `,c.jsx(n.code,{children:`createdOrigin`}),`, tìm kiếm văn bản, trạng thái hệ thống, sắp xếp SQL tùy chỉnh và phân trang mà không làm thay đổi đối tượng tùy chọn truyền vào.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsPermissionListOptions = {}`}),` — Tham số lọc, tìm kiếm, sắp xếp và phân trang tùy chọn kế thừa `,c.jsx(n.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — Lọc theo mã nguồn tạo (`,c.jsx(n.code,{children:`created_origin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Từ khóa tìm kiếm văn bản theo `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),` và `,c.jsx(n.code,{children:`description`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Lọc theo trạng thái hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number`}),` — Số trang (bắt đầu từ `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Số bản ghi tối đa trên mỗi trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — Số lượng bản ghi cần bỏ qua.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — Biểu thức sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),` hoặc danh sách biểu thức.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(n.code,{children:`status`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data: { items, meta } }`}),`) chứa danh sách quyền hạn và siêu dữ liệu phân trang.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) khi truy vấn hoặc xác thực thất bại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsPermissionList } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionList({
  createdOrigin: 'system',
  search: 'posts',
  page: 1,
  limit: 20
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};