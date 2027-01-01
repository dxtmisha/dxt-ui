import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsDbListAbstract - Trình quản lý danh sách thực thể (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsdblistabstract`,children:`Lớp CmsDbListAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsDbListAbstract`}),` là `,c.jsx(t.strong,{children:`Lớp trừu tượng cơ sở`}),` kế thừa `,c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` để thực thi truy vấn danh sách CSDL (`,c.jsx(t.code,{children:`getList`}),`, `,c.jsx(t.code,{children:`getByIds`}),`, `,c.jsx(t.code,{children:`getTotal`}),`, `,c.jsx(t.code,{children:`hasMore`}),`), bọc bản ghi thành các thực thể và tuần tự hóa JSON / phản hồi API (`,c.jsx(t.code,{children:`toJSON`}),`, `,c.jsx(t.code,{children:`toJSONList`}),`, `,c.jsx(t.code,{children:`toJSONByIds`}),`, `,c.jsx(t.code,{children:`toJSONString`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds`}),`). Lớp kế thừa cấu hình nối chuỗi cho chọn cột (`,c.jsx(t.code,{children:`select`}),`), phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`), sắp xếp (`,c.jsx(t.code,{children:`orderBy`}),`), bộ lọc SQL `,c.jsx(t.code,{children:`WHERE`}),` (`,c.jsx(t.code,{children:`whereConditions`}),`), tìm kiếm văn bản (`,c.jsx(t.code,{children:`search`}),`) và đặt lại (`,c.jsx(t.code,{children:`reset`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái truy vấn nối chuỗi`}),` — quản lý `,c.jsx(t.code,{children:`limit`}),` (qua `,c.jsx(t.code,{children:`toLimit`}),`), `,c.jsx(t.code,{children:`offset`}),` (qua `,c.jsx(t.code,{children:`toOffset`}),`), `,c.jsx(t.code,{children:`page`}),` (`,c.jsx(t.code,{children:`getPage`}),`/`,c.jsx(t.code,{children:`setPage`}),`), `,c.jsx(t.code,{children:`orderBy`}),` (`,c.jsx(t.code,{children:`SQL[]`}),`), `,c.jsx(t.code,{children:`select`}),` (`,c.jsx(t.code,{children:`SelectedFields`}),`), `,c.jsx(t.code,{children:`whereConditions`}),` (`,c.jsx(t.code,{children:`SQL[]`}),`) và `,c.jsx(t.code,{children:`search`}),` (`,c.jsx(t.code,{children:`ILIKE`}),`) cùng phương thức `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bộ lọc `,c.jsx(t.code,{children:`WHERE`}),` có thể kết hợp`]}),` — gộp nhiều biểu thức SQL qua Drizzle `,c.jsx(t.code,{children:`and(...)`}),`, tự động bỏ qua phần tử `,c.jsx(t.code,{children:`undefined`}),` và cho phép lớp con bổ sung bộ lọc nghiệp vụ bằng cách ghi đè `,c.jsx(t.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các thao tác đọc thống nhất`}),` — cung cấp `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),` và `,c.jsx(t.code,{children:`getByIds()`}),` thông qua `,c.jsx(t.code,{children:`CmsDbQuery`}),` với `,c.jsx(t.code,{children:`this.getBaseTable()`}),` và `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tuần tự hóa JSON & phân trang`}),` — cung cấp `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),` và `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`, trong đó `,c.jsx(t.code,{children:`toJSONList()`}),` trả về trực tiếp `,c.jsx(t.code,{children:`{ items, meta }`}),` và bỏ qua truy vấn dữ liệu dư thừa khi rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bọc thực thể linh hoạt`}),` — yêu cầu lớp con triển khai `,c.jsx(t.code,{children:`wrapItem(record)`}),` và cung cấp hook bất đồng bộ `,c.jsx(t.code,{children:`wrapItems(rows)`}),` để tải hàng loạt các quan hệ liên kết.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-truy-vấn-và-đếm`,children:`Phương thức truy vấn và đếm`}),`
`,c.jsx(t.h4,{id:`hasmore`,children:c.jsx(t.code,{children:`hasMore`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem còn ít nhất một bản ghi phù hợp vượt quá cửa sổ phân trang hiện tại (`,c.jsx(t.code,{children:`offset + limit`}),`) hay không. Chỉ truy vấn cột `,c.jsx(t.code,{children:`id`}),` với `,c.jsx(t.code,{children:`limit: 1`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu còn bản ghi phù hợp tiếp theo, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const hasNextPage = await list.setLimit(20).setOffset(0).hasMore()
`})}),`
`,c.jsx(t.h4,{id:`getbyids`,children:c.jsx(t.code,{children:`getByIds`})}),`
`,c.jsxs(t.p,{children:[`Tìm nhiều thực thể được bọc trong lớp item theo danh sách ID. Lọc và loại trùng ID qua `,c.jsx(t.code,{children:`toIds()`}),`, trả về `,c.jsx(t.code,{children:`[]`}),` mà không truy vấn CSDL khi không có ID hợp lệ, và áp dụng cấu hình `,c.jsx(t.code,{children:`select`}),` hiện tại.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ids?: readonly number[]`}),` — Danh sách ID bản ghi tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = await list.getByIds([1, 2, 3])
`})}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Truy vấn danh sách bản ghi đã phân trang và lọc theo `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),` và `,c.jsx(t.code,{children:`getWhereCondition()`}),` hiện tại, sau đó bọc qua `,c.jsx(t.code,{children:`wrapItems()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = await list.setLimit(25).setOffset(0).getList()
`})}),`
`,c.jsx(t.h4,{id:`gettotal`,children:c.jsx(t.code,{children:`getTotal`})}),`
`,c.jsxs(t.p,{children:[`Đếm tổng số bản ghi phù hợp với `,c.jsx(t.code,{children:`getWhereCondition()`}),` hiện tại thông qua `,c.jsx(t.code,{children:`CmsDbQuery.count()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — Tổng số bản ghi phù hợp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const total = await list.getTotal()
`})}),`
`,c.jsx(t.h3,{id:`getter-và-setter-trạng-thái`,children:`Getter và Setter trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(): number`}),` — Trả về giới hạn phân trang hiện tại đã được chuẩn hóa (mặc định `,c.jsx(t.code,{children:`20`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOffset(): number`}),` — Trả về độ lệch phân trang hiện tại không âm (mặc định `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPage(): number`}),` — Trả về số trang hiện tại tính từ `,c.jsx(t.code,{children:`1`}),` dựa trên `,c.jsx(t.code,{children:`offset`}),` và `,c.jsx(t.code,{children:`limit`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Trả về bản sao mảng các biểu thức `,c.jsx(t.code,{children:`ORDER BY`}),` đang hoạt động, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi dùng thứ tự mặc định của bảng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSearch(): string | undefined`}),` — Trả về từ khóa tìm kiếm đã cắt khoảng trắng hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelect(): SelectedFields | undefined`}),` — Trả về bản đồ cột được chọn hoặc `,c.jsx(t.code,{children:`undefined`}),` khi chọn tất cả cột.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWhereCondition(): SQL | undefined`}),` — Gộp các `,c.jsx(t.code,{children:`whereConditions`}),` và `,c.jsx(t.code,{children:`search`}),` hiện tại qua `,c.jsx(t.code,{children:`and(...)`}),`, hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` khi rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLimit(limit?: number): this`}),` — Giới hạn và cập nhật `,c.jsx(t.code,{children:`limit`}),` qua `,c.jsx(t.code,{children:`toLimit()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOffset(offset?: number): this`}),` — Chuẩn hóa và cập nhật `,c.jsx(t.code,{children:`offset`}),` qua `,c.jsx(t.code,{children:`toOffset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPage(page?: number, limit?: number): this`}),` — Thiết lập phân trang theo số trang từ `,c.jsx(t.code,{children:`1`}),` và `,c.jsx(t.code,{children:`limit`}),` tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nextPage(step?: number): this`}),` — Chuyển tới `,c.jsx(t.code,{children:`step`}),` trang tiếp theo (mặc định `,c.jsx(t.code,{children:`1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prevPage(step?: number): this`}),` — Quay lại `,c.jsx(t.code,{children:`step`}),` trang trước đó (mặc định `,c.jsx(t.code,{children:`1`}),`), giới hạn không nhỏ hơn `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Thay thế danh sách biểu thức `,c.jsx(t.code,{children:`ORDER BY`}),` (bỏ qua phần tử `,c.jsx(t.code,{children:`undefined`}),`) hoặc xóa sạch khi truyền `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSearch(search?: string): this`}),` — Thiết lập hoặc xóa từ khóa tìm kiếm `,c.jsx(t.code,{children:`ILIKE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — Thiết lập hoặc xóa bản đồ cột được chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this`}),` — Thay thế danh sách điều kiện `,c.jsx(t.code,{children:`WHERE`}),` (bỏ qua phần tử `,c.jsx(t.code,{children:`undefined`}),`) hoặc xóa sạch khi truyền `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Nối thêm một biểu thức SQL `,c.jsx(t.code,{children:`ORDER BY`}),` hợp lệ vào danh sách sắp xếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWhereCondition(whereCondition?: SQL): this`}),` — Nối thêm một biểu thức SQL hợp lệ vào danh sách điều kiện `,c.jsx(t.code,{children:`WHERE`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại toàn bộ cấu hình truy vấn (chọn cột, phân trang, sắp xếp, bộ lọc, tìm kiếm) về mặc định.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-tuần-tự-hóa-serialization`,children:`Phương thức tuần tự hóa (Serialization)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): Promise<CmsDbItemJson<TItem>[]>`}),` — Trả về danh sách bản sao bản ghi thuần cho các mục lấy qua `,c.jsx(t.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONList(): Promise<CmsApiListResponse<CmsDbItemJson<TItem>>>`}),` — Trả về đối tượng `,c.jsx(t.code,{children:`{ items, meta }`}),`, bỏ qua `,c.jsx(t.code,{children:`toJSON()`}),` khi `,c.jsx(t.code,{children:`total === 0`}),` hoặc `,c.jsx(t.code,{children:`offset >= total`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONByIds(ids?: readonly number[]): Promise<CmsDbItemJson<TItem>[]>`}),` — Trả về danh sách bản sao bản ghi thuần cho các mục lấy qua `,c.jsx(t.code,{children:`getByIds(ids)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONString(): Promise<string>`}),` — Trả về chuỗi JSON của danh sách bản ghi từ `,c.jsx(t.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSONStringByIds(ids?: readonly number[]): Promise<string>`}),` — Trả về chuỗi JSON của danh sách bản ghi từ `,c.jsx(t.code,{children:`toJSONByIds(ids)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`các-hook-mở-rộng-bảo-vệ-protected`,children:`Các hook mở rộng bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`tolistjson`,children:c.jsx(t.code,{children:`toListJSON`})}),`
`,c.jsxs(t.p,{children:[`Chuyển đổi bất đồng bộ danh sách thực thể `,c.jsx(t.code,{children:`TItem`}),` đã bọc thành mảng bản sao bản ghi thuần `,c.jsx(t.code,{children:`CmsDbItemJson<TItem>[]`}),` qua `,c.jsx(t.code,{children:`Promise.all(list.map(item => item.toJSON()))`}),`, bỏ qua các mục có `,c.jsx(t.code,{children:`toJSON()`}),` trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: readonly TItem[]`}),` — Danh sách các thực thể đã được bọc.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<CmsDbItemJson<TItem>[]>`}),` — Danh sách bản sao bản ghi thực thể.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected async toJSONByCustomQuery(): Promise<CmsDbItemJson<TItem>[]> {
  return this.toListJSON(await this.getList())
}
`})}),`
`,c.jsx(t.h4,{id:`wrapitem`,children:c.jsx(t.code,{children:`wrapItem`})}),`
`,c.jsxs(t.p,{children:[`Phương thức nhà máy trừu tượng bọc một bản ghi thực thể thành thực thể `,c.jsx(t.code,{children:`TItem`}),` cụ thể.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`record: TData`}),` — Bản ghi thực thể từ CSDL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TItem`}),` — Thực thể item đã được bọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected wrapItem(record: CmsCreatedOrigin): CmsCreatedOriginItem {
  return new CmsCreatedOriginItem(record, this.databaseInstance)
}
`})}),`
`,c.jsx(t.h4,{id:`wrapitems`,children:c.jsx(t.code,{children:`wrapItems`})}),`
`,c.jsx(t.p,{children:`Chuyển đổi các dòng truy vấn được từ CSDL thành danh sách thực thể đã bọc. Lớp con có bảng quan hệ có thể ghi đè phương thức bất đồng bộ này để tải hàng loạt dữ liệu liên quan.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rows: readonly TListRow[]`}),` — Các dòng đã chọn từ bảng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TItem[]>`}),` — Danh sách các thực thể đã được bọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override async wrapItems(rows: readonly TListRow[]): Promise<TItem[]> {
  return rows.map(row => this.wrapItem(row as unknown as TData))
}
`})}),`
`,c.jsx(t.h2,{id:`hệ-thống-phân-cấp-kế-thừa`,children:`Hệ thống phân cấp kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Gắn bảng (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), tiêm `,c.jsx(t.code,{children:`CmsDbInstance`}),` và xử lý lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Chọn cột (`,c.jsx(t.code,{children:`select`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Phân trang (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`, `,c.jsx(t.code,{children:`page`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Sắp xếp SQL `,c.jsx(t.code,{children:`ORDER BY`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Bộ lọc SQL `,c.jsx(t.code,{children:`WHERE`}),` có thể kết hợp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Tìm kiếm văn bản SQL `,c.jsx(t.code,{children:`ILIKE`}),` (`,c.jsx(t.code,{children:`search`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds()`}),`, bọc thực thể và tuần tự hóa JSON / API (`,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbListAbstract`}),` với bộ lọc `,c.jsx(t.code,{children:`systemStatus`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — Kế thừa `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),` với bộ lọc `,c.jsx(t.code,{children:`createdOrigin`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};