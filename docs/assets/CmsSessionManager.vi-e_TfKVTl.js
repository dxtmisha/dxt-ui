import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsSessionManager - Trình quản lý tập hợp phiên`}),`
`,c.jsx(t.h1,{id:`lớp-cmssessionmanager`,children:`Lớp CmsSessionManager`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsSessionManager`}),` quản lý tập hợp các bản ghi `,c.jsx(t.strong,{children:`phiên xác thực CMS`}),` gắn với bảng Drizzle `,c.jsx(t.code,{children:`sessions`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Lớp kế thừa `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<typeof sessions, CmsSessionPublic, CmsSessionItem, CmsSessionPublic>`}),`, mặc định chọn các cột công khai không bao gồm `,c.jsx(t.code,{children:`tokenHash`}),`, hỗ trợ lọc theo `,c.jsx(t.code,{children:`userId`}),` và trạng thái hoạt động, đồng thời cung cấp thu hồi hàng loạt (`,c.jsx(t.code,{children:`revokeByUserId`}),`) và dọn dẹp phiên hết hạn (`,c.jsx(t.code,{children:`deleteExpired`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Loại trừ `,c.jsx(t.code,{children:`tokenHash`})]}),` — loại bỏ `,c.jsx(t.code,{children:`tokenHash`}),` khỏi danh sách cột truy vấn mặc định (`,c.jsx(t.code,{children:`SESSION_PUBLIC_COLUMNS`}),`) và tự động khôi phục khi gọi `,c.jsx(t.code,{children:`setSelect(undefined)`}),` hoặc `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc phiên đang hoạt động`}),` — `,c.jsx(t.code,{children:`setUserId()`}),` và `,c.jsx(t.code,{children:`setOnlyActive()`}),` kết hợp điều kiện `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`systemStatus = active`}),`, `,c.jsx(t.code,{children:`revokedAt IS NULL`}),` và `,c.jsx(t.code,{children:`expiresAt > now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thu hồi hàng loạt & dọn dẹp`}),` — `,c.jsx(t.code,{children:`revokeByUserId(userId, excludeSessionId?)`}),` đăng xuất mọi thiết bị trong khi tùy chọn giữ lại phiên hiện tại, còn `,c.jsx(t.code,{children:`deleteExpired()`}),` xóa vĩnh viễn các dòng hết hạn (`,c.jsx(t.code,{children:`expiresAt <= now`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm & tự động bọc thực thể`}),` — hỗ trợ tìm kiếm văn bản trên `,c.jsx(t.code,{children:`ipAddress`}),` và `,c.jsx(t.code,{children:`userAgent`}),`, đồng thời bọc từng dòng thành `,c.jsx(t.code,{children:`CmsSessionItem`}),` dùng chung `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmssessionmanager`,children:c.jsx(t.code,{children:`new CmsSessionManager`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình quản lý danh sách phiên cho bảng `,c.jsx(t.code,{children:`sessions`}),` với tập cột công khai mặc định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — trình quản lý kết nối cơ sở dữ liệu CMS tùy chọn (mặc định `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`CmsSessionManager`}),` — trình quản lý tập hợp phiên.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSessionManager } from '@dxtmisha/cms-api'

const manager = new CmsSessionManager()
const activeSessions = await manager
  .setUserId(10)
  .setOnlyActive(true)
  .getList()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`lọc--chọn-cột`,children:`Lọc & chọn cột`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isOnlyActive(): boolean`}),` — trả về trạng thái bật/tắt của bộ lọc chỉ lấy phiên hoạt động (`,c.jsx(t.code,{children:`systemStatus = active`}),`, `,c.jsx(t.code,{children:`revokedAt IS NULL`}),`, `,c.jsx(t.code,{children:`expiresAt > now`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserId(): number | undefined`}),` — trả về bộ lọc `,c.jsx(t.code,{children:`userId`}),` hiện tại hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWhereCondition(): SQL | undefined`}),` — kết hợp điều kiện kế thừa với `,c.jsx(t.code,{children:`userId`}),` và `,c.jsx(t.code,{children:`onlyActive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUserId(userId?: unknown): this`}),` — đặt bộ lọc `,c.jsx(t.code,{children:`userId`}),` số nguyên dương hoặc xóa bộ lọc nếu đầu vào không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOnlyActive(onlyActive?: boolean): this`}),` — bật hoặc tắt chế độ chỉ lọc phiên hoạt động (mặc định `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — thiết lập tập cột Drizzle tùy chỉnh hoặc khôi phục `,c.jsx(t.code,{children:`SESSION_PUBLIC_COLUMNS`}),` (không có `,c.jsx(t.code,{children:`tokenHash`}),`) khi truyền `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — đặt lại `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`onlyActive`}),` và trạng thái truy vấn kế thừa.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thao-tác-vòng-đời-hàng-loạt`,children:`Thao tác vòng đời hàng loạt`}),`
`,c.jsx(t.h4,{id:`revokebyuserid`,children:c.jsx(t.code,{children:`revokeByUserId`})}),`
`,c.jsxs(t.p,{children:[`Thu hồi tất cả phiên đang hoạt động chưa bị thu hồi của `,c.jsx(t.code,{children:`userId`}),` (`,c.jsx(t.code,{children:`revokedAt = now`}),`, `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`), tùy chọn giữ lại `,c.jsx(t.code,{children:`excludeSessionId`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userId: number`}),` — ID người dùng dạng số nguyên dương.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`excludeSessionId?: unknown`}),` — ID phiên số nguyên dương tùy chọn cần giữ hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — mốc thời gian thu hồi (quay về thời gian hiện tại nếu `,c.jsx(t.code,{children:`Date`}),` không hợp lệ).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — số lượng phiên đã bị thu hồi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const revokedCount = await manager.revokeByUserId(10, currentSessionId)
`})}),`
`,c.jsx(t.h4,{id:`deleteexpired`,children:c.jsx(t.code,{children:`deleteExpired`})}),`
`,c.jsxs(t.p,{children:[`Xóa vĩnh viễn các bản ghi phiên đã hết hạn (`,c.jsx(t.code,{children:`expiresAt <= now`}),`) khỏi PostgreSQL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — mốc thời gian tham chiếu (quay về thời gian hiện tại nếu `,c.jsx(t.code,{children:`Date`}),` không hợp lệ).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — số lượng phiên đã xóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const deletedCount = await manager.deleteExpired()
`})}),`
`,c.jsx(t.h2,{id:`api-kế-thừa`,children:`API kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phương thức truy vấn`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thiết lập truy vấn`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};