import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Api - Quản lý yêu cầu (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-api`,children:`Lớp Api`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Api`}),` là `,c.jsx(t.strong,{children:`Lớp chính (Tĩnh)`}),` và đóng vai trò là điểm truy cập chính để quản lý các yêu cầu HTTP. Nó là một wrapper tĩnh bao quanh một `,c.jsx(t.code,{children:`ApiInstance`}),` được quản lý toàn cục, cung cấp một giao diện singleton sạch sẽ cho các hoạt động mạng tiêu chuẩn.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện tĩnh`}),` — thực hiện các hoạt động HTTP tiêu chuẩn (`,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`POST`}),`, v.v.) mà không cần khởi tạo thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hook vòng đời toàn cục`}),` — cấu hình việc chuẩn bị và phân tích yêu cầu một lần cho toàn bộ ứng dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly SSR`}),` — sử dụng `,c.jsx(t.code,{children:`ServerStorage`}),` để quản lý việc cách ly các instance riêng lẻ trong quá trình render phía máy chủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thiết lập đơn giản`}),` — cung cấp phương thức `,c.jsx(t.code,{children:`setConfig`}),` thống nhất để áp dụng nhiều lớp cấu hình cùng một lúc.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.p,{children:`Các phương thức để thực hiện các yêu cầu mạng vật lý.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request<T>(pathRequest: string | ApiFetch): Promise<T>`}),` — Trình thực thi cốt lõi; chấp nhận một chuỗi đường dẫn hoặc đối tượng cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(request: ApiFetch): Promise<T>`}),` — Gửi yêu cầu GET.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post<T>(request: ApiFetch): Promise<T>`}),` — Gửi yêu cầu POST.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put<T>(request: ApiFetch): Promise<T>`}),` — Gửi yêu cầu PUT.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`patch<T>(request: ApiFetch): Promise<T>`}),` — Gửi yêu cầu PATCH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete<T>(request: ApiFetch): Promise<T>`}),` — Gửi yêu cầu DELETE.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra`,children:`Kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLocalhost(): boolean`}),` — Kiểm tra xem môi trường hiện tại có phải là máy chủ phát triển cục bộ hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): void`}),` — Thay đổi URL base của API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers: Record<string, string>): void`}),` — Thiết lập các header yêu cầu mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setRequestDefault(request: Record<string, any>): void`}),` — Thiết lập dữ liệu body yêu cầu mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPreparation(callback): void`}),` — Đăng ký một hook để chạy trước mỗi yêu cầu được bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnd(callback): void`}),` — Đăng ký một hook để chạy sau mỗi phản hồi được bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeout(timeout: number): void`}),` — Thay đổi timeout yêu cầu toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOrigin(origin: string): void`}),` — Thay đổi nguồn (giao thức và tên miền) cho URL base.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setWrapper(wrapper): void`}),` — Thiết lập hàm wrapper cho các yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config?: ApiConfig): void`}),` — Áp dụng một đối tượng cấu hình đầy đủ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phụ-trợ`,children:`Phụ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): ApiStatus`}),` — Truy cập trình quản lý trạng thái cho yêu cầu cuối cùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(): ApiResponse`}),` — Truy cập trình quản lý phản hồi/mô phỏng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydration(): ApiHydration`}),` — Truy cập trình quản lý hydration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHydrationScript(): string`}),` — Trả về khối script để hydration từ SSR sang client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOrigin(): string`}),` — Trả về URL base đã kết hợp với đường dẫn API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUrl(path: string, api?: boolean): string`}),` — Trả về URL đã được phân giải đầy đủ với các token bản địa hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(request?, method?): string | FormData | undefined`}),` — Chuẩn bị body yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBodyForGet(request, path?, method?): string`}),` — Chuẩn bị chuỗi truy vấn (query string).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiInstance`}),` — Trả về đối tượng `,c.jsx(t.code,{children:`ApiInstance`}),` cơ sở.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(t.h3,{id:`apiconfig`,children:`ApiConfig`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`urlRoot?: string`}),` — URL base cho API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`origin?: string`}),` — giao thức và tên miền cho URL base.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: ApiHeadersValue`}),` — các header yêu cầu mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault?: ApiDefaultValue`}),` — dữ liệu yêu cầu mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — hook đầu vào (entry hook).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — hook đầu ra (exit hook).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — timeout toàn cục tính bằng mili giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`devMode?: boolean`}),` — bật chế độ nhà phát triển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wrapper?: <R>(callback: () => Promise<R>, apiFetch: ApiFetch) => Promise<R>`}),` — hàm wrapper để thực thi các yêu cầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-proxy`,children:`Kiến trúc Proxy`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`Api`}),` hoạt động như một `,c.jsx(t.strong,{children:`Proxy tĩnh`}),`. Tất cả các lệnh gọi phương thức đều được chuyển hướng đến một `,c.jsx(t.code,{children:`ApiInstance`}),` nội bộ.`]}),`
`,c.jsx(t.h3,{id:`quản-lý-instance`,children:`Quản lý Instance`}),`
`,c.jsxs(t.p,{children:[`Trình quản lý nội bộ được lưu trữ trong `,c.jsx(t.code,{children:`ServerStorage`}),` bằng một khóa duy nhất (`,c.jsx(t.code,{children:`__ui:api-instance__`}),`). Kiến trúc này giải quyết hai vấn đề lớn:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn luồng trong SSR`}),`: Trong quá trình render phía máy chủ, `,c.jsx(t.code,{children:`ServerStorage`}),` đảm bảo rằng mỗi yêu cầu đến có cấu hình và trạng thái API riêng biệt, ngăn chặn rò rỉ dữ liệu giữa các người dùng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sự đơn giản của Singleton trên Client`}),`: Ở phía client, nó hoạt động như một singleton thực sự, cho phép bạn cấu hình API tại điểm truy cập và sử dụng nó ở bất cứ đâu mà không cần truyền instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ủy-quyền-delegation`,children:`Ủy quyền (Delegation)`}),`
`,c.jsxs(t.p,{children:[`Mặc dù `,c.jsx(t.code,{children:`Api`}),` là giao diện được ưu tiên cho logic ứng dụng tiêu chuẩn, nhưng logic cốt lõi (thử lại, logic hydration, jitter) nằm bên trong `,c.jsx(t.code,{children:`ApiInstance`}),`. Đối với các tình huống nâng cao liên quan đến nhiều URL base hoặc các bộ header khác nhau đồng thời, bạn có thể khởi tạo `,c.jsx(t.code,{children:`ApiInstance`}),` trực tiếp.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};