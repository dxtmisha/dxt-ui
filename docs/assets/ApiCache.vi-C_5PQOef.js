import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/ApiCache - Bộ nhớ đệm phản hồi API`}),`
`,c.jsx(n.h1,{id:`lớp-apicache`,children:`Lớp ApiCache`}),`
`,c.jsx(n.p,{children:`Một lớp để lưu bộ nhớ đệm (caching) cho các phản hồi API. Nó cho phép lưu trữ kết quả truy vấn trong bộ nhớ hoặc kho lưu trữ bên ngoài, ngăn chặn các cuộc gọi mạng dư thừa trong một khoảng thời gian cụ thể. Trong phiên bản hiện tại, việc lưu bộ nhớ đệm chỉ hoạt động ở phía máy chủ (SSR) để tăng tốc độ hiển thị và giảm tải API trong quá trình xử lý nhiều yêu cầu đồng thời.`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ApiCache`}),` là một `,c.jsx(n.strong,{children:`lớp bổ trợ`}),`, được thiết kế để quản lý bộ nhớ đệm ở cấp độ thấp. Trong hầu hết các trường hợp, bạn nên tương tác với việc lưu bộ nhớ đệm thông qua tham số `,c.jsx(n.code,{children:`cache`}),` trong `,c.jsx(n.code,{children:`ApiInstance`}),` hoặc đối tượng `,c.jsx(n.code,{children:`Api`}),` toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý khóa tự động`}),` — tạo các khóa cache duy nhất dựa trên các tham số yêu cầu (đường dẫn, phương thức, thân yêu cầu, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`TTL linh hoạt (Time To Live)`}),` — cho phép thiết lập thời gian lưu trữ cho từng yêu cầu riêng lẻ hoặc sử dụng mặc định (24 giờ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa SSR`}),` — ngăn chặn các cuộc gọi API không cần thiết trong môi trường Node.js. Chế độ này mặc định bị tắt trong trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ Bộ lắng nghe (Listener)`}),` — khả năng kết nối kho lưu trữ bên ngoài (ví dụ: Redis, Nitro Storage) thông qua các hàm callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp chạy ngầm`}),` — tự động xóa các mục đã hết hạn khi truy cập bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsx(n.p,{children:`Các phương thức để quản lý các mục lưu trữ trong cache.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(key: string): Promise<T | undefined>`}),` — Lấy một giá trị từ cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByFetch<T>(fetch: ApiFetch): Promise<T | undefined>`}),` — Lấy một giá trị sử dụng các tùy chọn yêu cầu làm nguồn tạo khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(key: string, value: T, age?: number): Promise<void>`}),` — Lưu một giá trị vào cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByFetch<T>(fetch: ApiFetch, value: T): Promise<void>`}),` — Lưu một giá trị dựa trên các tùy chọn yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key: string): Promise<void>`}),` — Xóa một mục cache thủ công.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(getListener, setListener, removeListener, cacheStepAgeClearOld?): void`}),` — Cấu hình cache với các listener của bộ lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Xóa các mục trong bộ nhớ RAM và ngắt kết nối các listener.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`apicacheitemt`,children:c.jsx(n.code,{children:`ApiCacheItem<T>`})}),`
`,c.jsx(n.p,{children:`Cấu trúc của một bản ghi trong bộ nhớ đệm.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Dữ liệu được lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age?: number`}),` — TTL tính bằng giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheAge: number`}),` — Dấu thời gian (ms) khi bản ghi được tạo.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`apicachelist`,children:c.jsx(n.code,{children:`ApiCacheList`})}),`
`,c.jsx(n.p,{children:`Từ điển nội bộ dành cho việc lưu trữ dự phòng trong bộ nhớ RAM.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key: string]: ApiCacheItem`}),` — Các cặp khóa-giá trị của các mục được lưu vào bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo-và-kho-lưu-trữ-bên-ngoài`,children:`Khởi tạo và Kho lưu trữ bên ngoài`}),`
`,c.jsxs(n.p,{children:[`Theo mặc định, `,c.jsx(n.code,{children:`ApiCache`}),` lưu trữ các bản ghi trong RAM của tiến trình. Mặc dù cách này rất nhanh, nhưng nó có những hạn chế khi triển khai thực tế:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ hóa trong cụм (Cluster)`}),`: Trong thiết lập đa thực thể, bộ nhớ đệm không được chia sẻ giữa các tiến trình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi động lại tiến trình`}),`: Bộ nhớ sẽ bị xóa bất khi nào máy chủ khởi động lại hoặc có một "cold start" của các hàm serverless.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giới hạn bộ nhớ`}),`: Lưu trữ lượng lớn dữ liệu trong RAM có thể dẫnถึง việc tiêu thụ bộ nhớ quá mức.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Để giải quyết những vấn đề này, bạn phải khởi tạo `,c.jsx(n.code,{children:`ApiCache`}),` bằng phương thức `,c.jsx(n.code,{children:`init`}),`, cung cấp các bộ lắng nghe (listeners) đóng vai trò cầu nối với cơ chế lưu trữ bên ngoài.`]}),`
`,c.jsxs(n.p,{children:[`Nếu thao tác với kho lưu trữ bên ngoài thất bại hoặc ném ra lỗi, `,c.jsx(n.code,{children:`ApiCache`}),` sẽ báo tới `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`api`}),` / `,c.jsx(n.code,{children:`cacheSet`}),`, `,c.jsx(n.code,{children:`cacheGet`}),`, `,c.jsx(n.code,{children:`cacheRemove`}),`) và giữ giá trị trong bộ nhớ. Khi đọc, `,c.jsx(n.code,{children:`ApiCache`}),` dùng giá trị đó cho đến khi hết TTL, sau đó kiểm tra kho lưu trữ bên ngoài.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Quan trọng: Bạn phải gọi `,c.jsx(n.code,{children:`ApiCache.init()`}),` trong giai đoạn khởi tạo ứng dụng (trước yêu cầu API đầu tiên) để đảm bảo bộ nhớ đệm được cấu hình chính xác.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`nodejs-kho-lưu-trữ-tùy-chỉnh`,children:`Node.js (Kho lưu trữ tùy chỉnh)`}),`
`,c.jsx(n.p,{children:`Trong môi trường Node.js tiêu chuẩn, bạn có thể sử dụng các bộ lắng nghe để tương tác với một cơ sở dữ liệu tập trung hoặc một bộ nhớ đệm bền vững như Redis.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ApiCache } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(n.p,{children:[`Trong Nuxt/Nitro, cách tiếp cận được khuyến nghị là sử dụng helper `,c.jsx(n.code,{children:`useStorage`}),` tích hợp sẵn bên trong một plugin máy chủ. Điều này cho phép bạn tận dụng Redis, FS, hoặc bất kỳ trình điều khiển lưu trữ nào khác được Nitro hỗ trợ.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// server/plugins/api-cache.ts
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};