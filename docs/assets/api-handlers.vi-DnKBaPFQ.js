import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/6. Trình xử lý API & Lỗi`}),`
`,c.jsx(n.h1,{id:`trình-xử-lý-api--lỗi`,children:`Trình xử lý API & Lỗi`}),`
`,c.jsxs(n.p,{children:[`Tất cả các điểm cuối API trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` đều tuân theo định dạng phản hồi thống nhất và cơ chế xử lý lỗi tập trung.`]}),`
`,c.jsxs(n.h2,{id:`định-dạng-phản-hồi-chuẩn-executecmsapi`,children:[`Định dạng phản hồi chuẩn (`,c.jsx(n.code,{children:`executeCmsApi`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`executeCmsApi`}),` bọc mọi tác vụ đồng bộ hoặc bất đồng bộ và đảm bảo trả về `,c.jsx(n.code,{children:`CmsApiResponse<T>`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thành công`}),`: `,c.jsx(n.code,{children:`{ status: 'success', data }`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lỗi`}),`: `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` (chuyển đổi qua `,c.jsx(n.code,{children:`toApiErrorResponse`}),`)`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { executeCmsApi } from '@dxtmisha/cms-api'

export async function getStatus() {
  return await executeCmsApi(async () => ({ ok: true }))
}
`})}),`
`,c.jsx(n.h2,{id:`bộ-thực-thi-crud-dùng-chung`,children:`Bộ thực thi CRUD dùng chung`}),`
`,c.jsxs(n.p,{children:[`Các hàm dùng chung trong `,c.jsx(n.code,{children:`functions/api/common/`}),` giúp giảm mã lặp khi tạo endpoint mới:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiList`}),` — truy vấn danh sách có phân trang, tìm kiếm và sắp xếp`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiListCreatedOrigin`}),` — truy vấn danh sách lọc theo `,c.jsx(n.code,{children:`createdOriginId`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiGet`}),` / `,c.jsx(n.code,{children:`executeCmsApiGetByCode`}),` — lấy một bản ghi theo `,c.jsx(n.code,{children:`id`}),` hoặc `,c.jsx(n.code,{children:`code`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiCreate`}),` — tạo bản ghi`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiUpdate`}),` — cập nhật bản ghi`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApiDelete`}),` — xóa bản ghi`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`đăng-ký-mã-lỗi-registercmserrorcauses`,children:[`Đăng ký mã lỗi (`,c.jsx(n.code,{children:`registerCmsErrorCauses`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`registerCmsErrorCauses()`}),` đăng ký toàn bộ nhóm lỗi CMS (`,c.jsx(n.code,{children:`auth`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`file`}),`, `,c.jsx(n.code,{children:`password`}),`, `,c.jsx(n.code,{children:`permission`}),`, `,c.jsx(n.code,{children:`role`}),`, `,c.jsx(n.code,{children:`storage`}),`, `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`verification`}),`, `,c.jsx(n.code,{children:`createdOrigin`}),`) vào `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};