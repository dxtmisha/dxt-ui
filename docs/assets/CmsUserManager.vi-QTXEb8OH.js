import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsUserManager - Trình quản lý danh sách người dùng`}),`
`,c.jsx(t.h1,{id:`lớp-cmsusermanager`,children:`Lớp CmsUserManager`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsUserManager`}),` quản lý tập hợp bản ghi `,c.jsx(t.strong,{children:`Người dùng CMS`}),` gắn với schema Drizzle `,c.jsx(t.code,{children:`users`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<typeof users, CmsUserPublic, CmsUserItem, CmsUserPublic>`}),`, mặc định chỉ chọn các cột công khai không bao gồm `,c.jsx(t.code,{children:`passwordHash`}),`, bọc kết quả truy vấn thành các thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` dùng chung `,c.jsx(t.code,{children:`CmsDbInstance`}),` của trình quản lý và định tuyến lỗi qua nhóm `,c.jsx(t.code,{children:`'cms-user'`}),` (`,c.jsx(t.code,{children:`CMS_USER_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ cột công khai`}),` — loại trừ `,c.jsx(t.code,{children:`passwordHash`}),` khỏi danh sách cột truy vấn mặc định (`,c.jsx(t.code,{children:`USER_PUBLIC_COLUMNS`}),`) và tự động khôi phục tập cột an toàn này khi gọi `,c.jsx(t.code,{children:`setSelect(undefined)`}),` hoặc `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân trang và lọc danh sách`}),` — kế thừa các phương thức nối chuỗi `,c.jsx(t.code,{children:`setLimit()`}),`, `,c.jsx(t.code,{children:`setOffset()`}),`, `,c.jsx(t.code,{children:`setPage()`}),`, `,c.jsx(t.code,{children:`setOrderBy()`}),`, `,c.jsx(t.code,{children:`addOrderBy()`}),`, `,c.jsx(t.code,{children:`setSelect()`}),`, `,c.jsx(t.code,{children:`setSearch()`}),` (trên `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`username`}),`, `,c.jsx(t.code,{children:`firstName`}),`, `,c.jsx(t.code,{children:`lastName`}),`, `,c.jsx(t.code,{children:`middleName`}),`), `,c.jsx(t.code,{children:`setSystemStatus()`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`setWhereCondition()`}),`, `,c.jsx(t.code,{children:`addWhereCondition()`}),` và `,c.jsx(t.code,{children:`reset()`}),` cùng với `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),` và `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động bọc bản ghi`}),` — chuyển đổi các dòng công khai truy vấn được thành thực thể `,c.jsx(t.code,{children:`CmsUserItem`}),` gắn với `,c.jsx(t.code,{children:`CmsDbInstance`}),` của trình quản lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa JSON bất đồng bộ & phản hồi API thống nhất`}),` — kế thừa `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),` và `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`, tự động nạp `,c.jsx(t.code,{children:`createdOriginData`}),` tùy chọn cùng danh sách `,c.jsx(t.code,{children:`roles`}),` và `,c.jsx(t.code,{children:`permissions`}),` được gán của từng `,c.jsx(t.code,{children:`CmsUserItem`}),` (`,c.jsx(t.code,{children:`CmsUserJson[]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêm CSDL an toàn cho SSR`}),` — mặc định dùng `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(t.code,{children:`ServerStorage`}),`) khi không truyền `,c.jsx(t.code,{children:`CmsDbInstance`}),` tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmsusermanager`,children:c.jsx(t.code,{children:`new CmsUserManager`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình quản lý danh sách người dùng gắn với bảng `,c.jsx(t.code,{children:`users`}),` cùng cấu hình chọn cột công khai mặc định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsUserManager`}),` — Thực thể quản lý danh sách.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSystemStatus, CmsUserManager } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
const activeUsers = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
const json = await manager.toJSONByIds([10, 11])
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`setselect`,children:c.jsx(t.code,{children:`setSelect`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập bản đồ chọn cột Drizzle `,c.jsx(t.code,{children:`SelectedFields`}),` tùy chỉnh cho truy vấn danh sách, hoặc khôi phục tập cột công khai mặc định không có `,c.jsx(t.code,{children:`passwordHash`}),` khi truyền `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — Bản đồ chọn cột Drizzle tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể trình quản lý người dùng hiện tại để nối chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserManager, users } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
  .setSelect({ id: users.id, email: users.email })

// Khôi phục lại tập cột công khai mặc định không có passwordHash
manager.setSelect(undefined)
`})}),`
`,c.jsx(t.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phương thức truy vấn`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phương thức tuần tự hóa`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter cấu hình`}),`: `,c.jsx(t.code,{children:`getLimit()`}),`, `,c.jsx(t.code,{children:`getOffset()`}),`, `,c.jsx(t.code,{children:`getPage()`}),`, `,c.jsx(t.code,{children:`getOrderBy()`}),`, `,c.jsx(t.code,{children:`getSelect()`}),`, `,c.jsx(t.code,{children:`getSearch()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Setter cấu hình`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};