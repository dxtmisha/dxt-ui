import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiInstance - Quản lý yêu cầu (Request)`}),`
`,c.jsx(t.h1,{id:`lớp-apiinstance`,children:`Lớp ApiInstance`}),`
`,c.jsx(t.p,{children:`Một lớp bọc API Fetch để thao tác hiệu quả với các yêu cầu mạng. Nó cung cấp khả năng cấu hình nâng cao, xử lý trạng thái toàn cục, giả lập phản hồi (mocking), cấu hình các hook chuẩn bị, và tự động phân tích dữ liệu (parsing).`}),`
`,c.jsxs(t.p,{children:[`Nó kết hợp chặt chẽ với các lớp phụ thuộc: `,c.jsx(t.code,{children:`ApiStatus`}),`, `,c.jsx(t.code,{children:`ApiResponse`}),`, `,c.jsx(t.code,{children:`ApiPreparation`}),`, `,c.jsx(t.code,{children:`ApiDefault`}),`, và `,c.jsx(t.code,{children:`ApiHeaders`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các phương thức CRUD`}),` — các bí danh (alias) tiện lợi `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, `,c.jsx(t.code,{children:`delete`}),` để thao tác với các yêu cầu HTTP`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình toàn cục (Global Configuration)`}),` — thiết lập URL cơ sở (base URL), header và tham số mặc định cho tất cả yêu cầu`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các Hook vòng đời (Lifecycle Hooks)`}),` — khả năng xác định các hàm callback được thực thi trước (`,c.jsx(t.code,{children:`setPreparation`}),`) và sau (`,c.jsx(t.code,{children:`setEnd`}),`) mỗi yêu cầu`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi trạng thái`}),` — truy cập trạng thái và lỗi của yêu cầu cuối cùng thông qua `,c.jsx(t.code,{children:`ApiStatus`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydration`}),` — chuyển dữ liệu từ máy chủ sang máy khách (SSR) để hiển thị tức thì`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm (Caching)`}),` — lưu các phản hồi trong bộ nhớ trong hoặc ngoài thông qua `,c.jsx(t.code,{children:`ApiCache`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giả lập phản hồi`}),` — quản lý linh hoạt dữ liệu giả thông qua `,c.jsx(t.code,{children:`ApiResponse`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động phân tích dữ liệu`}),` — tự động chuyển đổi định dạng body thành JSON/FormData và trích xuất dữ liệu từ các phản hồi JSON`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định vị khu vực (Geolocation)`}),` — tự động thay thế các tham số `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),`, `,c.jsx(t.code,{children:`{language}`}),` trong đường dẫn yêu cầu`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo-constructor`,children:`Hàm khởi tạo (Constructor)`}),`
`,c.jsxs(t.p,{children:[`Thực thể `,c.jsx(t.code,{children:`ApiInstance`}),` có thể được cấu hình trong quá trình khởi tạo với các lớp phụ thuộc tùy chỉnh hoặc các thực thể cụ thể.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string`}),` — đường dẫn cơ sở cho tất cả các yêu cầu (mặc định: `,c.jsx(t.code,{children:`'/api/'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ApiInstanceOptions`}),` — đối tượng cấu hình để tiêm các phụ thuộc (dependency injection).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apiinstanceoptions`,children:c.jsx(t.code,{children:`ApiInstanceOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headersClass?: typeof ApiHeaders`}),` — lớp quản lý các tiêu đề (headers).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefaultClass?: typeof ApiDefault`}),` — lớp cho các tham số yêu cầu mặc định toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusClass?: typeof ApiStatus`}),` — lớp để theo dõi trạng thái yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseClass?: typeof ApiResponse`}),` — lớp để giả lập phản hồi và bộ nhớ đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparationClass?: typeof ApiPreparation`}),` — lớp quản lý các hook vòng đời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadingClass?: LoadingInstance`}),` — thực thể của trình quản lý chỉ báo tải (mặc định: `,c.jsx(t.code,{children:`Loading.getItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenterClass?: ErrorCenterInstance`}),` — thực thể của trung tâm lỗi để kích hoạt các sự kiện (mặc định: `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydrationClass?: typeof ApiHydration`}),` — lớp quản lý hydration SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — hàm wrapper để thực thi các yêu cầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.h4,{id:`request`,children:c.jsx(t.code,{children:`request`})}),`
`,c.jsxs(t.p,{children:[`Thuật toán kích hoạt thực hiện tác vụ chính trên fetch thuần mạng vật lý. Nếu cung cấp trong ngữ cảnh string cô đơn mà không phải Object, nó kích hoạt hệ phân tán luồng định sẵn cài cắm theo kiểu `,c.jsx(t.code,{children:`GET`}),`.
Khi hệ thống bối rối hoặc gọi trượt giao thức mạng (như lỗi nội bộ 500 status), chương trình chủ lực sẽ trực xuất luôn mã lỗi (`,c.jsx(t.code,{children:`throw e`}),`), qua đó giúp lập trình viên dùng `,c.jsx(t.code,{children:`try/catch`}),` thu hồi lệnh dễ dàng. Khi máy chủ trả lại tệp Object thuộc chuẩn JSON, gói nhận dạng trạng thái lệnh (`,c.jsx(t.code,{children:`statusObject`}),`) sẽ đắp kèm thành khối liền mạch trước khi đẩy về UI.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathRequest: string | ApiFetch`}),` — định dạng kết xuất dữ liệu hay đường dẫn kết cấu hệ thống.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<ApiData<T>>`}),` — giao diện format hoàn thiện của phản hồi mã hóa (decoded). Bao gồm các thông số biến (`,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`statusObject`}),`...) đi kèm nếu server nhả form dữ liệu có bọc.`]}),`
`,c.jsx(t.h3,{id:`các-phương-thức-rút-gọn`,children:`Các phương thức rút gọn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(request: ApiFetch): Promise<T>`}),` — Bật một khối yêu cầu API bằng giao thức `,c.jsx(t.code,{children:`GET`}),` theo cơ chế gỡ rối và ép đầu cung dữ liệu thông số search URL lên cấu trúc HTTP tự động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post(request: ApiFetch): Promise<T>`}),` — Giao chuyển chùm truy vấn truyền động REST/GraphQL bằng luồng định tuyến tuân thủ HTTP `,c.jsx(t.code,{children:`POST`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put(request: ApiFetch): Promise<T>`}),` — Trình bày khả năng hiệu chỉnh một khối dữ liệu thông qua cấu hình thao tác tiêu chuẩn ở hệ phương án `,c.jsx(t.code,{children:`PUT`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`patch(request: ApiFetch): Promise<T>`}),` — Kích hoạt việc cập nhật từng phần thông tin (partial update) của tài nguyên thông qua phương thức HTTP `,c.jsx(t.code,{children:`PATCH`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete(request: ApiFetch): Promise<T>`}),` — Phát tín hiệu dọn dẹp theo phân hóa truyền thống ở nhát kích HTTP `,c.jsx(t.code,{children:`DELETE`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocalhost(): boolean`}),` — Kiểm tra xem mã có đang thực thi trên một máy chủ phát triển localhost không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): ApiStatus`}),` — Trả về trình quản lý trạng thái `,c.jsx(t.code,{children:`ApiStatus`}),` để theo dõi mã trạng thái HTTP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): ApiResponse`}),` — Trả về trình quản lý bộ giả lập và phản hồi `,c.jsx(t.code,{children:`ApiResponse`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.p,{children:[`Hỗ trợ phương pháp nối chuỗi (chaining methods) trả về đối tượng `,c.jsx(t.code,{children:`ApiInstance`}),` mấu chốt:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>): this`}),` — Thiết lập vòng lặp hook `,c.jsx(t.em,{children:`sau`}),` khi tín hiệu mạng phản hồi trả về.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers: ApiHeadersValue): this`}),` — Áp dụng một thư mục Header chuẩn cho toàn hệ thống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrigin(origin: string): this`}),` — Thiết lập nguồn (giao thức và tên miền) cho URL base.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPreparation(callback: (apiFetch: ApiFetch) => Promise<void>): this`}),` — Thiết lập vòng lặp hook `,c.jsx(t.em,{children:`ngay trước`}),` thời khắc thao tác diễn ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRequestDefault(request: ApiDefaultValue): this`}),` — Đưa toàn bộ thông số tham số mặc định chuẩn vào mạng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeout(timeout: number): this`}),` — Thay đổi thời gian chờ yêu cầu tính bằng mili giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): this`}),` — Ghi đè định danh URL mặc định nhánh server API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWrapper(wrapper: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>): this`}),` — Thiết lập hàm wrapper cho các yêu cầu.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phụ-trợ`,children:`Phụ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Tạo ra đường dẫn API đầy đủ, tự thay thế thẻ định danh quốc gia `,c.jsx(t.code,{children:`{locale}`}),`, `,c.jsx(t.code,{children:`{country}`}),` v.v...`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrigin(): string`}),` — Trả về URL base đã kết hợp với đường dẫn API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(request?: ApiFetch['request'], method?: string): string | FormData | undefined`}),` — Hoán đổi tài liệu để form nạp JSON hoặc `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBodyForGet(request: ApiFetch['request'], path?: string, method?: string): string`}),` — Hoàn trả dữ liệu params cấu hình chuẩn cho thanh Search URL `,c.jsx(t.code,{children:`GET`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydration(): ApiHydration`}),` — Trả về trình quản lý hydration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydrationScript(): string`}),` — Trả về chuỗi biểu diễn dữ liệu hydration cho client.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`đối-tượng-apifetch`,children:`Đối tượng ApiFetch`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiFetch`}),` là đối tượng cấu hình chính được truyền vào các phương thức `,c.jsx(t.code,{children:`request`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, `,c.jsx(t.code,{children:`delete`}),`. Tất cả các trường đều là tùy chọn:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — đường dẫn đến endpoint tương đối với URL cơ sở (ví dụ: `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — URL đầy đủ của yêu cầu. Nếu có, sẽ bỏ qua `,c.jsx(t.code,{children:`api`}),` và `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — có thêm URL cơ sở vào trước `,c.jsx(t.code,{children:`path`}),` không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — phương thức HTTP (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'PATCH'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). Mặc định: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — nội dung yêu cầu (POST/PUT/PATCH) hoặc tham số query (GET). Được gửi dưới dạng JSON hoặc `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — tiêu đề bổ sung. `,c.jsx(t.code,{children:`null`}),` — tắt tất cả tiêu đề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — giá trị `,c.jsx(t.code,{children:`Content-Type`}),`. Mặc định: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — thêm tiêu đề xác thực.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — nếu `,c.jsx(t.code,{children:`true`}),`, tự động giải gói `,c.jsx(t.code,{children:`data`}),` từ cấu trúc `,c.jsx(t.code,{children:`{ data: ... }`}),`. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`global?: boolean`}),` — sử dụng bộ nhớ đệm phản hồi toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`devMode?: boolean`}),` — bật nhật ký phát triển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — ẩn thông báo lỗi trong `,c.jsx(t.code,{children:`console.error`}),` khi có sự cố. Mặc định: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — có chạy hook `,c.jsx(t.code,{children:`setPreparation`}),` toàn cục trước yêu cầu này không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — có chạy hook `,c.jsx(t.code,{children:`setEnd`}),` toàn cục sau khi nhận phản hồi không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — bộ xử lý phản hồi tùy chỉnh thay cho việc đọc JSON mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — các tùy chọn bổ sung truyền thẳng vào `,c.jsx(t.code,{children:`fetch()`}),` nội tại (CORS, chế độ cache, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — thời gian chờ yêu cầu tính bằng mili giây. Mặc định: `,c.jsx(t.code,{children:`16000`}),`ms.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — bộ điều khiển để hủy yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retry?: number`}),` — số lần thử lại sau khi nhận phản hồi HTTP có mã trạng thái từ `,c.jsx(t.code,{children:`400`}),` trở lên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retryDelay?: number`}),` — độ trễ cơ bản giữa các lần thử lại tính bằng mili giây. Mặc định: `,c.jsx(t.code,{children:`64`}),`ms. Jitter được sử dụng để ngăn chặn vấn đề thundering herd.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`endResetLimit?: number`}),` — giới hạn đệ quy thử lại thông qua `,c.jsx(t.code,{children:`setEnd`}),` với `,c.jsx(t.code,{children:`reset: true`}),`. Mặc định: `,c.jsx(t.code,{children:`8`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — hàm wrapper cục bộ để thực thi yêu cầu cụ thể này.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cấu-trúc-dữ-liệu-phản-hồi`,children:`Cấu trúc dữ liệu phản hồi`}),`
`,c.jsxs(t.p,{children:[`Các yêu cầu trả về một `,c.jsx(t.code,{children:`Promise<ApiData<T>>`}),`.`]}),`
`,c.jsx(t.h3,{id:`apidatat`,children:c.jsx(t.code,{children:`ApiData<T>`})}),`
`,c.jsx(t.p,{children:`Cấu trúc của dữ liệu trả về phụ thuộc vào loại phản hồi:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mảng (Array)`}),`: Nếu phản hồi là một mảng, `,c.jsx(t.code,{children:`ApiData<T>`}),` đóng vai trò như `,c.jsx(t.code,{children:`T[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đối tượng (Object)`}),`: Nếu phản hồi là một đối tượng, `,c.jsx(t.code,{children:`ApiData<T>`}),` bao gồm các trường từ `,c.jsx(t.code,{children:`T`}),` và lớp bọc tiêu chuẩn `,c.jsx(t.code,{children:`ApiDataItem<T>`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apidataitemt`,children:c.jsx(t.code,{children:`ApiDataItem<T>`})}),`
`,c.jsx(t.p,{children:`Phản hồi đối tượng bao gồm các trường sau:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: T`}),` — tải trọng chính nếu phản hồi đã được bọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`success?: boolean`}),` — cờ thành công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: ApiStatusType`}),` — loại trạng thái (`,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error'`}),`, `,c.jsx(t.code,{children:`'warning'`}),`, `,c.jsx(t.code,{children:`'info'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — thông báo phản hồi hoặc mô tả lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusObject?: ApiStatusItem`}),` — thông tin kỹ thuật về yêu cầu:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: number`}),` — mã trạng thái HTTP (ví dụ: 200, 404).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`statusText?: string`}),` — văn bản trạng thái HTTP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: string`}),` — thông báo lỗi nội bộ nếu yêu cầu thất bại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastResponse?: any`}),` — dữ liệu từ phản hồi cuối cùng trước khi phân tích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastStatus?: ApiStatusType`}),` — trạng thái của yêu cầu cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lastMessage?: string`}),` — thông báo từ yêu cầu cuối cùng.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hủy-yêu-cầu-gọi-dữ-liệu-trực-tiếp-abortcontroller`,children:`Hủy yêu cầu gọi dữ liệu trực tiếp (AbortController)`}),`
`,c.jsxs(t.p,{children:[`API này hỗ trợ nền tảng chặn luồng gọi API tức thì. Bạn chỉ cần áp dụng thẻ phiên mã `,c.jsx(t.code,{children:`AbortController`}),` vào dữ liệu trường `,c.jsx(t.code,{children:`controller`}),` trong chuỗi khai báo thuộc `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const controller = new AbortController()

// Tung khối lệnh phân luồng đi
api.get({ path: 'users', controller }).catch(e => {
  if (e.name === 'AbortError') {
    console.log('Yêu cầu bị chặn đứng bởi người dùng')
  }
})

// Thao tác ngừng (như khi unmount file chẳng hạn)
controller.abort()
`})}),`
`,c.jsx(t.h2,{id:`hook-vòng-đời-lifecycle-hooks`,children:`Hook vòng đời (Lifecycle Hooks)`}),`
`,c.jsx(t.p,{children:`Các hook cho phép bạn chèn logic toàn cục sẽ được tự động thực thi cho mọi yêu cầu mạng. Đây là một công cụ mạnh mẽ để giải quyết các tác vụ như:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Tự động thêm token xác thực động.`}),`
`,c.jsx(t.li,{children:`Ghi log tập trung hoạt động mạng.`}),`
`,c.jsx(t.li,{children:`Tự động làm mới token hết hạn (Refresh Token).`}),`
`,c.jsx(t.li,{children:`Thông báo lỗi toàn cục cho người dùng.`}),`
`]}),`
`,c.jsxs(t.h3,{id:`chuẩn-bị-yêu-cầu-setpreparation`,children:[`Chuẩn bị yêu cầu (`,c.jsx(t.code,{children:`setPreparation`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`setPreparation`}),` thiết lập một hàm callback được gọi ngay trước khi yêu cầu được gửi đến máy chủ (trước khi thực hiện lệnh `,c.jsx(t.code,{children:`fetch`}),` gốc).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Đặc điểm hoạt động:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thứ tự thực thi`}),`: Nếu nhiều yêu cầu được bắt đầu đồng thời, lớp đảm bảo rằng hook chuẩn bị sẽ được thực thi `,c.jsx(t.strong,{children:`tuần tự`}),`. Tất cả các yêu cầu tiếp theo sẽ đợi hook hiện tại kết thúc trong chế độ chờ (với khoảng thời gian thăm dò 16ms). Điều này ngăn chặn xung đột, ví dụ như khi nhiều yêu cầu đồng thời cố gắng làm mới token.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tham số`}),`: Nhận đối tượng `,c.jsx(t.code,{children:`apiFetch`}),`, chứa tất cả các cài đặt yêu cầu hiện tại. Bạn có thể sửa đổi đối tượng này (ví dụ: thêm tiêu đề hoặc sửa đổi thân yêu cầu).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trả về`}),`: `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`api.setPreparation(async (apiFetch) => {
  // Ví dụ: thêm tiêu đề động
  if (apiFetch.auth) {
    const token = await authStore.getToken()
    apiFetch.headers = {
      ...apiFetch.headers,
      'Authorization': \`Bearer \${token}\`
    }
  }
  
  console.log(\`[API] Đang chuẩn bị yêu cầu: \${apiFetch.method} \${apiFetch.path}\`)
})
`})}),`
`,c.jsxs(t.h3,{id:`kết-thúc-yêu-cầu-setend`,children:[`Kết thúc yêu cầu (`,c.jsx(t.code,{children:`setEnd`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`setEnd`}),` thiết lập một hàm callback được gọi sau khi nhận được phản hồi từ máy chủ, nhưng trước khi dữ liệu được chuyển đến mã gọi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`query: Response`}),` — đối tượng phản hồi Fetch API gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiFetch: ApiFetch`}),` — đối tượng tham số đã dùng để thực hiện yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<ApiPreparationEnd>`}),`. Đối tượng kết quả có thể chứa các trường sau:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset?: boolean`}),` — nếu được đặt thành `,c.jsx(t.code,{children:`true`}),`, thư viện sẽ hủy chuỗi hiện tại và `,c.jsx(t.strong,{children:`thực hiện lại yêu cầu`}),` (đệ quy) sau một khoảng trễ ngẫu nhiên (xem `,c.jsx(t.code,{children:`retryDelay`}),`). Toàn bộ quá trình chuẩn bị và thực thi sẽ được khởi động lại. Việc này được dùng để tự động xử lý quyền truy cập đã được làm mới. Quá trình đệ quy này được giới hạn bởi `,c.jsx(t.code,{children:`endResetLimit`}),` (mặc định: 8).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: any`}),` — cho phép bạn ghi đè dữ liệu mà phương thức API trả về. Nếu trường này được chỉ định, cơ chế đọc phản hồi tiêu chuẩn (JSON/văn bản) sẽ bị bỏ qua.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`api.setEnd(async (response, apiFetch) => {
  // Ví dụ: tự động cập nhật Refresh Token
  if (response.status === 401) {
    const isSuccess = await authStore.refresh()
    
    if (isSuccess) {
      // Thử lại yêu cầu với token mới
      return { reset: true }
    }
  }

  // Ví dụ: thông báo lỗi toàn cục
  if (response.status >= 500) {
    notification.error('Dịch vụ hiện không khả dụng')
  }

  return {}
})
`})}),`
`,c.jsx(t.h3,{id:`tắt-hook-cho-một-yêu-cầu-cụ-thể`,children:`Tắt Hook cho một yêu cầu cụ thể`}),`
`,c.jsxs(t.p,{children:[`Bạn có thể tắt chọn lọc các hook toàn cục trong đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation: false`}),` — bỏ qua việc thực thi hook `,c.jsx(t.code,{children:`setPreparation`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd: false`}),` — bỏ qua việc thực thi hook `,c.jsx(t.code,{children:`setEnd`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-bọc-yêu-cầu-request-wrapper`,children:`Hàm bọc yêu cầu (Request Wrapper)`}),`
`,c.jsxs(t.p,{children:[`Hàm bọc yêu cầu (`,c.jsx(t.code,{children:`wrapper`}),`) cho phép bạn chặn và bọc quá trình thực thi của một yêu cầu mạng vật lý bằng một hàm tùy chỉnh. Điều này đặc biệt hữu ích khi tích hợp với các công cụ Giám sát hiệu suất ứng dụng (APM) như Sentry hoặc OpenTelemetry để cấu hình và theo dõi thời gian thực thi yêu cầu (tracing).`]}),`
`,c.jsxs(t.p,{children:[`Hàm bọc có thể được cấu hình toàn cục cho toàn bộ instance (thông qua `,c.jsx(t.code,{children:`options.wrapper`}),` hoặc phương thức `,c.jsx(t.code,{children:`setWrapper`}),`) hoặc cục bộ cho một yêu cầu duy nhất bên trong đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-sử-dụng-với-sentry`,children:`Ví dụ sử dụng với Sentry:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import * as Sentry from '@sentry/vue'

// Cấu hình toàn cục cho tất cả các yêu cầu
api.setWrapper(async (callback, apiFetch) => {
  const name = \`\${apiFetch.method || 'GET'} \${apiFetch.path || ''}\`
  return Sentry.startSpan({ name, op: 'http.client' }, callback)
})

// Cấu hình cho một yêu cầu cụ thể (ghi đè hàm bọc toàn cục)
const data = await api.get({
  path: 'critical-action',
  wrapper: async (callback) => {
    return Sentry.startSpan({ name: 'CRITICAL_ACTION' }, callback)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`hydration`,children:`Hydration`}),`
`,c.jsx(t.p,{children:`Hydration là một cơ chế để chuyển dữ liệu thu được trong quá trình Server-Side Rendering (SSR) sang phía client. Điều này giúp tránh việc thực hiện lại các yêu cầu mạng tương tự ngay sau khi trang được tải trong trình duyệt, giúp tăng tốc độ hiển thị và giảm tải cho máy chủ.`}),`
`,c.jsx(t.h3,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Phía máy chủ (SSR):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Tất cả các yêu cầu đã thực hiện (thường là phương thức `,c.jsx(t.code,{children:`GET`}),` với `,c.jsx(t.code,{children:`global: true`}),`) sẽ tự động được lưu vào danh sách hydration.`]}),`
`,c.jsxs(t.li,{children:[`Sau khi hoàn tất tạo trang, cần gọi phương thức `,c.jsx(t.code,{children:`api.getHydrationScript()`}),` và chèn chuỗi kết quả vào mẫu HTML (thường là ở cuối thẻ `,c.jsx(t.code,{children:`<body>`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Phía client (Trình duyệt):`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Khi tạo một instance `,c.jsx(t.code,{children:`ApiInstance`}),`, nó sẽ tự động tìm kiếm script hydration trên trang.`]}),`
`,c.jsx(t.li,{children:`Dữ liệu tìm thấy sẽ được tải vào hệ thống và được thay thế cho lần gọi đầu tiên của các yêu cầu tương tự.`}),`
`,c.jsx(t.li,{children:`Nhờ đó, mã phía client nhận được dữ liệu ngay lập tức mà không cần chờ phản hồi từ mạng.`}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ví-dụ-sử-dụng-ssr`,children:`Ví dụ sử dụng (SSR)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Trên máy chủ
const api = new ApiInstance();
await api.get({ path: 'settings' });

// Trong mẫu trang (ví dụ: ở cuối thẻ body)
// Phương thức trả về chuỗi: <script id="__ui:api:hydration:id__" type="application/json">[...]<\/script>
const hydrationScript = api.getHydrationScript();
`})}),`
`,c.jsx(t.h2,{id:`bộ-nhớ-đệm`,children:`Bộ nhớ đệm`}),`
`,c.jsxs(t.p,{children:[`Thư viện cung cấp cơ chế bộ nhớ đệm (caching) tích hợp cho các phản hồi, cho phép bạn lưu kết quả yêu cầu trong bộ nhớ hoặc trong bộ nhớ ngoài (ví dụ: `,c.jsx(t.code,{children:`LocalStorage`}),`).`]}),`
`,c.jsx(t.h3,{id:`các-tính-năng-chính-1`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thời gian sống (TTL)`}),` — đối với mỗi yêu cầu, bạn có thể chỉ định thời gian hiệu lực của bộ nhớ đệm tính bằng giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ ngoài`}),` — khả năng tích hợp với bất kỳ bộ lưu trữ dữ liệu bất đồng bộ nào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động làm sạch`}),` — dữ liệu cũ sẽ bị xóa khỏi bộ nhớ khi vượt quá giới hạn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thiết-lập-bộ-nhớ-ngoài`,children:`Thiết lập bộ nhớ ngoài`}),`
`,c.jsxs(t.p,{children:[`Mặc định, bộ nhớ đệm chỉ hoạt động trong RAM và sẽ bị xóa khi tải lại trang. Để lưu dữ liệu lâu dài, bạn cần khởi tạo `,c.jsx(t.code,{children:`ApiCache`}),` với các listener của riêng mình (ví dụ: sử dụng `,c.jsx(t.code,{children:`LocalStorage`}),` hoặc `,c.jsx(t.code,{children:`IndexedDB`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiCache, DataStorage } from '@dxtmisha/functional-basic';

// Ví dụ về khởi tạo bằng LocalStorage qua trình bọc DataStorage
ApiCache.init(
  async (key) => new DataStorage(key).get(),
  async (key, value) => {
    new DataStorage(key).set(value);
    return true;
  },
  async (key) => {
    new DataStorage(key).remove();
    return true;
  }
);
`})}),`
`,c.jsx(t.h3,{id:`sử-dụng-trong-các-yêu-cầu`,children:`Sử dụng trong các yêu cầu`}),`
`,c.jsxs(t.p,{children:[`Để bật tính năng bộ nhớ đệm, chỉ cần truyền thời gian tính bằng giây vào trường `,c.jsx(t.code,{children:`cache`}),` của đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Lưu bộ nhớ đệm trong 1 giờ (3600 giây)
const data = await api.get({
  path: 'catalog/list',
  cache: 3600
});
`})}),`
`,c.jsx(t.p,{children:`Nếu dữ liệu có trong bộ nhớ đệm và thời gian sống của nó chưa hết hạn, thư viện sẽ trả về dữ liệu đó ngay lập tức mà không thực hiện yêu cầu thực tế tới máy chủ.`}),`
`,c.jsx(t.h2,{id:`giả-lập-phản-hồi`,children:`Giả lập phản hồi`}),`
`,c.jsxs(t.p,{children:[`Trình quản lý giả lập `,c.jsx(t.code,{children:`ApiResponse`}),` (có thể truy cập thông qua `,c.jsx(t.code,{children:`api.getResponse()`}),`) cho phép cấu hình các phản hồi mẫu (mock) cho những đường dẫn cụ thể. Hệ thống này vô cùng hữu ích khi phát triển giao diện (UI frontend) trước khi có API backend hoàn chỉnh hoặc khi cần viết test.`]}),`
`,c.jsx(t.h3,{id:`đăng-ký-các-phản-hồi-giả-lập-mocking`,children:`Đăng ký các phản hồi giả lập (Mocking)`}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`add`}),` nhận một đối tượng dạng `,c.jsx(t.code,{children:`ApiResponseItem`}),` hoặc một mảng các đối tượng đó.`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Các trường quan trọng trong `,c.jsx(t.code,{children:`ApiResponseItem`}),`:`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path`}),` — Dạng chuỗi (String - khớp chính xác) hoặc Biểu thức chính quy (`,c.jsx(t.code,{children:`RegExp`}),`) dùng để chặn đường dẫn (URL) cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method`}),` — Phương thức HTTP (`,c.jsx(t.code,{children:`ApiMethodItem.get`}),`, `,c.jsx(t.code,{children:`post`}),`, `,c.jsx(t.code,{children:`put`}),`, `,c.jsx(t.code,{children:`patch`}),`, v.v...).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request`}),` — (Tùy chọn) Bộ lọc theo tải trọng body. Bạn có thể dùng chuỗi đánh dấu đặc biệt `,c.jsx(t.code,{children:`'*any'`}),` để vô hiệu hoá bộ kiểm tra nội dung và bắt mọi yêu cầu gửi đến đường dẫn này.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response`}),` — Một đối tượng dữ liệu tĩnh `,c.jsx(t.em,{children:`hoặc`}),` một hàm khởi tạo (factory function) `,c.jsx(t.code,{children:`(request) => any`}),` dùng để tạo câu trả lời tự động dựa trên tải trọng yêu cầu gửi đến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disable`}),` — (Tùy chọn) Vô hiệu hóa mock này (boolean hoặc callback).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isForGlobal`}),` — (Tùy chọn) Đánh dấu là mock toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lag`}),` — (Tùy chọn) Giả lập độ trễ mạng (`,c.jsx(t.code,{children:`boolean`}),`), tự tạo một ngẫu nhiên Timeout từ 0 tới 2000ms.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const responseManager = api.getResponse()

// Bật chế độ nhà phát triển (in ra bảng điều khiển các thông tin log khi chặn các mock request)
responseManager.setDevMode(true)

// Ví dụ 1: Câu lệnh phản hồi tĩnh đối với GET request
responseManager.add({
  path: 'users/profile', // có thể dùng String hoặc RegExp
  method: 'GET',
  response: { id: 1, name: 'Admin', role: 'superuser' },
  lag: true // Tạo rào cản thời gian để giả lập ping mạng thực tế
})

// Ví dụ 2: Phản hồi động bằng một hàm tuỳ chỉnh (rất tốt khi dựng thanh phân trang hay thanh tìm kiếm)
responseManager.add({
  path: /users\\/search/, // theo dõi bằng RegExp
  method: 'GET',
  // Hàm này trực tiếp nhận một đối tượng body được truyền vào tham số ban đầu
  response: (request) => {
    return [
        { id: 1, name: \`Kết quả tìm kiếm cho: \${request.query}\` }
    ]
  }
})

// Ví dụ 3: Đón chặn một POST request không cần kiểm duyệt nội dung body truyền lên
responseManager.add({
  path: 'users/create',
  method: 'POST',
  request: '*any', // đánh dấu \`*any\` chặn sự xác thực body
  response: { success: true, message: 'Tạo tài khoản thành công (MOCK)' }
})

// Sử dụng trong code (chương trình sẽ không kết nối mạng thực mà xuất hiện ngay mock)
const profile = await api.get({ path: 'users/profile' })
`})}),`
`,c.jsx(t.h3,{id:`ưu-tiên-và-chuyển-đổi-mock`,children:`Ưu tiên và chuyển đổi Mock`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Trình chặn giả lập sẽ xử lý yêu cầu `,c.jsx(t.strong,{children:`trước lúc`}),` lệnh `,c.jsx(t.code,{children:`fetch`}),` diễn ra thực sự.`]}),`
`,c.jsxs(t.li,{children:[`Nếu bộ giả lập không tìm được mock tương ứng nào khớp (bởi vì khác `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`method`}),`, hoặc `,c.jsx(t.code,{children:`request`}),`), Lớp `,c.jsx(t.code,{children:`ApiInstance`}),` sẽ tự động chuyển hướng gọi thẳng yêu cầu tới máy chủ vật lý ở điểm xa.`]}),`
`,c.jsxs(t.li,{children:[`Bạn hoàn toàn có thể vô hiệu hóa mock tạm thời nào đó bằng cách gọi lệnh `,c.jsx(t.code,{children:`disable: () => true`}),` bên trong object. Hàm hệ thống `,c.jsx(t.code,{children:`add`}),` sẽ thẳng thừng phủ quyết lệnh này.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng-cơ-bản`,children:`Ví dụ sử dụng cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ApiInstance } from '@dxtmisha/functional-basic'

const api = new ApiInstance()

// Cấu hình API toàn cục
api.setUrl('https://api.example.com/v1/')
   .setHeaders({ 'Authorization': 'Bearer token123' })
   .setRequestDefault({ source: 'webapp' })

// Móc chằng interceptor giám thị thông luồng
api.setPreparation(async (apiFetch) => {
    console.log('Sửa soạn chạy phiên fetch đến nhánh:', apiFetch.path)
})

// Chạy GET truyền thông bọc bằng chuẩn cản rào
try {
  const data = await api.get({ path: 'users' })
  // Rút chuỗi tín hiệu an toàn từ khối object:
  // console.log(data.statusObject.getStatus())
} catch (e) {
  console.error('Máy lỏng chân tín hiệu trong lúc lôi users về quy mô:', e)
}

// Bơm POST trang bị kíp nổ chặn luồng (Abort Feature)
const abortCtrl = new AbortController()
try {
  const newUser = await api.post({
    path: 'users/create',
    request: { name: 'John Doe', age: 30 },
    controller: abortCtrl
  })
} catch (e) {
  if (e.name === 'AbortError') console.log('Cuộc tiến quân rút lại an toàn!')
}

// Hủy bất kỳ khi nào cần nhổ neo
// abortCtrl.abort()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};