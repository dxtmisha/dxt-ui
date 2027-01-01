import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/# Giới thiệu`}),`
`,c.jsx(t.h1,{id:`dxtmishacms-api`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`@dxtmisha/cms-api`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` là thư viện lõi phía máy chủ độc lập với framework dành cho DXT CMS, cung cấp lớp trừu tượng cơ sở dữ liệu, xác thực, phân quyền theo vai trò (RBAC), bộ lưu trữ tệp và key-value, cùng các trình xử lý API chuẩn hóa.`]}),`
`,c.jsx(t.h2,{id:`cài-đặt`,children:`Cài đặt`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/cms-api
`})}),`
`,c.jsx(t.h2,{id:`tại-sao-cần-thư-viện-này`,children:`Tại sao cần thư viện này?`}),`
`,c.jsxs(t.p,{children:[`Xây dựng backend cho CMS đòi hỏi thao tác cơ sở dữ liệu nhất quán, quản lý phiên an toàn, kiểm tra quyền hạn, tải lên tệp tin và xử lý lỗi API đồng bộ. `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` đóng gói toàn bộ logic nghiệp vụ phía máy chủ độc lập với HTTP framework (Nitro/H3, Express, Fastify, Hono, v.v.), giúp các route handler gọn nhẹ và an toàn kiểu dữ liệu.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Lớp Cơ sở dữ liệu & Truy vấn (PostgreSQL + Drizzle ORM)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),`, `,c.jsx(t.code,{children:`CmsDbQuery`}),`, `,c.jsx(t.code,{children:`CmsDbRelation`}),` và `,c.jsx(t.code,{children:`useCmsDb`}),` để quản lý kết nối cơ sở dữ liệu, truy vấn định kiểu, liên kết bảng, phân trang, tìm kiếm, sắp xếp và lọc trạng thái hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initCmsApi`}),` và các hàm `,c.jsx(t.code,{children:`seedCms*`}),` để khởi tạo dữ liệu mặc định cho nguồn tạo, quyền hạn, vai trò và tài khoản quản trị viên.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Xác thực & Phiên làm việc`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth`}),`, `,c.jsx(t.code,{children:`CmsAuthSession`}),`, `,c.jsx(t.code,{children:`CmsAuthCredentials`}),`, `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, `,c.jsx(t.code,{children:`CmsAuthToken`}),` và `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` hỗ trợ kiểm tra mật khẩu, giới hạn tốc độ chống dò mật khẩu, mã phiên 256-bit (lưu dưới dạng băm SHA-256), tự động gia hạn phiên và quản lý cookie `,c.jsx(t.code,{children:`HttpOnly`}),` qua `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Các hàm API dựng sẵn: `,c.jsx(t.code,{children:`apiCmsAuthLogin`}),`, `,c.jsx(t.code,{children:`apiCmsAuthLogout`}),`, `,c.jsx(t.code,{children:`apiCmsAuthLogoutAll`}),`, `,c.jsx(t.code,{children:`apiCmsAuthMe`}),`, `,c.jsx(t.code,{children:`apiCmsAuthSessionList`}),` và `,c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Người dùng, Vai trò, Quyền hạn & Nguồn tạo (RBAC)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Các lớp thực thể và trình quản lý (`,c.jsx(t.code,{children:`CmsUserItem`}),` / `,c.jsx(t.code,{children:`CmsUserManager`}),`, `,c.jsx(t.code,{children:`CmsRoleItem`}),` / `,c.jsx(t.code,{children:`CmsRoleManager`}),`, `,c.jsx(t.code,{children:`CmsPermissionItem`}),` / `,c.jsx(t.code,{children:`CmsPermissionManager`}),`, `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOriginManager`}),`, `,c.jsx(t.code,{children:`CmsSessionItem`}),` / `,c.jsx(t.code,{children:`CmsSessionManager`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Các hàm CRUD API cho vai trò, quyền hạn và nguồn tạo (`,c.jsx(t.code,{children:`apiCmsRole*`}),`, `,c.jsx(t.code,{children:`apiCmsPermission*`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOrigin*`}),`) xây dựng trên `,c.jsx(t.code,{children:`executeCmsApi*`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Lưu trữ Tệp tin & Key-Value`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Trừu tượng tệp tin thống nhất (`,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsFileAbstract`}),`) với các bộ chuyển đổi `,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` và `,c.jsx(t.code,{children:`CmsFileGoogle`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trừu tượng lưu trữ key-value (`,c.jsx(t.code,{children:`CmsStorage`}),`, `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`) với `,c.jsx(t.code,{children:`CmsStorageLocal`}),` và `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Bảo mật & Định dạng phản hồi API chuẩn`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsPassword`}),` và `,c.jsx(t.code,{children:`CmsVerification`}),` để băm mật khẩu và mã xác minh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApi`}),`, `,c.jsx(t.code,{children:`toApiErrorResponse`}),` và `,c.jsx(t.code,{children:`registerCmsErrorCauses`}),` giúp trả về định dạng chuẩn `,c.jsx(t.code,{children:`{ status: 'success', data }`}),` và `,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};