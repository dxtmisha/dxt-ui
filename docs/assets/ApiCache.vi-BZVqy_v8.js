import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiCache - Bộ nhớ đệm phản hồi API`}),`
`,c.jsx(t.h1,{id:`lớp-apicache`,children:`Lớp ApiCache`}),`
`,c.jsx(t.p,{children:`Một lớp để lưu bộ nhớ đệm (caching) cho các phản hồi API. Nó cho phép lưu trữ kết quả truy vấn trong bộ nhớ hoặc kho lưu trữ bên ngoài, ngăn chặn các cuộc gọi mạng dư thừa trong một khoảng thời gian cụ thể. Trong phiên bản hiện tại, việc lưu bộ nhớ đệm chỉ hoạt động ở phía máy chủ (SSR) để tăng tốc độ hiển thị và giảm tải API trong quá trình xử lý nhiều yêu cầu đồng thời.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiCache`}),` là một `,c.jsx(t.strong,{children:`lớp bổ trợ`}),`, được thiết kế để quản lý bộ nhớ đệm ở cấp độ thấp. Trong hầu hết các trường hợp, bạn nên tương tác với việc lưu bộ nhớ đệm thông qua tham số `,c.jsx(t.code,{children:`cache`}),` trong `,c.jsx(t.code,{children:`ApiInstance`}),` hoặc đối tượng `,c.jsx(t.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý khóa tự động`}),` — tạo các khóa cache duy nhất dựa trên các tham số yêu cầu (đường dẫn, phương thức, thân yêu cầu, v.v.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`TTL linh hoạt (Time To Live)`}),` — cho phép thiết lập thời gian lưu trữ cho từng yêu cầu riêng lẻ hoặc sử dụng mặc định (24 giờ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tối ưu hóa SSR`}),` — ngăn chặn các cuộc gọi API không cần thiết trong môi trường Node.js. Chế độ này mặc định bị tắt trong trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ Bộ lắng nghe (Listener)`}),` — khả năng kết nối kho lưu trữ bên ngoài (ví dụ: Redis, Nitro Storage) thông qua các hàm callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp chạy ngầm`}),` — tự động xóa các mục đã hết hạn khi truy cập bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(t.p,{children:`Các phương thức để quản lý các mục lưu trữ trong cache.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(key: string): Promise<T | undefined>`}),` — Lấy một giá trị từ cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByFetch<T>(fetch: ApiFetch): Promise<T | undefined>`}),` — Lấy một giá trị sử dụng các tùy chọn yêu cầu làm nguồn tạo khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(key: string, value: T, age?: number): Promise<void>`}),` — Lưu một giá trị vào cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByFetch<T>(fetch: ApiFetch, value: T): Promise<void>`}),` — Lưu một giá trị dựa trên các tùy chọn yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key: string): Promise<void>`}),` — Xóa một mục cache thủ công.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(getListener, setListener, removeListener, cacheStepAgeClearOld?): void`}),` — Cấu hình cache với các listener của bộ lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Xóa các mục trong bộ nhớ RAM và ngắt kết nối các listener.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h4,{id:`apicacheitemt`,children:c.jsx(t.code,{children:`ApiCacheItem<T>`})}),`
`,c.jsx(t.p,{children:`Cấu trúc của một bản ghi trong bộ nhớ đệm.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Dữ liệu được lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — TTL tính bằng giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheAge: number`}),` — Dấu thời gian (ms) khi bản ghi được tạo.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`apicachelist`,children:c.jsx(t.code,{children:`ApiCacheList`})}),`
`,c.jsx(t.p,{children:`Từ điển nội bộ dành cho việc lưu trữ dự phòng trong bộ nhớ RAM.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: ApiCacheItem`}),` — Các cặp khóa-giá trị của các mục được lưu vào bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo-và-kho-lưu-trữ-bên-ngoài`,children:`Khởi tạo và Kho lưu trữ bên ngoài`}),`
`,c.jsxs(t.p,{children:[`Theo mặc định, `,c.jsx(t.code,{children:`ApiCache`}),` lưu trữ các bản ghi trong RAM của tiến trình. Mặc dù cách này rất nhanh, nhưng nó có những hạn chế khi triển khai thực tế:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ hóa trong cụм (Cluster)`}),`: Trong thiết lập đa thực thể, bộ nhớ đệm không được chia sẻ giữa các tiến trình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi động lại tiến trình`}),`: Bộ nhớ sẽ bị xóa bất khi nào máy chủ khởi động lại hoặc có một "cold start" của các hàm serverless.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giới hạn bộ nhớ`}),`: Lưu trữ lượng lớn dữ liệu trong RAM có thể dẫnถึง việc tiêu thụ bộ nhớ quá mức.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Để giải quyết những vấn đề này, bạn phải khởi tạo `,c.jsx(t.code,{children:`ApiCache`}),` bằng phương thức `,c.jsx(t.code,{children:`init`}),`, cung cấp các bộ lắng nghe (listeners) đóng vai trò cầu nối với cơ chế lưu trữ bên ngoài.`]}),`
`,c.jsxs(t.p,{children:[`Nếu thao tác với kho lưu trữ bên ngoài thất bại hoặc ném ra lỗi, `,c.jsx(t.code,{children:`ApiCache`}),` sẽ báo tới `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`api`}),` / `,c.jsx(t.code,{children:`cacheSet`}),`, `,c.jsx(t.code,{children:`cacheGet`}),`, `,c.jsx(t.code,{children:`cacheRemove`}),`) và giữ giá trị trong bộ nhớ. Khi đọc, `,c.jsx(t.code,{children:`ApiCache`}),` dùng giá trị đó cho đến khi hết TTL, sau đó kiểm tra kho lưu trữ bên ngoài.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Quan trọng: Bạn phải gọi `,c.jsx(t.code,{children:`ApiCache.init()`}),` trong giai đoạn khởi tạo ứng dụng (trước yêu cầu API đầu tiên) để đảm bảo bộ nhớ đệm được cấu hình chính xác.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`nodejs-kho-lưu-trữ-tùy-chỉnh`,children:`Node.js (Kho lưu trữ tùy chỉnh)`}),`
`,c.jsx(t.p,{children:`Trong môi trường Node.js tiêu chuẩn, bạn có thể sử dụng các bộ lắng nghe để tương tác với một cơ sở dữ liệu tập trung hoặc một bộ nhớ đệm bền vững như Redis.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiCache } from '@dxtmisha/functional-basic'

