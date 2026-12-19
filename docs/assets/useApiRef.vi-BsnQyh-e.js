import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useApiRef - Yêu cầu API`}),`
`,c.jsx(n.h1,{id:`useapiref`,children:c.jsx(n.code,{children:`useApiRef`})}),`
`,c.jsx(n.p,{children:`Composable để làm việc với các yêu cầu API trong Vue component. Trả về dữ liệu phản ứng, cờ trạng thái và các phương thức quản lý tải.`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười (Lazy)`}),`: Các yêu cầu và watcher phụ thuộc chỉ được khởi tạo khi truy cập lần đầu vào dữ liệu (`,c.jsx(n.code,{children:`data`}),` hoặc `,c.jsx(n.code,{children:`item`}),`). Điều này cho phép khai báo `,c.jsx(n.code,{children:`useApiRef`}),` mà không gây ra tải mạng hoặc CPU ngay lập tức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phạm vi toàn cục (Eternal)`}),`: Nếu tham số `,c.jsx(n.code,{children:`unmounted`}),` được đặt thành `,c.jsx(n.code,{children:`false`}),`, tính phản ứng sẽ được chuyển sang `,c.jsx(n.code,{children:`EffectScopeGlobal`}),`. Điều này đảm bảo các yêu cầu tiếp tục cập nhật ngay cả sau khi component tạo ra chúng bị unmount.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: RefOrNormal<string | undefined>`}),` — đường dẫn endpoint (có thể là `,c.jsx(n.code,{children:`Ref`}),` phản ứng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions`}),` — tùy chọn yêu cầu (đối tượng `,c.jsx(n.code,{children:`ApiFetch`}),` hoặc chuỗi tên phương thức).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reactivity?: boolean`}),` — tự động chạy lại yêu cầu khi `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`options`}),` hoặc ngôn ngữ thay đổi. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: RefType<boolean>`}),` — điều kiện thực thi phản ứng. Nếu `,c.jsx(n.code,{children:`false`}),` — yêu cầu không được thực hiện và dữ liệu bị xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformation?: (data: T, isResponseContractValid?: ApiDataValidation) => ApiData<R>`}),` — hàm chuyển đổi phản hồi trước khi lưu vào `,c.jsx(n.code,{children:`data`}),`. Nhận kết quả xác thực hợp đồng ở đối số thứ hai.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validateResponseContract?: (data: T) => ApiDataValidation`}),` — hàm xác thực hợp đồng dữ liệu phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorContract?: ApiErrorStorageList`}),` — nơi lưu trữ hợp đồng lỗi phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unmounted?: boolean`}),` — nếu `,c.jsx(n.code,{children:`true`}),` (mặc định), dữ liệu bị xóa và watcher dừng lại khi component unmount. Khi `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`EffectScopeGlobal`}),` được sử dụng để duy trì chạy nền.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiInstance?: ApiInstance`}),` — Phiên bản API sử dụng cho yêu cầu. Mặc định là `,c.jsx(n.code,{children:`Api.getItem()`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`UseApiRef<R>`}),`):`]})}),`
`,c.jsx(n.p,{children:`Trạng thái phản ứng:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ApiData<R> | undefined>`}),` — Tham chiếu đến dữ liệu đã tải (Computed). Bắt đầu `,c.jsx(n.strong,{children:`khởi tạo lười`}),` (yêu cầu và watcher) khi truy cập lần đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<ApiData<R> | undefined>`}),` — Tham chiếu trực tiếp đến dữ liệu (Ref). Cũng bắt đầu khởi tạo lười khi truy cập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResponseContractValid: ComputedRef<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu hợp đồng phản hồi hợp lệ (trạng thái `,c.jsx(n.code,{children:`success`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`responseValidationResult: ComputedRef<ApiDataValidation | undefined>`}),` — đối tượng kết quả xác thực hợp đồng đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorItem: ComputedRef<ApiErrorItem | undefined>`}),` — đối tượng lỗi hiện tại nếu yêu cầu thất bại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`starting: ComputedRef<boolean>`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu dữ liệu chưa bao giờ được yêu cầu hoặc đang trong quá trình lấy phần dữ liệu đầu tiên (`,c.jsx(n.code,{children:`data`}),` vẫn là `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: Ref<boolean>`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu bất kỳ yêu cầu mạng nào (ban đầu hoặc `,c.jsx(n.code,{children:`reset`}),` sau đó) hiện đang được thực hiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reading: Ref<boolean>`}),` — Cờ cho quá trình đọc/xử lý dữ liệu đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Phương thức:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStarting(): boolean`}),` — Phương thức đồng bộ trả về giá trị hiện tại của cờ `,c.jsx(n.code,{children:`starting`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLoading(): boolean`}),` — Phương thức đồng bộ trả về giá trị hiện tại của cờ `,c.jsx(n.code,{children:`loading`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReading(): boolean`}),` — Phương thức đồng bộ trả về giá trị hiện tại của cờ `,c.jsx(n.code,{children:`reading`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ApiData<R> | undefined`}),` — Phương thức để lấy giá trị hiện tại của `,c.jsx(n.code,{children:`data`}),` mà không tạo ra phụ thuộc phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Phương thức để khởi tạo yêu cầu và watcher một cách rõ ràng. Tự động kích hoạt khi truy cập `,c.jsx(n.code,{children:`data`}),` hoặc `,c.jsx(n.code,{children:`item`}),` lần đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initSsr(): void`}),` — Phương thức để khởi tạo ở phía máy chủ. Sử dụng `,c.jsx(n.code,{children:`onServerPrefetch`}),` để lấy dữ liệu trong quá trình SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<void>`}),` — Phương thức bất đồng bộ để buộc chạy lại yêu cầu. Hủy yêu cầu hiện tại (nếu có) và bắt đầu một yêu cầu mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): void`}),` — Dừng việc theo dõi các phụ thuộc phản ứng và đặt lại `,c.jsx(n.code,{children:`data`}),` thành `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abort(): void`}),` — Hủy yêu cầu HTTP hiện tại thông qua `,c.jsx(n.code,{children:`AbortController`}),` nội bộ, trong khi vẫn giữ lại dữ liệu đã tải trong `,c.jsx(n.code,{children:`data`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo-lười-lazy-initialization`,children:`Khởi tạo lười (Lazy Initialization)`}),`
`,c.jsxs(n.p,{children:[`Yêu cầu và cơ chế theo dõi thay đổi `,c.jsx(n.strong,{children:`không được bắt đầu`}),` ngay lập tức khi gọi `,c.jsx(n.code,{children:`useApiRef`}),`. Chúng chỉ được kích hoạt khi truy cập `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`item`}),` hoặc gọi `,c.jsx(n.code,{children:`init()`}),`. Điều này tối ưu hóa hiệu suất của các script setup.`]}),`
`,c.jsx(n.h2,{id:`nguồn-kích-hoạt-tải-lại-dùng-chung`,children:`Nguồn kích hoạt tải lại dùng chung`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setApiRefGlobalWatchSource(source)`}),` đăng ký thêm một ref hoặc computed một lần, trước khi khởi tạo yêu cầu. Trong trình duyệt, mỗi thay đổi của nguồn này sẽ tải lại `,c.jsx(n.code,{children:`useApiRef`}),`, kể cả khi `,c.jsx(n.code,{children:`reactivity: false`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Giá trị của nguồn không phải điều kiện thực thi: `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`undefined`}),` và các giá trị khác không chặn yêu cầu, khôi phục cache hay SSR. `,c.jsx(n.code,{children:`conditions`}),` cục bộ và `,c.jsx(n.code,{children:`path`}),` không rỗng của yêu cầu quyết định việc thực thi.`]}),`
`,c.jsxs(n.p,{children:[`Tên cũ `,c.jsx(n.code,{children:`setApiRefGlobalConditions`}),` được giữ lại để tương thích và được đánh dấu `,c.jsx(n.code,{children:`@deprecated`}),`. Hãy dùng `,c.jsx(n.code,{children:`setApiRefGlobalWatchSource`}),`.`]}),`
`,c.jsx(n.h2,{id:`ssr-server-side-rendering`,children:`SSR (Server-Side Rendering)`}),`
`,c.jsxs(n.p,{children:[`Để đảm bảo hoạt động chính xác ở phía máy chủ (SSR), phương thức `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`initSsr()`})}),` phải được sử dụng.`]}),`
`,c.jsxs(n.h3,{id:`phương-thức-initssr`,children:[`Phương thức `,c.jsx(n.code,{children:`initSsr()`})]}),`
`,c.jsxs(n.p,{children:[`Khi được gọi trong `,c.jsx(n.code,{children:`setup()`}),` của một component, nó đảm bảo dữ liệu được tải trên máy chủ trước khi render trang và được áp dụng ngay lập tức ở phía máy khách.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const { data, initSsr } = useApiRef('path/to/api')

// Gọi phương thức này để hỗ trợ SSR
initSsr()
`})}),`
`,c.jsxs(n.h3,{id:`tự-động-hóa-qua-asyncref`,children:[`Tự động hóa qua `,c.jsx(n.code,{children:`AsyncRef`})]}),`
`,c.jsxs(n.p,{children:[`Để tránh việc gọi `,c.jsx(n.code,{children:`initSsr()`}),` thủ công, bạn có thể sử dụng phiên bản bất đồng bộ — `,c.jsx(n.a,{href:`./useApiAsyncRef.vi.mdx`,children:c.jsx(n.strong,{children:c.jsx(n.code,{children:`useApiAsyncRef`})})}),`. Nó tự động gọi `,c.jsx(n.code,{children:`initSsr()`}),` khi được tạo.`]}),`
`,c.jsx(n.h2,{id:`đối-tượng-apioptions`,children:`Đối tượng ApiOptions`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiOptions`}),` — có thể nhận một chuỗi tên `,c.jsx(n.code,{children:`method`}),` (ví dụ: `,c.jsx(n.code,{children:`'GET'`}),`) hoặc một đối tượng kiểu `,c.jsx(n.code,{children:`ApiFetch`}),`. Các trường của đối tượng `,c.jsx(n.code,{children:`ApiFetch`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path?: string`}),` — đường dẫn đến endpoint script tương đối so với URL cơ bản (ví dụ: `,c.jsx(n.code,{children:`'users/list'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull?: string`}),` — URL đầy đủ của yêu cầu. Nếu được chỉ định, sẽ bỏ qua `,c.jsx(n.code,{children:`api`}),` và `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: boolean`}),` — có thêm URL cơ bản trước `,c.jsx(n.code,{children:`path`}),` hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: ApiMethod`}),` — phương thức HTTP (`,c.jsx(n.code,{children:`'GET'`}),`, `,c.jsx(n.code,{children:`'POST'`}),`, `,c.jsx(n.code,{children:`'PUT'`}),`, `,c.jsx(n.code,{children:`'DELETE'`}),`). Mặc định: `,c.jsx(n.code,{children:`'GET'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request?: FormData | Record<string, any> | string`}),` — thân yêu cầu (cho POST/PUT) hoặc các tham số truy vấn (cho GET). Được truyền dưới dạng JSON hoặc `,c.jsx(n.code,{children:`FormData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string> | null`}),` — các tiêu đề yêu cầu bổ sung. `,c.jsx(n.code,{children:`null`}),` — vô hiệu hóa tất cả các tiêu đề.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — giá trị `,c.jsx(n.code,{children:`Content-Type`}),`. Mặc định: `,c.jsx(n.code,{children:`'application/json;charset=UTF-8'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`auth?: boolean`}),` — có thêm các tiêu đề xác thực hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toData?: boolean`}),` — nếu `,c.jsx(n.code,{children:`true`}),`, tự động giải nén `,c.jsx(n.code,{children:`data`}),` từ vỏ bọc `,c.jsx(n.code,{children:`{ data: ... }`}),`. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hideError?: boolean`}),` — ngăn chặn việc xuất lỗi ra `,c.jsx(n.code,{children:`console.error`}),` khi thất bại. Mặc định: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalPreparation?: boolean`}),` — có chạy hook toàn cục `,c.jsx(n.code,{children:`setPreparation`}),` trước yêu cầu này hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`globalEnd?: boolean`}),` — có chạy hook toàn cục `,c.jsx(n.code,{children:`setEnd`}),` sau phản hồi hay không. Mặc định: `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`queryReturn?: (query: Response) => Promise<any>`}),` — trình xử lý phản hồi thay vì đọc JSON tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: RequestInit`}),` — các tùy chọn bổ sung cho `,c.jsx(n.code,{children:`fetch()`}),` gốc (CORS, chế độ cache, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — bộ điều khiển để hủy yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`retry?: number`}),` — số lần thử lại khi thất bại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed, ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};