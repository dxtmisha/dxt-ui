import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsUserManager - Trình quản lý danh sách người dùng`}),`
`,c.jsx(n.h1,{id:`lớp-cmsusermanager`,children:`Lớp CmsUserManager`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsUserManager`}),` quản lý tập hợp bản ghi `,c.jsx(n.strong,{children:`Người dùng CMS`}),` gắn với schema Drizzle `,c.jsx(n.code,{children:`users`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<typeof users, CmsUserPublic, CmsUserItem, CmsUserPublic>`}),`, mặc định chỉ chọn các cột công khai không bao gồm `,c.jsx(n.code,{children:`passwordHash`}),`, bọc kết quả truy vấn thành các thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` dùng chung `,c.jsx(n.code,{children:`CmsDbInstance`}),` của trình quản lý và định tuyến lỗi qua nhóm `,c.jsx(n.code,{children:`'cms-user'`}),` (`,c.jsx(n.code,{children:`CMS_USER_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ cột công khai`}),` — loại trừ `,c.jsx(n.code,{children:`passwordHash`}),` khỏi danh sách cột truy vấn mặc định (`,c.jsx(n.code,{children:`USER_PUBLIC_COLUMNS`}),`) và tự động khôi phục tập cột an toàn này khi gọi `,c.jsx(n.code,{children:`setSelect(undefined)`}),` hoặc `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân trang và lọc danh sách`}),` — kế thừa các phương thức nối chuỗi `,c.jsx(n.code,{children:`setLimit()`}),`, `,c.jsx(n.code,{children:`setOffset()`}),`, `,c.jsx(n.code,{children:`setPage()`}),`, `,c.jsx(n.code,{children:`setOrderBy()`}),`, `,c.jsx(n.code,{children:`addOrderBy()`}),`, `,c.jsx(n.code,{children:`setSelect()`}),`, `,c.jsx(n.code,{children:`setSearch()`}),` (trên `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`username`}),`, `,c.jsx(n.code,{children:`firstName`}),`, `,c.jsx(n.code,{children:`lastName`}),`, `,c.jsx(n.code,{children:`middleName`}),`), `,c.jsx(n.code,{children:`setSystemStatus()`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`setWhereCondition()`}),`, `,c.jsx(n.code,{children:`addWhereCondition()`}),` và `,c.jsx(n.code,{children:`reset()`}),` cùng với `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),` và `,c.jsx(n.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động bọc bản ghi`}),` — chuyển đổi các dòng công khai truy vấn được thành thực thể `,c.jsx(n.code,{children:`CmsUserItem`}),` gắn với `,c.jsx(n.code,{children:`CmsDbInstance`}),` của trình quản lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa JSON bất đồng bộ & phản hồi API thống nhất`}),` — kế thừa `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),` và `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`, tự động nạp `,c.jsx(n.code,{children:`createdOriginData`}),` tùy chọn cùng danh sách `,c.jsx(n.code,{children:`roles`}),` và `,c.jsx(n.code,{children:`permissions`}),` được gán của từng `,c.jsx(n.code,{children:`CmsUserItem`}),` (`,c.jsx(n.code,{children:`CmsUserJson[]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêm CSDL an toàn cho SSR`}),` — mặc định dùng `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(n.code,{children:`ServerStorage`}),`) khi không truyền `,c.jsx(n.code,{children:`CmsDbInstance`}),` tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmsusermanager`,children:c.jsx(n.code,{children:`new CmsUserManager`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình quản lý danh sách người dùng gắn với bảng `,c.jsx(n.code,{children:`users`}),` cùng cấu hình chọn cột công khai mặc định.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Trình quản lý thực thể CSDL CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsUserManager`}),` — Thực thể quản lý danh sách.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSystemStatus, CmsUserManager } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`setselect`,children:c.jsx(n.code,{children:`setSelect`})}),`
`,c.jsxs(n.p,{children:[`Thiết lập bản đồ chọn cột Drizzle `,c.jsx(n.code,{children:`SelectedFields`}),` tùy chỉnh cho truy vấn danh sách, hoặc khôi phục tập cột công khai mặc định không có `,c.jsx(n.code,{children:`passwordHash`}),` khi truyền `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select?: SelectedFields`}),` — Bản đồ chọn cột Drizzle tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể trình quản lý người dùng hiện tại để nối chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserManager, users } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
  .setSelect({ id: users.id, email: users.email })

// Khôi phục lại tập cột công khai mặc định không có passwordHash
manager.setSelect(undefined)
`})}),`
`,c.jsx(n.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phương thức truy vấn`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phương thức tuần tự hóa`}),`: `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter cấu hình`}),`: `,c.jsx(n.code,{children:`getLimit()`}),`, `,c.jsx(n.code,{children:`getOffset()`}),`, `,c.jsx(n.code,{children:`getPage()`}),`, `,c.jsx(n.code,{children:`getOrderBy()`}),`, `,c.jsx(n.code,{children:`getSelect()`}),`, `,c.jsx(n.code,{children:`getSearch()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Setter cấu hình`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};