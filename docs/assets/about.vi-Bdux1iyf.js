import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/# Giới thiệu`}),`
`,c.jsx(n.h1,{id:`dxtmishacms-api`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`@dxtmisha/cms-api`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` là thư viện lõi phía máy chủ độc lập với framework dành cho DXT CMS, cung cấp lớp trừu tượng cơ sở dữ liệu, xác thực, phân quyền theo vai trò (RBAC), bộ lưu trữ tệp và key-value, cùng các trình xử lý API chuẩn hóa.`]}),`
`,c.jsx(n.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/cms-api
`})}),`
`,c.jsx(n.h2,{id:`tại-sao-cần-thư-viện-này`,children:`Tại sao cần thư viện này?`}),`
`,c.jsxs(n.p,{children:[`Xây dựng backend cho CMS đòi hỏi thao tác cơ sở dữ liệu nhất quán, quản lý phiên an toàn, kiểm tra quyền hạn, tải lên tệp tin và xử lý lỗi API đồng bộ. `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` đóng gói toàn bộ logic nghiệp vụ phía máy chủ độc lập với HTTP framework (Nitro/H3, Express, Fastify, Hono, v.v.), giúp các route handler gọn nhẹ và an toàn kiểu dữ liệu.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Lớp Cơ sở dữ liệu & Truy vấn (PostgreSQL + Drizzle ORM)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),`, `,c.jsx(n.code,{children:`CmsDbQuery`}),`, `,c.jsx(n.code,{children:`CmsDbRelation`}),` và `,c.jsx(n.code,{children:`useCmsDb`}),` để quản lý kết nối cơ sở dữ liệu, truy vấn định kiểu, liên kết bảng, phân trang, tìm kiếm, sắp xếp và lọc trạng thái hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initCms`}),` và các hàm `,c.jsx(n.code,{children:`seedCms*`}),` để khởi tạo dữ liệu mặc định cho nguồn tạo, quyền hạn, vai trò và tài khoản quản trị viên.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Xác thực & Phiên làm việc`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth`}),`, `,c.jsx(n.code,{children:`CmsAuthSession`}),`, `,c.jsx(n.code,{children:`CmsAuthCredentials`}),`, `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, `,c.jsx(n.code,{children:`CmsAuthToken`}),` và `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` hỗ trợ kiểm tra mật khẩu, giới hạn tốc độ chống dò mật khẩu, mã phiên 256-bit (lưu dưới dạng băm SHA-256), tự động gia hạn phiên và quản lý cookie `,c.jsx(n.code,{children:`HttpOnly`}),` qua `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Các hàm API dựng sẵn: `,c.jsx(n.code,{children:`apiCmsAuthLogin`}),`, `,c.jsx(n.code,{children:`apiCmsAuthLogout`}),`, `,c.jsx(n.code,{children:`apiCmsAuthLogoutAll`}),`, `,c.jsx(n.code,{children:`apiCmsAuthMe`}),`, `,c.jsx(n.code,{children:`apiCmsAuthSessionList`}),` và `,c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Người dùng, Vai trò, Quyền hạn & Nguồn tạo (RBAC)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Các lớp thực thể và trình quản lý (`,c.jsx(n.code,{children:`CmsUserItem`}),` / `,c.jsx(n.code,{children:`CmsUserManager`}),`, `,c.jsx(n.code,{children:`CmsRoleItem`}),` / `,c.jsx(n.code,{children:`CmsRoleManager`}),`, `,c.jsx(n.code,{children:`CmsPermissionItem`}),` / `,c.jsx(n.code,{children:`CmsPermissionManager`}),`, `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),`, `,c.jsx(n.code,{children:`CmsSessionItem`}),` / `,c.jsx(n.code,{children:`CmsSessionManager`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Các hàm CRUD API cho vai trò, quyền hạn và nguồn tạo (`,c.jsx(n.code,{children:`apiCmsRole*`}),`, `,c.jsx(n.code,{children:`apiCmsPermission*`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOrigin*`}),`) xây dựng trên `,c.jsx(n.code,{children:`executeCmsApi*`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Lưu trữ Tệp tin & Key-Value`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Trừu tượng tệp tin thống nhất (`,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsFileAbstract`}),`) với các bộ chuyển đổi `,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` và `,c.jsx(n.code,{children:`CmsFileGoogle`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trừu tượng lưu trữ key-value (`,c.jsx(n.code,{children:`CmsStorage`}),`, `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`) với `,c.jsx(n.code,{children:`CmsStorageLocal`}),` và `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Bảo mật & Định dạng phản hồi API chuẩn`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsPassword`}),` và `,c.jsx(n.code,{children:`CmsVerification`}),` để băm mật khẩu và mã xác minh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApi`}),`, `,c.jsx(n.code,{children:`toApiErrorResponse`}),` và `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),` giúp trả về định dạng chuẩn `,c.jsx(n.code,{children:`{ status: 'success', data }`}),` và `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};