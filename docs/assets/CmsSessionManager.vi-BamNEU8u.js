import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsSessionManager - Trình quản lý tập hợp phiên`}),`
`,c.jsx(n.h1,{id:`lớp-cmssessionmanager`,children:`Lớp CmsSessionManager`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsSessionManager`}),` quản lý tập hợp các bản ghi `,c.jsx(n.strong,{children:`phiên xác thực CMS`}),` gắn với bảng Drizzle `,c.jsx(n.code,{children:`sessions`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<typeof sessions, CmsSessionPublic, CmsSessionItem, CmsSessionPublic>`}),`, mặc định chọn các cột công khai không bao gồm `,c.jsx(n.code,{children:`tokenHash`}),`, hỗ trợ lọc theo `,c.jsx(n.code,{children:`userId`}),` và trạng thái hoạt động, đồng thời cung cấp thu hồi hàng loạt (`,c.jsx(n.code,{children:`revokeByUserId`}),`) và dọn dẹp phiên hết hạn (`,c.jsx(n.code,{children:`deleteExpired`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Loại trừ `,c.jsx(n.code,{children:`tokenHash`})]}),` — loại bỏ `,c.jsx(n.code,{children:`tokenHash`}),` khỏi danh sách cột truy vấn mặc định (`,c.jsx(n.code,{children:`SESSION_PUBLIC_COLUMNS`}),`) và tự động khôi phục khi gọi `,c.jsx(n.code,{children:`setSelect(undefined)`}),` hoặc `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc phiên đang hoạt động`}),` — `,c.jsx(n.code,{children:`setUserId()`}),` và `,c.jsx(n.code,{children:`setOnlyActive()`}),` kết hợp điều kiện `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`systemStatus = active`}),`, `,c.jsx(n.code,{children:`revokedAt IS NULL`}),` và `,c.jsx(n.code,{children:`expiresAt > now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thu hồi hàng loạt & dọn dẹp`}),` — `,c.jsx(n.code,{children:`revokeByUserId(userId, excludeSessionId?)`}),` đăng xuất mọi thiết bị trong khi tùy chọn giữ lại phiên hiện tại, còn `,c.jsx(n.code,{children:`deleteExpired()`}),` xóa vĩnh viễn các dòng hết hạn (`,c.jsx(n.code,{children:`expiresAt <= now`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm & tự động bọc thực thể`}),` — hỗ trợ tìm kiếm văn bản trên `,c.jsx(n.code,{children:`ipAddress`}),` và `,c.jsx(n.code,{children:`userAgent`}),`, đồng thời bọc từng dòng thành `,c.jsx(n.code,{children:`CmsSessionItem`}),` dùng chung `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmssessionmanager`,children:c.jsx(n.code,{children:`new CmsSessionManager`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình quản lý danh sách phiên cho bảng `,c.jsx(n.code,{children:`sessions`}),` với tập cột công khai mặc định.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn (mặc định `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`CmsSessionManager`}),` — trình quản lý tập hợp phiên.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSessionManager } from '@dxtmisha/cms-api'

const manager = new CmsSessionManager()
const activeSessions = await manager
  .setUserId(10)
  .setOnlyActive(true)
  .getList()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`lọc--chọn-cột`,children:`Lọc & chọn cột`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isOnlyActive(): boolean`}),` — trả về trạng thái bật/tắt của bộ lọc chỉ lấy phiên hoạt động (`,c.jsx(n.code,{children:`systemStatus = active`}),`, `,c.jsx(n.code,{children:`revokedAt IS NULL`}),`, `,c.jsx(n.code,{children:`expiresAt > now`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserId(): number | undefined`}),` — trả về bộ lọc `,c.jsx(n.code,{children:`userId`}),` hiện tại hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWhereCondition(): SQL | undefined`}),` — kết hợp điều kiện kế thừa với `,c.jsx(n.code,{children:`userId`}),` và `,c.jsx(n.code,{children:`onlyActive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUserId(userId?: unknown): this`}),` — đặt bộ lọc `,c.jsx(n.code,{children:`userId`}),` số nguyên dương hoặc xóa bộ lọc nếu đầu vào không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOnlyActive(onlyActive?: boolean): this`}),` — bật hoặc tắt chế độ chỉ lọc phiên hoạt động (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — thiết lập tập cột Drizzle tùy chỉnh hoặc khôi phục `,c.jsx(n.code,{children:`SESSION_PUBLIC_COLUMNS`}),` (không có `,c.jsx(n.code,{children:`tokenHash`}),`) khi truyền `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — đặt lại `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`onlyActive`}),` và trạng thái truy vấn kế thừa.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thao-tác-vòng-đời-hàng-loạt`,children:`Thao tác vòng đời hàng loạt`}),`
`,c.jsx(n.h4,{id:`revokebyuserid`,children:c.jsx(n.code,{children:`revokeByUserId`})}),`
`,c.jsxs(n.p,{children:[`Thu hồi tất cả phiên đang hoạt động chưa bị thu hồi của `,c.jsx(n.code,{children:`userId`}),` (`,c.jsx(n.code,{children:`revokedAt = now`}),`, `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`), tùy chọn giữ lại `,c.jsx(n.code,{children:`excludeSessionId`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userId: number`}),` — ID người dùng dạng số nguyên dương.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`excludeSessionId?: unknown`}),` — ID phiên số nguyên dương tùy chọn cần giữ hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — mốc thời gian thu hồi (quay về thời gian hiện tại nếu `,c.jsx(n.code,{children:`Date`}),` không hợp lệ).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — số lượng phiên đã bị thu hồi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const revokedCount = await manager.revokeByUserId(10, currentSessionId)
`})}),`
`,c.jsx(n.h4,{id:`deleteexpired`,children:c.jsx(n.code,{children:`deleteExpired`})}),`
`,c.jsxs(n.p,{children:[`Xóa vĩnh viễn các bản ghi phiên đã hết hạn (`,c.jsx(n.code,{children:`expiresAt <= now`}),`) khỏi PostgreSQL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — mốc thời gian tham chiếu (quay về thời gian hiện tại nếu `,c.jsx(n.code,{children:`Date`}),` không hợp lệ).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — số lượng phiên đã xóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const deletedCount = await manager.deleteExpired()
`})}),`
`,c.jsx(n.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phương thức truy vấn`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa`}),`: `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thiết lập truy vấn`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};