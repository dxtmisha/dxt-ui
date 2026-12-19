import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListAbstract - Trình quản lý danh sách thực thể (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsdblistabstract`,children:`Lớp CmsDbListAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsDbListAbstract`}),` là `,c.jsx(n.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` để thực thi truy vấn danh sách CSDL (`,c.jsx(n.code,{children:`getList`}),`, `,c.jsx(n.code,{children:`getByIds`}),`, `,c.jsx(n.code,{children:`getTotal`}),`, `,c.jsx(n.code,{children:`hasMore`}),`), bọc bản ghi thành các thực thể và tuần tự hóa JSON / phản hồi API (`,c.jsx(n.code,{children:`toJSON`}),`, `,c.jsx(n.code,{children:`toJSONList`}),`, `,c.jsx(n.code,{children:`toJSONByIds`}),`, `,c.jsx(n.code,{children:`toJSONString`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds`}),`). Lớp kế thừa cấu hình nối chuỗi cho chọn cột (`,c.jsx(n.code,{children:`select`}),`), phân trang (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`), sắp xếp (`,c.jsx(n.code,{children:`orderBy`}),`), bộ lọc SQL `,c.jsx(n.code,{children:`WHERE`}),` (`,c.jsx(n.code,{children:`whereConditions`}),`), tìm kiếm văn bản (`,c.jsx(n.code,{children:`search`}),`) và đặt lại (`,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái truy vấn nối chuỗi`}),` — quản lý `,c.jsx(n.code,{children:`limit`}),` (qua `,c.jsx(n.code,{children:`toLimit`}),`), `,c.jsx(n.code,{children:`offset`}),` (qua `,c.jsx(n.code,{children:`toOffset`}),`), `,c.jsx(n.code,{children:`page`}),` (`,c.jsx(n.code,{children:`getPage`}),`/`,c.jsx(n.code,{children:`setPage`}),`), `,c.jsx(n.code,{children:`orderBy`}),` (`,c.jsx(n.code,{children:`SQL[]`}),`), `,c.jsx(n.code,{children:`select`}),` (`,c.jsx(n.code,{children:`SelectedFields`}),`), `,c.jsx(n.code,{children:`whereConditions`}),` (`,c.jsx(n.code,{children:`SQL[]`}),`) và `,c.jsx(n.code,{children:`search`}),` (`,c.jsx(n.code,{children:`ILIKE`}),`) cùng phương thức `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bộ lọc `,c.jsx(n.code,{children:`WHERE`}),` có thể kết hợp`]}),` — gộp nhiều biểu thức SQL qua Drizzle `,c.jsx(n.code,{children:`and(...)`}),`, tự động bỏ qua phần tử `,c.jsx(n.code,{children:`undefined`}),` và cho phép lớp con bổ sung bộ lọc nghiệp vụ bằng cách ghi đè `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Các thao tác đọc thống nhất`}),` — cung cấp `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),` và `,c.jsx(n.code,{children:`getByIds()`}),` thông qua `,c.jsx(n.code,{children:`CmsDbQuery`}),` với `,c.jsx(n.code,{children:`this.getBaseTable()`}),` và `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tuần tự hóa JSON & phân trang`}),` — cung cấp `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),` và `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`, trong đó `,c.jsx(n.code,{children:`toJSONList()`}),` trả về trực tiếp `,c.jsx(n.code,{children:`{ items, meta }`}),` và bỏ qua truy vấn dữ liệu dư thừa khi rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bọc thực thể linh hoạt`}),` — yêu cầu lớp con triển khai `,c.jsx(n.code,{children:`wrapItem(record)`}),` và cung cấp hook bất đồng bộ `,c.jsx(n.code,{children:`wrapItems(rows)`}),` để tải hàng loạt các quan hệ liên kết.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-truy-vấn-và-đếm`,children:`Phương thức truy vấn và đếm`}),`
`,c.jsx(n.h4,{id:`hasmore`,children:c.jsx(n.code,{children:`hasMore`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem còn ít nhất một bản ghi phù hợp vượt quá cửa sổ phân trang hiện tại (`,c.jsx(n.code,{children:`offset + limit`}),`) hay không. Chỉ truy vấn cột `,c.jsx(n.code,{children:`id`}),` với `,c.jsx(n.code,{children:`limit: 1`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu còn bản ghi phù hợp tiếp theo, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const hasNextPage = await list.setLimit(20).setOffset(0).hasMore()
`})}),`
`,c.jsx(n.h4,{id:`getbyids`,children:c.jsx(n.code,{children:`getByIds`})}),`
`,c.jsxs(n.p,{children:[`Tìm nhiều thực thể được bọc trong lớp item theo danh sách ID. Lọc và loại trùng ID qua `,c.jsx(n.code,{children:`toIds()`}),`, trả về `,c.jsx(n.code,{children:`[]`}),` mà không truy vấn CSDL khi không có ID hợp lệ, và áp dụng cấu hình `,c.jsx(n.code,{children:`select`}),` hiện tại.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ids?: readonly number[]`}),` — Danh sách ID bản ghi tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = await list.getByIds([1, 2, 3])
`})}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Truy vấn danh sách bản ghi đã phân trang và lọc theo `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),` và `,c.jsx(n.code,{children:`getWhereCondition()`}),` hiện tại, sau đó bọc qua `,c.jsx(n.code,{children:`wrapItems()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = await list.setLimit(25).setOffset(0).getList()
`})}),`
`,c.jsx(n.h4,{id:`gettotal`,children:c.jsx(n.code,{children:`getTotal`})}),`
`,c.jsxs(n.p,{children:[`Đếm tổng số bản ghi phù hợp với `,c.jsx(n.code,{children:`getWhereCondition()`}),` hiện tại thông qua `,c.jsx(n.code,{children:`CmsDbQuery.count()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — Tổng số bản ghi phù hợp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const total = await list.getTotal()
`})}),`
`,c.jsx(n.h3,{id:`getter-và-setter-trạng-thái`,children:`Getter và Setter trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(): number`}),` — Trả về giới hạn phân trang hiện tại đã được chuẩn hóa (mặc định `,c.jsx(n.code,{children:`20`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOffset(): number`}),` — Trả về độ lệch phân trang hiện tại không âm (mặc định `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPage(): number`}),` — Trả về số trang hiện tại tính từ `,c.jsx(n.code,{children:`1`}),` dựa trên `,c.jsx(n.code,{children:`offset`}),` và `,c.jsx(n.code,{children:`limit`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Trả về bản sao mảng các biểu thức `,c.jsx(n.code,{children:`ORDER BY`}),` đang hoạt động, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi dùng thứ tự mặc định của bảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSearch(): string | undefined`}),` — Trả về từ khóa tìm kiếm đã cắt khoảng trắng hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelect(): SelectedFields | undefined`}),` — Trả về bản đồ cột được chọn hoặc `,c.jsx(n.code,{children:`undefined`}),` khi chọn tất cả cột.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWhereCondition(): SQL | undefined`}),` — Gộp các `,c.jsx(n.code,{children:`whereConditions`}),` và `,c.jsx(n.code,{children:`search`}),` hiện tại qua `,c.jsx(n.code,{children:`and(...)`}),`, hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` khi rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLimit(limit?: number): this`}),` — Giới hạn và cập nhật `,c.jsx(n.code,{children:`limit`}),` qua `,c.jsx(n.code,{children:`toLimit()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOffset(offset?: number): this`}),` — Chuẩn hóa và cập nhật `,c.jsx(n.code,{children:`offset`}),` qua `,c.jsx(n.code,{children:`toOffset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPage(page?: number, limit?: number): this`}),` — Thiết lập phân trang theo số trang từ `,c.jsx(n.code,{children:`1`}),` và `,c.jsx(n.code,{children:`limit`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nextPage(step?: number): this`}),` — Chuyển tới `,c.jsx(n.code,{children:`step`}),` trang tiếp theo (mặc định `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prevPage(step?: number): this`}),` — Quay lại `,c.jsx(n.code,{children:`step`}),` trang trước đó (mặc định `,c.jsx(n.code,{children:`1`}),`), giới hạn không nhỏ hơn `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Thay thế danh sách biểu thức `,c.jsx(n.code,{children:`ORDER BY`}),` (bỏ qua phần tử `,c.jsx(n.code,{children:`undefined`}),`) hoặc xóa sạch khi truyền `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSearch(search?: string): this`}),` — Thiết lập hoặc xóa từ khóa tìm kiếm `,c.jsx(n.code,{children:`ILIKE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — Thiết lập hoặc xóa bản đồ cột được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this`}),` — Thay thế danh sách điều kiện `,c.jsx(n.code,{children:`WHERE`}),` (bỏ qua phần tử `,c.jsx(n.code,{children:`undefined`}),`) hoặc xóa sạch khi truyền `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Nối thêm một biểu thức SQL `,c.jsx(n.code,{children:`ORDER BY`}),` hợp lệ vào danh sách sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWhereCondition(whereCondition?: SQL): this`}),` — Nối thêm một biểu thức SQL hợp lệ vào danh sách điều kiện `,c.jsx(n.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại toàn bộ cấu hình truy vấn (chọn cột, phân trang, sắp xếp, bộ lọc, tìm kiếm) về mặc định.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-tuần-tự-hóa-serialization`,children:`Phương thức tuần tự hóa (Serialization)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): Promise<CmsDbItemJson<TItem>[]>`}),` — Trả về danh sách bản sao bản ghi thuần cho các mục lấy qua `,c.jsx(n.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONList(): Promise<CmsApiListResponse<CmsDbItemJson<TItem>>>`}),` — Trả về đối tượng `,c.jsx(n.code,{children:`{ items, meta }`}),`, bỏ qua `,c.jsx(n.code,{children:`toJSON()`}),` khi `,c.jsx(n.code,{children:`total === 0`}),` hoặc `,c.jsx(n.code,{children:`offset >= total`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONByIds(ids?: readonly number[]): Promise<CmsDbItemJson<TItem>[]>`}),` — Trả về danh sách bản sao bản ghi thuần cho các mục lấy qua `,c.jsx(n.code,{children:`getByIds(ids)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONString(): Promise<string>`}),` — Trả về chuỗi JSON của danh sách bản ghi từ `,c.jsx(n.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONStringByIds(ids?: readonly number[]): Promise<string>`}),` — Trả về chuỗi JSON của danh sách bản ghi từ `,c.jsx(n.code,{children:`toJSONByIds(ids)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`các-hook-mở-rộng-bảo-vệ-protected`,children:`Các hook mở rộng bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`tolistjson`,children:c.jsx(n.code,{children:`toListJSON`})}),`
`,c.jsxs(n.p,{children:[`Chuyển đổi bất đồng bộ danh sách thực thể `,c.jsx(n.code,{children:`TItem`}),` đã bọc thành mảng bản sao bản ghi thuần `,c.jsx(n.code,{children:`CmsDbItemJson<TItem>[]`}),` qua `,c.jsx(n.code,{children:`Promise.all(list.map(item => item.toJSON()))`}),`, bỏ qua các mục có `,c.jsx(n.code,{children:`toJSON()`}),` trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: readonly TItem[]`}),` — Danh sách các thực thể đã được bọc.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<CmsDbItemJson<TItem>[]>`}),` — Danh sách bản sao bản ghi thực thể.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected async toJSONByCustomQuery(): Promise<CmsDbItemJson<TItem>[]> {
  return this.toListJSON(await this.getList())
}
`})}),`
`,c.jsx(n.h4,{id:`wrapitem`,children:c.jsx(n.code,{children:`wrapItem`})}),`
`,c.jsxs(n.p,{children:[`Phương thức nhà máy trừu tượng bọc một bản ghi thực thể thành thực thể `,c.jsx(n.code,{children:`TItem`}),` cụ thể.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`record: TData`}),` — Bản ghi thực thể từ CSDL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TItem`}),` — Thực thể item đã được bọc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected wrapItem(record: CmsCreatedOrigin): CmsCreatedOriginItem {
  return new CmsCreatedOriginItem(record, this.databaseInstance)
}
`})}),`
`,c.jsx(n.h4,{id:`wrapitems`,children:c.jsx(n.code,{children:`wrapItems`})}),`
`,c.jsx(n.p,{children:`Chuyển đổi các dòng truy vấn được từ CSDL thành danh sách thực thể đã bọc. Lớp con có bảng quan hệ có thể ghi đè phương thức bất đồng bộ này để tải hàng loạt dữ liệu liên quan.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rows: readonly TListRow[]`}),` — Các dòng đã chọn từ bảng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override async wrapItems(rows: readonly TListRow[]): Promise<TItem[]> {
  return rows.map(row => this.wrapItem(row as unknown as TData))
}
`})}),`
`,c.jsx(n.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(n.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Chọn cột (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Phân trang (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Sắp xếp SQL `,c.jsx(n.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Bộ lọc SQL `,c.jsx(n.code,{children:`WHERE`}),` có thể kết hợp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Tìm kiếm văn bản SQL `,c.jsx(n.code,{children:`ILIKE`}),` (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds()`}),`, bọc thực thể và tuần tự hóa JSON / API (`,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbListAbstract`}),` với bộ lọc `,c.jsx(n.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — Kế thừa `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),` với bộ lọc `,c.jsx(n.code,{children:`createdOrigin`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};