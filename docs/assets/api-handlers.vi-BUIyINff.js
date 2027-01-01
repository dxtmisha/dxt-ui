import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/6. Trình xử lý API & Lỗi`}),`
`,c.jsx(t.h1,{id:`trình-xử-lý-api--lỗi`,children:`Trình xử lý API & Lỗi`}),`
`,c.jsxs(t.p,{children:[`Tất cả các điểm cuối API trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` đều tuân theo định dạng phản hồi thống nhất và cơ chế xử lý lỗi tập trung.`]}),`
`,c.jsxs(t.h2,{id:`định-dạng-phản-hồi-chuẩn-executecmsapi`,children:[`Định dạng phản hồi chuẩn (`,c.jsx(t.code,{children:`executeCmsApi`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`executeCmsApi`}),` bọc mọi tác vụ đồng bộ hoặc bất đồng bộ và đảm bảo trả về `,c.jsx(t.code,{children:`CmsApiResponse<T>`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thành công`}),`: `,c.jsx(t.code,{children:`{ status: 'success', data }`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lỗi`}),`: `,c.jsx(t.code,{children:`{ status: 'error', code, message, retryAfterMs? }`}),` (chuyển đổi qua `,c.jsx(t.code,{children:`toApiErrorResponse`}),`)`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { executeCmsApi } from '@dxtmisha/cms-api'

export async function getStatus() {
  return await executeCmsApi(async () => ({ ok: true }))
}
`})}),`
`,c.jsx(t.h2,{id:`bộ-thực-thi-crud-dùng-chung`,children:`Bộ thực thi CRUD dùng chung`}),`
`,c.jsxs(t.p,{children:[`Các hàm dùng chung trong `,c.jsx(t.code,{children:`functions/api/common/`}),` giúp giảm mã lặp khi tạo endpoint mới:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiList`}),` — truy vấn danh sách có phân trang, tìm kiếm và sắp xếp`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiListCreatedOrigin`}),` — truy vấn danh sách lọc theo `,c.jsx(t.code,{children:`createdOriginId`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiGet`}),` / `,c.jsx(t.code,{children:`executeCmsApiGetByCode`}),` — lấy một bản ghi theo `,c.jsx(t.code,{children:`id`}),` hoặc `,c.jsx(t.code,{children:`code`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiCreate`}),` — tạo bản ghi`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiUpdate`}),` — cập nhật bản ghi`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApiDelete`}),` — xóa bản ghi`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`đăng-ký-mã-lỗi-registercmserrorcauses`,children:[`Đăng ký mã lỗi (`,c.jsx(t.code,{children:`registerCmsErrorCauses`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`registerCmsErrorCauses()`}),` đăng ký toàn bộ nhóm lỗi CMS (`,c.jsx(t.code,{children:`auth`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`file`}),`, `,c.jsx(t.code,{children:`password`}),`, `,c.jsx(t.code,{children:`permission`}),`, `,c.jsx(t.code,{children:`role`}),`, `,c.jsx(t.code,{children:`storage`}),`, `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`verification`}),`, `,c.jsx(t.code,{children:`createdOrigin`}),`) vào `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};