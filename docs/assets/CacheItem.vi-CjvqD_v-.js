import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/CacheItem - Quản lý Bộ nhớ đệm Nâng cao`}),`
`,c.jsx(t.h1,{id:`lớp-cacheitem`,children:`Lớp CacheItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Đã lỗi thời`}),` — Lớp này đã lỗi thời và không nên được sử dụng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hệ thống cốt lõi quản lý từng mục lưu trữ bộ nhớ đệm (cache) riêng biệt. Trong khi `,c.jsx(t.code,{children:`Cache`}),` và `,c.jsx(t.code,{children:`CacheStatic`}),` cung cấp các giao diện công khai để truy xuất dữ liệu cache trong toàn bộ ứng dụng, thì lớp `,c.jsx(t.code,{children:`CacheItem`}),` đảm nhận việc quản lý an toàn vòng đời, lưu trữ và các quy tắc vô hiệu hóa (invalidation) cho từng giá trị cụ thể.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CacheItem`}),` là một `,c.jsx(t.strong,{children:`lớp phụ trợ`}),`, được thiết kế để quản lý nội bộ các mục lưu trữ bộ nhớ đệm riêng lẻ. Trong hầu hết các trường hợp, bạn nên tương tác với bộ nhớ đệm thông qua các lớp `,c.jsx(t.code,{children:`Cache`}),` hoặc `,c.jsx(t.code,{children:`CacheStatic`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi phụ thuộc`}),` — duy trì các mảng so sánh để xác định xem giá trị được lưu trong bộ nhớ đệm có còn hiệu lực hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính toán lười (Lazy Evaluation)`}),` — đảm bảo rằng hàm callback (vốn có thể tốn kém tài nguyên) chỉ chạy khi các thành phần phụ thuộc thực sự thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ lịch sử`}),` — giữ lại tham chiếu đến giá trị đã lưu trước đó (`,c.jsx(t.code,{children:`getCacheOld`}),`) ngay cả khi quá trình tính toán lại đã diễn ra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Async`}),` — xử lý tự nhiên cả việc nạp dữ liệu đồng bộ (`,c.jsx(t.code,{children:`getCache`}),`) và bất đồng bộ dựa trên `,c.jsx(t.code,{children:`Promise`}),` (`,c.jsx(t.code,{children:`getCacheAsync`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vô hiệu hóa nghiêm ngặt`}),` — so sánh nông các phần tử của mảng phụ thuộc; đối tượng được so sánh theo tham chiếu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Là một thành phần phụ trợ, `,c.jsx(t.code,{children:`CacheItem`}),` thường được khởi tạo bởi các trình quản lý cấp cao hơn. Tuy nhiên, nó có thể được tạo thủ công nếu yêu cầu logic lưu trữ bộ nhớ đệm riêng biệt và tùy chỉnh.`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsx(t.p,{children:`Lớp hỗ trợ generic sau để đảm bảo kiểm soát kiểu dữ liệu nghiêm ngặt cho giá trị được lưu:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T`}),` — Kiểu dữ liệu của giá trị được lưu trong bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — một hàm sẽ tạo hoặc lấy dữ liệu cho bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CacheItem } from '@dxtmisha/functional-basic'

// 1. Khởi tạo với một hàm truy xuất dữ liệu
const userCache = new CacheItem(() => fetchUserData())

// 2. Sử dụng generic để kiểm soát kiểu dữ liệu nghiêm ngặt
const numberCache = new CacheItem<number>(() => Math.random())
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-bộ-nhớ-đệm`,children:`Truy cập Bộ nhớ đệm`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCache(comparison?: unknown[]): T`}),` — Lấy giá trị từ bộ nhớ đệm. Nếu các thành phần phụ thuộc trong mảng `,c.jsx(t.code,{children:`comparison`}),` thay đổi, nó sẽ kích hoạt tính toán lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCacheAsync(comparison?: unknown[]): Promise<T>`}),` — Phiên bản bất đồng bộ của `,c.jsx(t.code,{children:`getCache`}),`. Trả về một Promise giải quyết thành dữ liệu đã lưu hoặc dữ liệu mới được lấy về.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Các lời gọi đồng thời có cùng phụ thuộc với tác vụ đang chờ sẽ dùng chung một lần tính toán. Khi một lần tính toán có phụ thuộc khác bắt đầu, chỉ lần tính toán mới nhất được cập nhật cache chung. Các lời gọi trước đó vẫn nhận kết quả của tác vụ tương ứng.`}),`
`,c.jsxs(t.p,{children:[`Giá trị, phụ thuộc và lịch sử chỉ được cập nhật sau khi tính toán thành công. Sau ngoại lệ hoặc Promise bị từ chối, có thể gọi lại với cùng phụ thuộc để thử lại; giá trị thành công gần nhất vẫn được giữ nguyên. Dùng `,c.jsx(t.code,{children:`getCacheAsync`}),` cho callback trả về Promise.`]}),`
`,c.jsx(t.h3,{id:`lịch-sử`,children:`Lịch sử`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCacheOld(): T | undefined`}),` — Trả về giá trị đã lưu ngay trước lần cập nhật thành công cuối cùng. Các lần tính toán thất bại hoặc bị thay thế không làm thay đổi lịch sử.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-hàm-tính-toán`,children:`Cập nhật hàm tính toán`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback: () => T): this`}),` — Đặt hàm cho những lần tính toán tiếp theo và trả về đối tượng hiện tại. Lời gọi này không vô hiệu hóa cache, không tính toán giá trị và không thay đổi tác vụ đã bắt đầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`vô-hiệu-hóa-dựa-trên-phụ-thuộc`,children:`Vô hiệu hóa dựa trên phụ thuộc`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`let count = 0
const counterCache = new CacheItem(() => ++count)

// Gọi lần đầu: tính toán và lưu cache giá trị 1
counterCache.getCache([10]) // trả về 1

// Gọi lần hai: các thành phần phụ thuộc khớp với [10], trả về giá trị 1 đã lưu
counterCache.getCache([10]) // trả về 1

// Gọi lần ba: các thành phần phụ thuộc thay đổi thành [20], tính toán và lưu cache giá trị 2
counterCache.getCache([20]) // trả về 2

// Kiểm tra lịch sử:
console.log(counterCache.getCacheOld()) // trả về 1
`})}),`
`,c.jsx(t.h3,{id:`cấu-hình-cache-cho-api-async`,children:`Cấu hình Cache cho API Async`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const apiCache = new CacheItem(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Lấy dữ liệu từ mạng cho yêu cầu 'v1' đầu tiên
const data1 = await apiCache.getCacheAsync(['v1'])

// Trả về từ bộ nhớ đệm ngay lập tức cho các yêu cầu 'v1' tiếp theo
const data2 = await apiCache.getCacheAsync(['v1'])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};