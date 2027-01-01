import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/2. Cơ sở dữ liệu & Truy vấn`}),`
`,c.jsx(t.h1,{id:`cơ-sở-dữ-liệu--truy-vấn`,children:`Cơ sở dữ liệu & Truy vấn`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` sử dụng PostgreSQL với Drizzle ORM và đóng gói kết nối, trình tạo truy vấn cũng như thao tác thực thể vào các lớp và hàm tái sử dụng.`]}),`
`,c.jsxs(t.h2,{id:`quản-lý-kết-nối-cmsdbinstance--usecmsdb`,children:[`Quản lý kết nối (`,c.jsx(t.code,{children:`CmsDbInstance`}),` & `,c.jsx(t.code,{children:`useCmsDb`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),` quản lý vòng đời thực thể Drizzle `,c.jsx(t.code,{children:`CmsDb`}),` và chuỗi kết nối.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useCmsDb`}),` cung cấp quyền truy cập trực tiếp vào kết nối cơ sở dữ liệu hiện tại trong các trình xử lý máy chủ.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsDbInstance, useCmsDb } from '@dxtmisha/cms-api'

// Standalone instance
const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)

// Shared instance
const { setCmsDbConnectionString, getCmsDb } = useCmsDb()
setCmsDbConnectionString(process.env.DATABASE_URL)
const db = getCmsDb()
`})}),`
`,c.jsxs(t.h2,{id:`trình-tạo-truy-vấn-cmsdbquery--cmsdbrelation`,children:[`Trình tạo truy vấn (`,c.jsx(t.code,{children:`CmsDbQuery`}),` & `,c.jsx(t.code,{children:`CmsDbRelation`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbQuery`}),` xây dựng các truy vấn SELECT, INSERT, UPDATE, DELETE an toàn kiểu với phân trang, sắp xếp, tìm kiếm và lọc trạng thái hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbRelation`}),` xử lý các truy vấn bảng trung gian nhiều-nhiều (như vai trò của người dùng, quyền của vai trò).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-lớp-trừu-tượng`,children:`Hệ thống lớp trừu tượng`}),`
`,c.jsx(t.p,{children:`Các trình quản lý và thực thể được xây dựng trên các lớp cơ sở dạng mô-đun:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cơ sở & Thực thể`}),`: `,c.jsx(t.code,{children:`CmsDbAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbCodeAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy vấn danh sách`}),`: `,c.jsx(t.code,{children:`CmsDbListAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListLimitAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListWhereAbstract`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tiện-ích-schema--truy-vấn`,children:`Tiện ích Schema & Truy vấn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cột dữ liệu`}),`: `,c.jsx(t.code,{children:`getCmsBaseColumns`}),`, `,c.jsx(t.code,{children:`getCmsBasicInfoColumns`}),`, `,c.jsx(t.code,{children:`getCmsIdColumn`}),`, `,c.jsx(t.code,{children:`getCmsCodeColumn`}),`, `,c.jsx(t.code,{children:`getCmsNameColumn`}),`, `,c.jsx(t.code,{children:`getCmsDescriptionColumn`}),`, `,c.jsx(t.code,{children:`getCmsMetadataColumn`}),`, `,c.jsx(t.code,{children:`getCmsSystemStatusColumn`}),`, `,c.jsx(t.code,{children:`getCmsCreatedOriginColumn`}),`, `,c.jsx(t.code,{children:`getCmsTimestampColumns`}),`, `,c.jsx(t.code,{children:`getCmsCreatedAtColumn`}),`, `,c.jsx(t.code,{children:`getCmsUpdatedAtColumn`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiện ích truy vấn`}),`: `,c.jsx(t.code,{children:`escapeCmsSearchPattern`}),`, `,c.jsx(t.code,{children:`toIds`}),`, `,c.jsx(t.code,{children:`toCodes`}),`, `,c.jsx(t.code,{children:`toColumnKey`}),`, `,c.jsx(t.code,{children:`toOrderBy`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};