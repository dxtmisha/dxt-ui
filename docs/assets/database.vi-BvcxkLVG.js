import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/2. Cơ sở dữ liệu & Truy vấn`}),`
`,c.jsx(n.h1,{id:`cơ-sở-dữ-liệu--truy-vấn`,children:`Cơ sở dữ liệu & Truy vấn`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` sử dụng PostgreSQL với Drizzle ORM và đóng gói kết nối, trình tạo truy vấn cũng như thao tác thực thể vào các lớp và hàm tái sử dụng.`]}),`
`,c.jsxs(n.h2,{id:`quản-lý-kết-nối-cmsdbinstance--usecmsdb`,children:[`Quản lý kết nối (`,c.jsx(n.code,{children:`CmsDbInstance`}),` & `,c.jsx(n.code,{children:`useCmsDb`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),` quản lý vòng đời thực thể Drizzle `,c.jsx(n.code,{children:`CmsDb`}),` và chuỗi kết nối.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useCmsDb`}),` cung cấp quyền truy cập trực tiếp vào kết nối cơ sở dữ liệu hiện tại trong các trình xử lý máy chủ.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsDbInstance, useCmsDb } from '@dxtmisha/cms-api'

// Standalone instance
const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)

// Shared instance
const { setCmsDbConnectionString, getCmsDb } = useCmsDb()
setCmsDbConnectionString(process.env.DATABASE_URL)
const db = getCmsDb()
`})}),`
`,c.jsxs(n.h2,{id:`trình-tạo-truy-vấn-cmsdbquery--cmsdbrelation`,children:[`Trình tạo truy vấn (`,c.jsx(n.code,{children:`CmsDbQuery`}),` & `,c.jsx(n.code,{children:`CmsDbRelation`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbQuery`}),` xây dựng các truy vấn SELECT, INSERT, UPDATE, DELETE an toàn kiểu với phân trang, sắp xếp, tìm kiếm và lọc trạng thái hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbRelation`}),` xử lý các truy vấn bảng trung gian nhiều-nhiều (như vai trò của người dùng, quyền của vai trò).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-lớp-trừu-tượng`,children:`Hệ thống lớp trừu tượng`}),`
`,c.jsx(n.p,{children:`Các trình quản lý và thực thể được xây dựng trên các lớp cơ sở dạng mô-đun:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cơ sở & Thực thể`}),`: `,c.jsx(n.code,{children:`CmsDbAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbCodeAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy vấn danh sách`}),`: `,c.jsx(n.code,{children:`CmsDbListAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListLimitAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSelectAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListWhereAbstract`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tiện-ích-schema--truy-vấn`,children:`Tiện ích Schema & Truy vấn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cột dữ liệu`}),`: `,c.jsx(n.code,{children:`getCmsBaseColumns`}),`, `,c.jsx(n.code,{children:`getCmsBasicInfoColumns`}),`, `,c.jsx(n.code,{children:`getCmsIdColumn`}),`, `,c.jsx(n.code,{children:`getCmsCodeColumn`}),`, `,c.jsx(n.code,{children:`getCmsNameColumn`}),`, `,c.jsx(n.code,{children:`getCmsDescriptionColumn`}),`, `,c.jsx(n.code,{children:`getCmsMetadataColumn`}),`, `,c.jsx(n.code,{children:`getCmsSystemStatusColumn`}),`, `,c.jsx(n.code,{children:`getCmsCreatedOriginColumn`}),`, `,c.jsx(n.code,{children:`getCmsTimestampColumns`}),`, `,c.jsx(n.code,{children:`getCmsCreatedAtColumn`}),`, `,c.jsx(n.code,{children:`getCmsUpdatedAtColumn`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiện ích truy vấn`}),`: `,c.jsx(n.code,{children:`escapeCmsSearchPattern`}),`, `,c.jsx(n.code,{children:`toIds`}),`, `,c.jsx(n.code,{children:`toCodes`}),`, `,c.jsx(n.code,{children:`toColumnKey`}),`, `,c.jsx(n.code,{children:`toOrderBy`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};