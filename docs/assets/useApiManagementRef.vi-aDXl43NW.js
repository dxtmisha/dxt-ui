import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useApiManagementRef - Quản lý API`}),`
`,c.jsx(n.h1,{id:`useapimanagementref`,children:c.jsx(n.code,{children:`useApiManagementRef`})}),`
`,c.jsx(n.p,{children:`Một composable mạnh mẽ để điều phối toàn diện các request API. Nó quản lý việc fetching dữ liệu (GET), format danh sách, tìm kiếm trên client và các đột biến (POST, PUT, DELETE) đều được tích hợp trong một giao diện phản ứng (reactive interface) duy nhất.`}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsGet: ApiManagementGet<Return, Type>`}),` — cấu hình cho GET request chính (path, reactivity, skeleton, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formattersOptions?: FormattersOptions`}),` — các quy tắc định dạng reactive tùy chọn (`,c.jsx(n.code,{children:`useFormattersRef`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: ApiManagementSearch<Item, Columns>`}),` — cấu hình tìm kiếm phía client tùy chọn (`,c.jsx(n.code,{children:`useSearchRef`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`postRequest?: ApiManagementRequest<Post>`}),` — cấu hình tùy chọn cho yêu cầu tạo (POST).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`putRequest?: ApiManagementRequest<Put>`}),` — cấu hình tùy chọn cho yêu cầu cập nhật (PUT).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deleteRequest?: ApiManagementRequest<Delete>`}),` — cấu hình tùy chọn cho yêu cầu xóa (DELETE).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: () => Promise<void> | void`}),` — Callback chung sau khi nhận bất kỳ phản hồi mutation nào, bất kể thành công hay lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: () => Promise<void> | void`}),` — Callback chung sau khi nhận phản hồi mutation thành công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: () => Promise<void> | void`}),` — Callback chung sau khi nhận phản hồi mutation lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — Phiên bản API sử dụng cho yêu cầu. Mặc định là `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Cấu hình riêng `,c.jsx(n.code,{children:`action`}),`, `,c.jsx(n.code,{children:`actionSuccess`}),` và `,c.jsx(n.code,{children:`actionError`}),` trong `,c.jsx(n.code,{children:`postRequest`}),`, `,c.jsx(n.code,{children:`putRequest`}),` và `,c.jsx(n.code,{children:`deleteRequest`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Các phương thức `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),` và `,c.jsx(n.code,{children:`sendDelete`}),` chờ `,c.jsx(n.code,{children:`action`}),` riêng của mutation, rồi chờ `,c.jsx(n.code,{children:`action`}),` chung. Trạng thái loading của mutation vẫn bật trong khi các callback chạy. Sau callback chung, phản hồi thành công sẽ bắt đầu làm mới GET ở chế độ nền; các phương thức `,c.jsx(n.code,{children:`send`}),` không chờ GET này hoàn tất. Nếu callback chung ném lỗi hoặc trả về Promise bị từ chối, `,c.jsx(n.code,{children:`send`}),` trả về `,c.jsx(n.code,{children:`undefined`}),` và kết thúc lời gọi đó. Loading vẫn bật khi còn các lời gọi song song khác đang thực thi.`]}),`
`,c.jsx(n.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu dữ liệu khớp với kiểm tra `,c.jsx(n.code,{children:`typeData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu dữ liệu phản hồi khớp với hợp đồng đã xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — kết quả chi tiết của việc xác thực hợp đồng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef`}),` — mảng dữ liệu đã qua xử lý. `,c.jsx(n.strong,{children:`Hỗ trợ Skeleton`}),`: nếu dữ liệu chưa được tải và `,c.jsx(n.code,{children:`skeleton()`}),` được cung cấp, nó sẽ trả về các giá trị giả. Tính toán dựa trên bộ lọc tìm kiếm và formatter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<Return> | undefined>`}),` — dữ liệu reactive thô từ `,c.jsx(n.code,{children:`useApiRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`length: ComputedRef<number>`}),` — độ dài hiện tại của `,c.jsx(n.code,{children:`list`}),` (cập nhật động khi tìm kiếm).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lengthData: ComputedRef<number>`}),` — độ dài gốc của dữ liệu trong `,c.jsx(n.code,{children:`data.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu yêu cầu vẫn đang trong giai đoạn tải ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — cờ chỉ định rằng dữ liệu hiện đang được tải/đọc từ server.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — trạng thái loading của GET request chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingSearch: Ref<boolean>`}),` — trạng thái loading của thao tác tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadingPost / loadingPut / loadingDelete`}),` — trạng thái loading độc lập cho từng thao tác đột biến.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch: ComputedRef<boolean>`}),` — cho biết truy vấn tìm kiếm hiện có đang hoạt động hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search: Ref<string>`}),` — chuỗi tìm kiếm reactive (Proxy đến `,c.jsx(n.code,{children:`searchOptions.value`}),` đã cung cấp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sendPost / sendPut / sendDelete: (request?: ApiFetch['request']) => Promise<any>`}),` — các phương thức để thực thi mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init: () => void`}),` — phương thức khởi tạo thủ công yêu cầu và theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr: () => void`}),` — phương thức khởi tạo ở phía máy chủ (SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset: () => Promise<void>`}),` — buộc khởi động lại/làm mới GET request chính thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort: () => void`}),` — hủy bỏ yêu cầu mạng đang diễn ra.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phiên-bản-bất-đồng-bộ`,children:`Phiên bản bất đồng bộ`}),`
`,c.jsxs(n.p,{children:[`Đối với các trường hợp cần khởi tạo yêu cầu ngay lập tức (không lazy, ví dụ cho SSR), hãy sử dụng `,c.jsx(n.a,{href:`./useApiManagementAsyncRef.vi.mdx`,children:c.jsx(n.strong,{children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})})}),`. Nó tự động gọi `,c.jsx(n.code,{children:`initSsr()`}),` khi được tạo.`]}),`
`,c.jsx(n.h2,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Return extends ApiManagementValue`}),` — kiểu dữ liệu trả về từ API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FormattersOptions extends FormattersOptionsList`}),` — kiểu cho các tùy chọn format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Post / Put / Delete extends Record<string, any>`}),` — kiểu dữ liệu cho các mutation request tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Type extends ApiManagementValue = Return`}),` — kiểu dữ liệu thô ban đầu (trước khi transform).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Item extends ArrayToItem<Return>`}),` — kiểu cho một phần tử trong danh sách dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ItemFormatters extends FormattersListColumns<Item, FormattersOptions>[number]`}),` — kiểu phần tử sau khi áp dụng formatter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Columns extends SearchColumns<ItemFormatters>`}),` — các cột được sử dụng để tìm kiếm.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-làm-việc`,children:`Cách làm việc`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementRef`}),` là trung tâm điều phối quản lý dữ liệu cho các giao diện CRUD. Nó kết hợp các yêu cầu mạng, tìm kiếm cục bộ và định dạng dữ liệu vào một chu kỳ tự động duy nhất:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo và Cơ chế Lazy Loading`}),`: Hook không gửi yêu cầu mạng ngay lập tức. GET request chỉ được đưa vào hàng đợi khi component của bạn truy cập lần đầu vào thuộc tính `,c.jsx(n.code,{children:`list`}),` hoặc `,c.jsx(n.code,{children:`data`}),`. Điều này giúp tiết kiệm tài nguyên nếu dữ liệu không phải lúc nào cũng cần hiển thị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phản hồi tức thì (Skeleton)`}),`: Nếu bạn cung cấp hàm `,c.jsx(n.code,{children:`skeleton`}),`, thuộc tính `,c.jsx(n.code,{children:`list`}),` sẽ trả về ngay một mảng các "dữ liệu giả" khi bắt đầu tải. Điều này cho phép bạn dựng cấu trúc bảng hoặc danh sách trước khi byte dữ liệu đầu tiên được tải về, loại bỏ tình trạng giao diện bị "nhảy".`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Danh sách thông minh (`,c.jsx(n.code,{children:`list`}),`)`]}),`: Đây là điểm tương tác chính. Thuộc tính `,c.jsx(n.code,{children:`list`}),` tự động chuyển đổi giữa:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Dữ liệu Skeleton (trong khi đang tải).`}),`
`,c.jsx(n.li,{children:`Kết quả tìm kiếm (nếu có chuỗi tìm kiếm được nhập).`}),`
`,c.jsxs(n.li,{children:[`Dữ liệu đã định dạng (nếu `,c.jsx(n.code,{children:`formattersOptions`}),` được cấu hình).`]}),`
`,c.jsx(n.li,{children:`Dữ liệu thô (nếu không có trường hợp nào ở trên áp dụng).`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa Tìm kiếm và Định dạng`}),`: Việc tìm kiếm được thực hiện trên dữ liệu đã tải và đã được định dạng (nếu cần). Điều này đảm bảo người dùng có thể tìm thấy "Nguyễn Văn A" ngay cả khi dữ liệu JSON gốc lưu họ và tên ở các trường riêng biệt. Tìm kiếm diễn ra ở phía client (Client-side), mang lại kết quả tức thì.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chu kỳ Mutation và Tự động làm mới`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Khi gọi các phương thức `,c.jsx(n.code,{children:`sendPost`}),`, `,c.jsx(n.code,{children:`sendPut`}),` hoặc `,c.jsx(n.code,{children:`sendDelete`}),`, hook sẽ theo dõi trạng thái phản hồi.`]}),`
`,c.jsxs(n.li,{children:[`Nếu server trả về thành công (được xác nhận qua `,c.jsx(n.code,{children:`isApiSuccess`}),`), hook sẽ `,c.jsx(n.strong,{children:`tự động`}),` gọi `,c.jsx(n.code,{children:`reset()`}),` cho GET request chính.`]}),`
`,c.jsx(n.li,{children:`Việc này kích hoạt tải lại dữ liệu và cập nhật toàn bộ danh sách. Do đó, sau khi xóa một dòng hoặc thêm mới, danh sách của bạn luôn được cập nhật mà không cần viết thêm mã xử lý thủ công.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính phản xạ của tham số`}),`: Nếu `,c.jsx(n.code,{children:`path`}),` hoặc `,c.jsx(n.code,{children:`options`}),` (trong `,c.jsx(n.code,{children:`propsGet`}),`) là các biến reactive (Vue Ref) và bạn thiết lập `,c.jsx(n.code,{children:`reactivity: true`}),`, hook sẽ theo dõi sự thay đổi của chúng và tự động tải lại dữ liệu khi URL hoặc tham số lọc thay đổi.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ssr-và-khởi-tạo`,children:`SSR và Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để đảm bảo hoạt động chính xác của `,c.jsx(n.strong,{children:`Server Side Rendering (SSR)`}),`, bạn nên sử dụng phiên bản bất đồng bộ `,c.jsx(n.a,{href:`./useApiManagementAsyncRef.vi.mdx`,children:c.jsx(n.strong,{children:c.jsx(n.code,{children:`useApiManagementAsyncRef`})})}),`. Nó tự động khởi tạo GET request để tải trước trên máy chủ.`]}),`
`,c.jsxs(n.p,{children:[`Nếu bạn đang sử dụng `,c.jsx(n.code,{children:`useApiManagementRef`}),` tiêu chuẩn, bạn có thể đưa nó vào chu trình SSR một cách thủ công bằng cách gọi `,c.jsx(n.code,{children:`initSsr()`}),` trong `,c.jsx(n.code,{children:`setup()`}),` của component. Điều này đảm bảo rằng dữ liệu sẽ được tải ở phía máy chủ.`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-phần-lõi`,children:`Kiến trúc phần lõi`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useApiManagementRef`}),` là một hook điều hướng được thiết kế chuyên biệt để quản lý các mẫu màn hình CRUD tiêu chuẩn (ví dụ như data tables). Thông qua cấu hình tham số, bạn sẽ nhận được một đối tượng "tất cả trong một" để quản lý loading spinners, bộ tìm kiếm, chuẩn hóa dữ liệu cho UI, điều khiển thao tác CRUD và tự động tải lại danh sách.`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`apimanagementgetreturn-type`,children:c.jsx(n.code,{children:`ApiManagementGet<Return, Type>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string | Ref<string>`}),` — đường dẫn API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — các tùy chọn request (method, headers, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — có tự động refetch khi `,c.jsx(n.code,{children:`path`}),` hoặc `,c.jsx(n.code,{children:`options`}),` thay đổi hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: Ref<boolean>`}),` — điều kiện để thực thi request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: Type, isResponseContractValid?: ApiDataValidation) => ApiData<Return>`}),` — hàm transform dữ liệu sau khi fetch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: Type) => ApiDataValidation`}),` — hàm xác thực hợp đồng dữ liệu phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeData?: (data: Return) => boolean`}),` — hàm kiểm tra dữ liệu trả về boolean.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — có xóa dữ liệu khi component bị unmount hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => Return`}),` — hàm trả về dữ liệu giả (placeholder) trong khi loading.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apimanagementsearcht-k`,children:c.jsx(n.code,{children:`ApiManagementSearch<T, K>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: K`}),` — danh sách các cột để tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Ref<string>`}),` — chuỗi tìm kiếm reactive.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — các tùy chọn tìm kiếm bổ sung.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apimanagementrequestt-return`,children:c.jsx(n.code,{children:`ApiManagementRequest<T, Return>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string | Ref<string>`}),` — đường dẫn cho mutation request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (data: Return | undefined) => Promise<void> | void`}),` — Callback sau khi nhận và xử lý dữ liệu phản hồi, bất kể thành công hay lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionSuccess?: (data: Return) => Promise<void> | void`}),` — Callback cho phản hồi thành công theo kiểm tra `,c.jsx(n.code,{children:`isApiSuccess`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actionError?: (data: Return | undefined, error?: unknown) => Promise<void> | void`}),` — Callback cho phản hồi lỗi hoặc kết quả xác thực không hợp lệ. Lỗi mạng truyền `,c.jsx(n.code,{children:`(undefined, error)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T) => Return`}),` — hàm transform dữ liệu trước khi gửi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateRequestContract?: (data: Request) => ApiDataValidation & Return`}),` — hàm xác thực hợp đồng yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation & Return`}),` — hàm xác thực hợp đồng phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — có bao bọc dữ liệu trong thuộc tính 'data' hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — các tùy chọn request bổ sung.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useApiManagementRef } from '@dxtmisha/functional'
import { FormattersType } from '@dxtmisha/functional-basic'

const searchVal = ref('')

const { 
  list, 
  loading, 
  sendPost, 
  sendDelete 
} = useApiManagementRef(
  // 1. GET Request
  { path: 'api/users', skeleton: () => [{ id: 0, name: 'Đang tải...' }] },
  // 2. Formatters
  {  price: { type: FormattersType.currency } },
  // 3. Tiềm kiếm
  { columns: ['name'], value: searchVal },
  // 4. POST
  { path: 'api/users/create' },
  // 5. PUT (không dùng)
  undefined,
  // 6. DELETE
  { path: 'api/users/delete' }
)

// Tạo một người dùng mới:
// await sendPost({ data: { name: 'Người Dùng Mới' } })
// Thao tác này sẽ tự gọi request.reset() để làm mới bảng dữ liệu!
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};