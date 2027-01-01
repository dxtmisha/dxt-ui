import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/2. Hook làm việc với API`}),`
`,c.jsx(t.h1,{id:`hook-làm-việc-với-api`,children:`Hook làm việc với API`}),`
`,c.jsxs(t.p,{children:[`Một tập hợp các công cụ để tương tác hiệu quả với backend, được tích hợp hoàn toàn với `,c.jsx(t.strong,{children:`Vue 3 (Composition API)`}),`.`]}),`
`,c.jsx(t.h2,{id:`đặc-điểm`,children:`Đặc điểm`}),`
`,c.jsxs(t.p,{children:[`Nhiệm vụ chính của các công cụ này là tự động hóa các tác vụ thông thường: theo dõi trạng thái tải (`,c.jsx(t.code,{children:`loading`}),`), xử lý lỗi và đồng bộ hóa dữ liệu giữa các phần khác nhau của giao diện. Tất cả các hook đều hỗ trợ các tham số phản hồi, cho phép tạo ra các yêu cầu động tự động cập nhật khi các bộ lọc đầu vào hoặc đường dẫn thay đổi.`]}),`
`,c.jsx(t.h2,{id:`các-công-cụ-hiện-có`,children:`Các công cụ hiện có`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiRef`}),` — Truy xuất dữ liệu phản hồi (GET) với tính năng tự động chạy và lưu trữ trong `,c.jsx(t.code,{children:`ref`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiAsyncRef`}),` — Phiên bản bất đồng bộ của `,c.jsx(t.code,{children:`useApiRef`}),` để khởi tạo ngay lập tức (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiRequest`}),` — Hook cơ bản để thực hiện thủ công bất kỳ yêu cầu HTTP nào (trả về phương thức `,c.jsx(t.code,{children:`send`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiPost / Put / Delete`}),` — Các lớp vỏ chuyên dụng cho các thay đổi (tạo, cập nhật, xóa).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiManagementRef`}),` — Bộ điều phối toàn diện, kết hợp các yêu cầu GET, tìm kiếm, định dạng và thay đổi thành một chu kỳ duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useApiManagementAsyncRef`}),` — Bộ điều phối bất đồng bộ để khởi tạo ngay lập tức (SSR).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-làm-việc-với-chúng`,children:`Cách làm việc với chúng`}),`
`,c.jsxs(t.p,{children:[`Để hiển thị dữ liệu đơn giản, chỉ cần sử dụng `,c.jsx(t.code,{children:`useApiRef`}),`. Bạn không cần phải gọi hàm tải một cách thủ công — yêu cầu sẽ tự động được thực hiện ngay khi bạn truy cập vào thuộc tính `,c.jsx(t.code,{children:`data`}),`. Nếu đường dẫn API là một tham chiếu phản hồi (ref), hook sẽ tự theo dõi sự thay đổi của nó và tải dữ liệu mới.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiRef } from '@dxtmisha/functional'

// Dữ liệu sẽ tự động tải khi truy cập vào data
const { data, loading } = useApiRef('api/profile')
`})}),`
`,c.jsxs(t.p,{children:[`Nếu bạn cần thực hiện một hành động dựa trên sự kiện (ví dụ: lưu biểu mẫu), các hook thay đổi (mutation) sẽ được sử dụng. Chúng trả về một phương thức `,c.jsx(t.code,{children:`send`}),` có thể được gọi trong trình xử lý sự kiện và một cờ `,c.jsx(t.code,{children:`loading`}),` để chặn các nút bấm.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useApiPost } from '@dxtmisha/functional'

const { send, loading } = useApiPost({ path: 'api/save' })

const onSave = async () => {
  await send({ data: { name: 'Dxt' } })
}
`})}),`
`,c.jsx(t.h2,{id:`useapimanagementref`,children:`useApiManagementRef`}),`
`,c.jsxs(t.p,{children:[`Cách tiếp cận mạnh mẽ nhất là sử dụng `,c.jsx(t.code,{children:`useApiManagementRef`}),`. Đây là một trung tâm hoàn chỉnh để quản lý dữ liệu trong các giao diện phức tạp (ví dụ: trong bảng). Nó liên kết yêu cầu GET với các thay đổi: ngay khi bạn thực hiện thành công `,c.jsx(t.code,{children:`sendDelete`}),` hoặc `,c.jsx(t.code,{children:`sendPost`}),`, bộ điều phối sẽ tự gọi `,c.jsx(t.code,{children:`reset()`}),` cho danh sách chính và dữ liệu trên màn hình sẽ tự động cập nhật.`]}),`
`,c.jsx(t.h3,{id:`các-khả-năng-chính`,children:`Các khả năng chính:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động hóa`}),`: Đồng bộ hóa hoàn toàn giữa việc đọc và thay đổi dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp`}),`: Bao gồm chức năng tìm kiếm (`,c.jsx(t.code,{children:`useSearchRef`}),`) và định dạng (`,c.jsx(t.code,{children:`useFormattersRef`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Skeleton`}),`: Hỗ trợ các trình giữ chỗ (placeholder) trong quá trình tải để ngăn chặn thay đổi bố cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Linh hoạt`}),`: Cấu hình các đường dẫn và chuyển đổi riêng lẻ cho từng loại yêu cầu (GET, POST, PUT, DELETE).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useApiManagementRef } from '@dxtmisha/functional'

const search = ref('')
const { 
  list, 
  sendPost, 
  sendDelete 
} = useApiManagementRef(
  { path: 'api/items' },      // Theo dõi GET
  undefined,                  // Bộ định dạng
  { columns: ['name'], value: search }, // Tìm kiếm trực tiếp
  { path: 'api/items/add' },  // Cấu hình POST
  undefined,
  { path: 'api/items/delete' } // Cấu hình DELETE
)

// Sau khi gọi sendDelete(), danh sách chính 'list' sẽ TỰ ĐỘNG cập nhật!
`})}),`
`,c.jsx(t.h2,{id:`xử-lý-lỗi`,children:`Xử lý lỗi`}),`
`,c.jsx(t.p,{children:`Các hook API sử dụng hệ thống quản lý lỗi dựa trên hợp đồng. Thay vì xử lý thủ công từng trạng thái phản hồi trong các component, bạn xác định một "cơ sở" các lỗi dự kiến và để hệ thống tự động giải quyết chúng.`}),`
`,c.jsx(t.h3,{id:`quy-trình-làm-việc`,children:`Quy trình làm việc:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xác định Hợp đồng (`,c.jsx(t.code,{children:`errorContract`}),`)`]}),`: Bạn truyền một danh sách các mẫu lỗi tiềm năng (một hợp đồng) cho hook. Điều này đóng vai trò như một cơ sở dữ liệu về các lỗi bạn muốn xử lý cụ thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`So khớp tự động`}),`: Khi một yêu cầu thất bại (trạng thái ≥ 400), hệ thống sẽ so sánh phản hồi với hợp đồng của bạn. Nó khớp dựa trên:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái HTTP`}),`: ví dụ: `,c.jsx(t.code,{children:`404`}),` hoặc `,c.jsx(t.code,{children:`500`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mã lỗi`}),`: Một mã chuỗi cụ thể được trích xuất từ thân phản hồi JSON (ví dụ: `,c.jsx(t.code,{children:`'USER_NOT_FOUND'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mẫu URL`}),`: Các endpoint cụ thể hoặc các mẫu (RegExp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực tùy chỉnh`}),`: Một hàm trả về `,c.jsx(t.code,{children:`true`}),` nếu phản hồi khớp với lỗi.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết dữ liệu`}),`: Nếu tìm thấy sự phù hợp, hệ thống sẽ điền vào thuộc tính reactive `,c.jsx(t.code,{children:`errorItem`}),` các dữ liệu có cấu trúc, bao gồm thông báo đã được bản địa hóa và mã lỗi đã được giải quyết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Triển khai UI`}),`: Trong component của mình, bạn chỉ cần sử dụng `,c.jsx(t.code,{children:`errorItem`}),` để hiển thị thông báo hoặc chuyển đổi trạng thái UI, tin tưởng rằng logic so khớp lỗi đã được xử lý tập trung.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Hệ thống này đảm bảo rằng các component của bạn luôn sạch sẽ và tập trung vào logic hiển thị, trong khi việc nhận diện lỗi vẫn mang tính khai báo và có thể tái sử dụng.`}),`
`,c.jsx(t.h2,{id:`server-side-rendering-ssr`,children:`Server-Side Rendering (SSR)`}),`
`,c.jsxs(t.p,{children:[`Tất cả các hook API được thiết kế với sự hỗ trợ cho `,c.jsx(t.strong,{children:`Server-Side Rendering (SSR)`}),`. Để đảm bảo dữ liệu được lấy trước trên máy chủ trước khi trang được gửi đến máy khách, bạn có hai lựa chọn:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phiên bản bất đồng bộ`}),`: Sử dụng `,c.jsx(t.code,{children:`useApiAsyncRef`}),` hoặc `,c.jsx(t.code,{children:`useApiManagementAsyncRef`}),`. Các hook này tự động gọi `,c.jsx(t.code,{children:`initSsr()`}),` khi được tạo, đảm bảo yêu cầu được thực thi trong quá trình render phía máy chủ.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Gọi `,c.jsx(t.code,{children:`initSsr()`}),` thủ công`]}),`: Đối với các hook tiêu chuẩn (như `,c.jsx(t.code,{children:`useApiRef`}),`), bạn phải gọi phương thức `,c.jsx(t.code,{children:`.initSsr()`}),` một cách rõ ràng bên trong khối `,c.jsx(t.code,{children:`setup()`}),` của component.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Điều này giúp ngăn chặn hiện tượng "nhấp nháy nội dung" (khi người dùng thấy trạng thái trống hoặc skeleton trước khi dữ liệu được tải ở máy khách) và cải thiện SEO bằng cách cung cấp HTML đã có đầy đủ dữ liệu từ máy chủ.`}),`
`,c.jsx(t.p,{children:`Kiến trúc này cho phép bạn mô tả logic làm việc với dữ liệu một cách khai báo, tập trung vào cấu hình yêu cầu thay vì quản lý thủ công các trạng thái tải và cập nhật danh sách.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};