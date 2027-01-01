import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/StorageCallback - Storage Callbacks`}),`
`,c.jsx(t.h1,{id:`lớp-storagecallback`,children:`Lớp StorageCallback`}),`
`,c.jsx(t.p,{children:`Một lớp tiện ích để quản lý các nhóm hàm callback liên kết với các khóa lưu trữ cụ thể. Nó cho phép nhiều thành phần hoặc chức năng phản hồi các thay đổi hoặc kích hoạt lưu trữ một cách phối hợp, bất đồng bộ.`}),`
`,c.jsx(t.h2,{id:`các-đặc-điểm-chính`,children:`Các đặc điểm chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Các thực thể có tên`}),` — thực hiện mô hình singleton, trong đó các thực thể được truy xuất theo tên và nhóm, đảm bảo rằng các phần khác nhau của ứng dụng chia sẻ cùng một danh sách callback cho cùng một tài nguyên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tách theo nhóm`}),` — cho phép tách biệt các danh sách callback theo nhóm (ví dụ: 'main', 'global', 'local'), ngăn chặn xung đột tên giữa các mô-đun khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thực thi bất đồng bộ`}),` — hỗ trợ các callback dựa trên `,c.jsx(t.code,{children:`Promise`}),` và thực thi chúng theo trình tự trong quá trình `,c.jsx(t.code,{children:`run`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi trạng thái tải`}),` — cung cấp cờ `,c.jsx(t.code,{children:`loading`}),` có sẵn, được quản lý tự động trong giai đoạn thực thi callback.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm tạo `,c.jsx(t.code,{children:`StorageCallback(name, group)`}),` hoặc sử dụng phương thức tĩnh `,c.jsx(t.code,{children:`getInstance(name, group)`}),`.`]}),`
`,c.jsx(t.h3,{id:`các-ràng-buộc-generic`,children:`Các ràng buộc Generic`}),`
`,c.jsx(t.p,{children:`Để đảm bảo kiểu dữ liệu nghiêm ngặt, lớp hỗ trợ các generic sau:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T = unknown`}),` — Kiểu dữ liệu được truyền cho các callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Callback = (value: T) => void | Promise<void>`}),` — Cấu trúc hàm callback.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — định danh duy nhất cho mục nhập lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = 'main'`}),` — phân loại tùy chọn để ngăn chặn xung đột tên.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StorageCallback } from '@dxtmisha/functional-basic'

// 1. Khởi tạo đơn giản (nhóm mặc định là 'main')
const storage = new StorageCallback('user-data')

// 2. Sử dụng phương thức tĩnh getInstance
const sharedStorage = StorageCallback.getInstance('settings', 'global')

// 3. Sử dụng generic để kiểm soát kiểu dữ liệu
const numberStorage = new StorageCallback<number>('counter')
numberStorage.addCallback((value) => console.log(value + 1))
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — trả về tên của thực thể lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLoading(): boolean`}),` — trả về trạng thái tải hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLoading(): boolean`}),` — trả về trạng thái tải hiện tại (tương tự `,c.jsx(t.code,{children:`isLoading`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: Callback, isOnce?: boolean): this`}),` — thêm một đăng ký mới. Với `,c.jsx(t.code,{children:`isOnce: true`}),`, đăng ký được tiêu thụ trước lần gọi đầu tiên, kể cả khi các lệnh `,c.jsx(t.code,{children:`run()`}),` chồng lấn hoặc lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: Callback): this`}),` — xóa một callback cụ thể khỏi danh sách.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điều-khiển-control`,children:`Điều khiển (Control)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation(): this`}),` — chuẩn bị trạng thái trước khi thực thi (đặt `,c.jsx(t.code,{children:`loading`}),` thành `,c.jsx(t.code,{children:`true`}),`). Được sử dụng thủ công khi bắt đầu các hoạt động bất đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`run(value: T): Promise<this>`}),` — thực thi một snapshot callback theo trình tự với giá trị được cung cấp. Đặt `,c.jsx(t.code,{children:`loading`}),` về `,c.jsx(t.code,{children:`false`}),` sau khi xử lý.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Mỗi đăng ký một lần được tiêu thụ riêng: đăng ký mới của cùng hàm và đăng ký thường xuyên của hàm đó vẫn được giữ. Callback được thêm trong `,c.jsx(t.code,{children:`run()`}),` sẽ nằm trong snapshot tiếp theo. `,c.jsx(t.code,{children:`removeCallback()`}),` xóa mọi đăng ký của hàm đã cho. Thực thi tuần tự trong một `,c.jsx(t.code,{children:`run()`}),`; các lần chạy riêng có thể chồng lấn. `,c.jsx(t.code,{children:`loading`}),` được đặt thủ công qua `,c.jsx(t.code,{children:`preparation()`}),` và đặt lại sau khi mỗi `,c.jsx(t.code,{children:`run()`}),` hoàn tất.`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.h3,{id:`quản-lý-trạng-thái-tải-thủ-công`,children:`Quản lý trạng thái tải thủ công`}),`
`,c.jsxs(t.p,{children:[`Khi dữ liệu được lấy bất đồng bộ từ nguồn bên ngoài (ví dụ: Figma storage), bạn có thể quản lý trạng thái `,c.jsx(t.code,{children:`loading`}),` thủ công để điều phối nhiều yêu cầu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storage = new StorageCallback('figma-data')

// 1. Kiểm tra nếu không phải đang tải
if (!storage.isLoading()) {
  // 2. Thiết lập trạng thái đang tải
  storage.preparation()
  
  // 3. Yêu cầu dữ liệu
  fetchFromFigma((data) => {
    // 4. Thực thi callback (run sẽ đưa loading về false)
    storage.run(data)
  })
}
`})}),`
`,c.jsx(t.h3,{id:`callback-một-lần`,children:`Callback một lần`}),`
`,c.jsxs(t.p,{children:[`Nếu bạn chỉ cần một hàm kích hoạt một lần (ví dụ: để nạp dữ liệu ban đầu), hãy sử dụng cờ `,c.jsx(t.code,{children:`isOnce`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storage = new StorageCallback('initial-data')

storage.addCallback((data) => {
  console.log('Đã thực thi một lần:', data)
}, true)

await storage.run('update 1') // 'Đã thực thi một lần: update 1'
await storage.run('update 2') // (không có đầu ra, callback đã bị xóa)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};