// Cấu hình với các bộ lắng nghe lưu trữ
ApiCache.init(
  // 1. Lấy dữ liệu từ kho lưu trữ bên ngoài
  async (key) => await myExternalStorage.get(key),
  
  // 2. Lưu dữ liệu vào kho lưu trữ bên ngoài
  async (key, value) => {
    await myExternalStorage.put(key, value)
    return true // Trả về true để xác nhận đã lưu trữ bên ngoài thành công
  },
  
  // 3. Xóa dữ liệu khỏi kho lưu trữ bên ngoài
  async (key) => {
    await myExternalStorage.delete(key)
    return true
  },
  
  // 4. Tùy chọn: ngưỡng kích hoạt dọn dẹp chạy ngầm
  16384
)
`})}),`
`,c.jsx(t.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(t.p,{children:[`Trong Nuxt/Nitro, cách tiếp cận được khuyến nghị là sử dụng helper `,c.jsx(t.code,{children:`useStorage`}),` tích hợp sẵn bên trong một plugin máy chủ. Điều này cho phép bạn tận dụng Redis, FS, hoặc bất kỳ trình điều khiển lưu trữ nào khác được Nitro hỗ trợ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/api-cache.ts
import { ApiCache } from '@dxtmisha/functional-basic'

export default defineNitroPlugin(() => {
  const storage = useStorage('cache') // Nitro Cache region

  ApiCache.init(
    async (key) => await storage.getItem(key),
    async (key, value) => {
      await storage.setItem(key, value)
      return true
    },
    async (key) => {
      await storage.removeItem(key)
      return true
    }
  )
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};