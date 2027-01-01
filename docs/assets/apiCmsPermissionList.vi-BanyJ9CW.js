import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsPermissionList - Danh sách quyền hạn CMS`}),`
`,c.jsx(t.h1,{id:`apicmspermissionlist`,children:c.jsx(t.code,{children:`apiCmsPermissionList`})}),`
`,c.jsxs(t.p,{children:[`Truy xuất danh sách quyền hạn CMS có lọc, sắp xếp và phân trang thông qua `,c.jsx(t.code,{children:`CmsPermissionManager`}),` và `,c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin()`}),`, bọc kết quả trong `,c.jsx(t.code,{children:`CmsApiResponse`}),` chuẩn. Hỗ trợ lọc theo `,c.jsx(t.code,{children:`createdOrigin`}),`, tìm kiếm văn bản, trạng thái hệ thống, sắp xếp SQL tùy chỉnh và phân trang mà không làm thay đổi đối tượng tùy chọn truyền vào.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiCmsPermissionListOptions = {}`}),` — Tham số lọc, tìm kiếm, sắp xếp và phân trang tùy chọn kế thừa `,c.jsx(t.code,{children:`ExecuteCmsApiListOptions`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — Lọc theo mã nguồn tạo (`,c.jsx(t.code,{children:`created_origin`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Từ khóa tìm kiếm văn bản theo `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),` và `,c.jsx(t.code,{children:`description`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus?: CmsSystemStatus`}),` — Lọc theo trạng thái hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number`}),` — Số trang (bắt đầu từ `,c.jsx(t.code,{children:`1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — Số bản ghi tối đa trên mỗi trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — Số lượng bản ghi cần bỏ qua.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly (SQL | undefined)[]`}),` — Biểu thức sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),` hoặc danh sách biểu thức.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(t.code,{children:`status`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsApiListResponse<CmsDbCreatedOriginJson<CmsPermission>>>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data: { items, meta } }`}),`) chứa danh sách quyền hạn và siêu dữ liệu phân trang.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) khi truy vấn hoặc xác thực thất bại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsPermissionList } from '@dxtmisha/cms-api'

const result = await apiCmsPermissionList({
  createdOrigin: 'system',
  search: 'posts',
  page: 1,
  limit: 20
})

if (result.status === 'success') {
  console.log(result.data.items, result.data.meta.total)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};