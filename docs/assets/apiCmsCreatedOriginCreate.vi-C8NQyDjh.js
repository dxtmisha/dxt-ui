import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Functions/apiCmsCreatedOriginCreate - Tạo bản ghi nguồn tạo CMS`}),`
`,c.jsx(n.h1,{id:`apicmscreatedorigincreate`,children:c.jsx(n.code,{children:`apiCmsCreatedOriginCreate`})}),`
`,c.jsxs(n.p,{children:[`Xác thực dữ liệu đầu vào và tạo bản ghi nguồn tạo CMS mới qua `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),`, bọc kết quả trong `,c.jsx(n.code,{children:`CmsApiResponse`}),` chuẩn bằng `,c.jsx(n.code,{children:`executeCmsApiCreate()`}),`. Lỗi xác thực, trùng lặp `,c.jsx(n.code,{children:`code`}),` và lỗi CSDL được tự động chuyển thành `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ApiCmsCreatedOriginCreateOptions`}),` — Dữ liệu tạo bản ghi nguồn tạo:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Mã nguồn tạo duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên hiển thị hoặc khóa dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | null`}),` — Mô tả tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus?: CmsSystemStatus`}),` — Trạng thái hệ thống tùy chọn (mặc định `,c.jsx(n.code,{children:`'active'`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý CSDL CMS tùy chọn (mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` toàn cục khi bỏ qua).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsCreatedOrigin>>`}),` — Kiểu hợp nhất phân biệt theo `,c.jsx(n.code,{children:`status`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsCreatedOrigin>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) chứa bản ghi nguồn tạo vừa tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) khi xác thực hoặc ghi CSDL thất bại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsCreatedOriginCreate } from '@dxtmisha/cms-api'

const result = await apiCmsCreatedOriginCreate({
  code: 'custom-app',
  name: 'Custom Application',
  description: 'Origin for custom integration records'
})

if (result.status === 'success') {
  console.log(result.data.id, result.data.code)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};