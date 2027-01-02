import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useApiRef - Yêu cầu API`}),`
`,c.jsx(t.h1,{id:`useapiref`,children:c.jsx(t.code,{children:`useApiRef`})}),`
`,c.jsx(t.p,{children:`Composable để làm việc với các yêu cầu API trong Vue component. Trả về dữ liệu phản ứng, cờ trạng thái và các phương thức quản lý tải.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười (Lazy)`}),`: Các yêu cầu và watcher phụ thuộc chỉ được khởi tạo khi truy cập lần đầu vào dữ liệu (`,c.jsx(t.code,{children:`data`}),` hoặc `,c.jsx(t.code,{children:`item`}),`). Điều này cho phép khai báo `,c.jsx(t.code,{children:`useApiRef`}),` mà không gây ra tải mạng hoặc CPU ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phạm vi toàn cục (Eternal)`}),`: Nếu tham số `,c.jsx(t.code,{children:`unmounted`}),` được đặt thành `,c.jsx(t.code,{children:`false`}),`, tính phản ứng sẽ được chuyển sang `,c.jsx(t.code,{children:`EffectScopeGlobal`}),`. Điều này đảm bảo các yêu cầu tiếp tục cập nhật ngay cả sau khi component tạo ra chúng bị unmount.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: RefOrNormal<string | undefined>`}),` — đường dẫn endpoint (có thể là `,c.jsx(t.code,{children:`Ref`}),` phản ứng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions`}),` — tùy chọn yêu cầu (đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),` hoặc chuỗi tên phương thức).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reactivity?: boolean`}),` — tự động chạy lại yêu cầu khi `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`options`}),` hoặc ngôn ngữ thay đổi. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: RefType<boolean>`}),` — điều kiện thực thi phản ứng. Nếu `,c.jsx(t.code,{children:`false`}),` — yêu cầu không được thực hiện và dữ liệu bị xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — hàm chuyển đổi phản hồi trước khi lưu vào `,c.jsx(t.code,{children:`data`}),`. Nhận kết quả xác thực hợp đồng ở đối số thứ hai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — hàm xác thực hợp đồng dữ liệu phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unmounted?: boolean`}),` — nếu `,c.jsx(t.code,{children:`true`}),` (mặc định), dữ liệu bị xóa và watcher dừng lại khi component unmount. Khi `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`EffectScopeGlobal`}),` được sử dụng để duy trì chạy nền.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiInstance?: ApiInstance`}),` — Phiên bản API sử dụng cho yêu cầu. Mặc định là `,c.jsx(t.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`UseApiRef<R>`}),`):`]})}),`
`,c.jsx(t.p,{children:`Trạng thái phản ứng:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — Tham chiếu đến dữ liệu đã tải (Computed). Bắt đầu `,c.jsx(t.strong,{children:`khởi tạo lười`}),` (yêu cầu và watcher) khi truy cập lần đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — Tham chiếu trực tiếp đến dữ liệu (Ref). Cũng bắt đầu khởi tạo lười khi truy cập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu hợp đồng phản hồi hợp lệ (trạng thái `,c.jsx(t.code,{children:`success`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — đối tượng kết quả xác thực hợp đồng đầy đủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`starting: ComputedRef<boolean>`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu dữ liệu chưa bao giờ được yêu cầu hoặc đang trong quá trình lấy phần dữ liệu đầu tiên (`,c.jsx(t.code,{children:`data`}),` vẫn là `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu bất kỳ yêu cầu mạng nào (ban đầu hoặc `,c.jsx(t.code,{children:`reset`}),` sau đó) hiện đang được thực hiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reading: Ref<boolean>`}),` — Cờ cho quá trình đọc/xử lý dữ liệu đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Phương thức:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStarting(): boolean`}),` — Phương thức đồng bộ trả về giá trị hiện tại của cờ `,c.jsx(t.code,{children:`starting`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLoading(): boolean`}),` — Phương thức đồng bộ trả về giá trị hiện tại của cờ `,c.jsx(t.code,{children:`loading`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReading(): boolean`}),` — Phương thức đồng bộ trả về giá trị hiện tại của cờ `,c.jsx(t.code,{children:`reading`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ApiData<R> | undefined`}),` — Phương thức để lấy giá trị hiện tại của `,c.jsx(t.code,{children:`data`}),` mà không tạo ra phụ thuộc phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Phương thức để khởi tạo yêu cầu và watcher một cách rõ ràng. Tự động kích hoạt khi truy cập `,c.jsx(t.code,{children:`data`}),` hoặc `,c.jsx(t.code,{children:`item`}),` lần đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initSsr(): void`}),` — Phương thức để khởi tạo ở phía máy chủ. Sử dụng `,c.jsx(t.code,{children:`onServerPrefetch`}),` để lấy dữ liệu trong quá trình SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<void>`}),` — Phương thức bất đồng bộ để buộc chạy lại yêu cầu. Hủy yêu cầu hiện tại (nếu có) và bắt đầu một yêu cầu mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop(): void`}),` — Dừng việc theo dõi các phụ thuộc phản ứng và đặt lại `,c.jsx(t.code,{children:`data`}),` thành `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abort(): void`}),` — Hủy yêu cầu HTTP hiện tại thông qua `,c.jsx(t.code,{children:`AbortController`}),` nội bộ, trong khi vẫn giữ lại dữ liệu đã tải trong `,c.jsx(t.code,{children:`data`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo-lười-lazy-initialization`,children:`Khởi tạo lười (Lazy Initialization)`}),`
`,c.jsxs(t.p,{children:[`Yêu cầu và cơ chế theo dõi thay đổi `,c.jsx(t.strong,{children:`không được bắt đầu`}),` ngay lập tức khi gọi `,c.jsx(t.code,{children:`useApiRef`}),`. Chúng chỉ được kích hoạt khi truy cập `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`item`}),` hoặc gọi `,c.jsx(t.code,{children:`init()`}),`. Điều này tối ưu hóa hiệu suất của các script setup.`]}),`
`,c.jsx(t.h2,{id:`nguồn-kích-hoạt-tải-lại-dùng-chung`,children:`Nguồn kích hoạt tải lại dùng chung`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setApiRefGlobalWatchSource(source)`}),` đăng ký thêm một ref hoặc computed một lần, trước khi khởi tạo yêu cầu. Trong trình duyệt, mỗi thay đổi của nguồn này sẽ tải lại `,c.jsx(t.code,{children:`useApiRef`}),`, kể cả khi `,c.jsx(t.code,{children:`reactivity: false`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Giá trị của nguồn không phải điều kiện thực thi: `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`undefined`}),` và các giá trị khác không chặn yêu cầu, khôi phục cache hay SSR. `,c.jsx(t.code,{children:`conditions`}),` cục bộ và `,c.jsx(t.code,{children:`path`}),` không rỗng của yêu cầu quyết định việc thực thi.`]}),`
`,c.jsxs(t.p,{children:[`Tên cũ `,c.jsx(t.code,{children:`setApiRefGlobalConditions`}),` được giữ lại để tương thích và được đánh dấu `,c.jsx(t.code,{children:`@deprecated`}),`. Hãy dùng `,c.jsx(t.code,{children:`setApiRefGlobalWatchSource`}),`.`]}),`
`,c.jsx(t.h2,{id:`ssr-server-side-rendering`,children:`SSR (Server-Side Rendering)`}),`
`,c.jsxs(t.p,{children:[`Để đảm bảo hoạt động chính xác ở phía máy chủ (SSR), phương thức `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`initSsr()`})}),` phải được sử dụng.`]}),`
`,c.jsxs(t.h3,{id:`phương-thức-initssr`,children:[`Phương thức `,c.jsx(t.code,{children:`initSsr()`})]}),`
`,c.jsxs(t.p,{children:[`Khi được gọi trong `,c.jsx(t.code,{children:`setup()`}),` của một component, nó đảm bảo dữ liệu được tải trên máy chủ trước khi render trang và được áp dụng ngay lập tức ở phía máy khách.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const { data, initSsr } = useApiRef('path/to/api')

// Gọi phương thức này để hỗ trợ SSR
initSsr()
`})}),`
`,c.jsxs(t.h3,{id:`tự-động-hóa-qua-asyncref`,children:[`Tự động hóa qua `,c.jsx(t.code,{children:`AsyncRef`})]}),`
`,c.jsxs(t.p,{children:[`Để tránh việc gọi `,c.jsx(t.code,{children:`initSsr()`}),` thủ công, bạn có thể sử dụng phiên bản bất đồng bộ — `,c.jsx(t.a,{href:`./useApiAsyncRef.vi.mdx`,children:c.jsx(t.strong,{children:c.jsx(t.code,{children:`useApiAsyncRef`})})}),`. Nó tự động gọi `,c.jsx(t.code,{children:`initSsr()`}),` khi được tạo.`]}),`
`,c.jsx(t.h2,{id:`đối-tượng-apioptions`,children:`Đối tượng ApiOptions`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiOptions`}),` — có thể nhận một chuỗi tên `,c.jsx(t.code,{children:`method`}),` (ví dụ: `,c.jsx(t.code,{children:`'GET'`}),`) hoặc một đối tượng kiểu `,c.jsx(t.code,{children:`ApiFetch`}),`. Các trường của đối tượng `,c.jsx(t.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path?: string`}),` — đường dẫn đến endpoint script tương đối so với URL cơ bản (ví dụ: `,c.jsx(t.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull?: string`}),` — URL đầy đủ của yêu cầu. Nếu được chỉ định, sẽ bỏ qua `,c.jsx(t.code,{children:`api`}),` và `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: boolean`}),` — có thêm URL cơ bản trước `,c.jsx(t.code,{children:`path`}),` hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: ApiMethod`}),` — phương thức HTTP (`,c.jsx(t.code,{children:`'GET'`}),`, `,c.jsx(t.code,{children:`'POST'`}),`, `,c.jsx(t.code,{children:`'PUT'`}),`, `,c.jsx(t.code,{children:`'DELETE'`}),`). Mặc định: `,c.jsx(t.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request?: FormData | Record<string, any> | string`}),` — thân yêu cầu (cho POST/PUT) hoặc các tham số truy vấn (cho GET). Được truyền dưới dạng JSON hoặc `,c.jsx(t.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string> | null`}),` — các tiêu đề yêu cầu bổ sung. `,c.jsx(t.code,{children:`null`}),` — vô hiệu hóa tất cả các tiêu đề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — giá trị `,c.jsx(t.code,{children:`Content-Type`}),`. Mặc định: `,c.jsx(t.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`auth?: boolean`}),` — có thêm các tiêu đề xác thực hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toData?: boolean`}),` — nếu `,c.jsx(t.code,{children:`true`}),`, tự động giải nén `,c.jsx(t.code,{children:`data`}),` từ vỏ bọc `,c.jsx(t.code,{children:`{ data: ... }`}),`. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hideError?: boolean`}),` — ngăn chặn việc xuất lỗi ra `,c.jsx(t.code,{children:`console.error`}),` khi thất bại. Mặc định: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalPreparation?: boolean`}),` — có chạy hook toàn cục `,c.jsx(t.code,{children:`setPreparation`}),` trước yêu cầu này hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`globalEnd?: boolean`}),` — có chạy hook toàn cục `,c.jsx(t.code,{children:`setEnd`}),` sau phản hồi hay không. Mặc định: `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — trình xử lý phản hồi thay vì đọc JSON tiêu chuẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: RequestInit`}),` — các tùy chọn bổ sung cho `,c.jsx(t.code,{children:`fetch()`}),` gốc (CORS, chế độ cache, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — bộ điều khiển để hủy yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`retry?: number`}),` — số lần thử lại khi thất bại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed, ref } from 'vue'
import { useApiRef, setApiRefGlobalWatchSource } from '@dxtmisha/functional'

const userId = ref('123')
const refreshVersion = ref(0)

// Thay đổi bộ đếm sẽ tải lại tất cả yêu cầu đã khởi tạo
setApiRefGlobalWatchSource(refreshVersion)

const {
  data: user,
  starting,
  loading,
  reading,
  getItem,
  reset,
  stop,
  abort
} = useApiRef(
  computed(() => \`users/\${userId.value}\`),
  { method: 'GET' },
  true // Tự động chạy lại khi userId thay đổi
)

// Kiểm tra trạng thái không có tính phản ứng
console.log(getItem()) // undefined trước khi truy cập data lần đầu

// Tải lại bắt buộc
await reset()

// Hủy yêu cầu (không xóa dữ liệu)
abort()

// Dừng theo dõi (xóa dữ liệu)
stop()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};