import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/StorageCallback - Storage Callbacks`}),`
`,c.jsx(n.h1,{id:`lớp-storagecallback`,children:`Lớp StorageCallback`}),`
`,c.jsx(n.p,{children:`Một lớp tiện ích để quản lý các nhóm hàm callback liên kết với các khóa lưu trữ cụ thể. Nó cho phép nhiều thành phần hoặc chức năng phản hồi các thay đổi hoặc kích hoạt lưu trữ một cách phối hợp, bất đồng bộ.`}),`
`,c.jsx(n.h2,{id:`các-đặc-điểm-chính`,children:`Các đặc điểm chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Các thực thể có tên`}),` — thực hiện mô hình singleton, trong đó các thực thể được truy xuất theo tên và nhóm, đảm bảo rằng các phần khác nhau của ứng dụng chia sẻ cùng một danh sách callback cho cùng một tài nguyên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tách theo nhóm`}),` — cho phép tách biệt các danh sách callback theo nhóm (ví dụ: 'main', 'global', 'local'), ngăn chặn xung đột tên giữa các mô-đun khác nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thực thi bất đồng bộ`}),` — hỗ trợ các callback dựa trên `,c.jsx(n.code,{children:`Promise`}),` và thực thi chúng theo trình tự trong quá trình `,c.jsx(n.code,{children:`run`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Theo dõi trạng thái tải`}),` — cung cấp cờ `,c.jsx(n.code,{children:`loading`}),` có sẵn, được quản lý tự động trong giai đoạn thực thi callback.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm tạo `,c.jsx(n.code,{children:`StorageCallback(name, group)`}),` hoặc sử dụng phương thức tĩnh `,c.jsx(n.code,{children:`getInstance(name, group)`}),`.`]}),`
`,c.jsx(n.h3,{id:`các-ràng-buộc-generic`,children:`Các ràng buộc Generic`}),`
`,c.jsx(n.p,{children:`Để đảm bảo kiểu dữ liệu nghiêm ngặt, lớp hỗ trợ các generic sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T = unknown`}),` — Kiểu dữ liệu được truyền cho các callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Callback = (value: T) => void | Promise<void>`}),` — Cấu trúc hàm callback.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — định danh duy nhất cho mục nhập lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = 'main'`}),` — phân loại tùy chọn để ngăn chặn xung đột tên.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StorageCallback } from '@dxtmisha/functional-basic'

// 1. Khởi tạo đơn giản (nhóm mặc định là 'main')
const storage = new StorageCallback('user-data')

// 2. Sử dụng phương thức tĩnh getInstance
const sharedStorage = StorageCallback.getInstance('settings', 'global')

// 3. Sử dụng generic để kiểm soát kiểu dữ liệu
const numberStorage = new StorageCallback<number>('counter')
numberStorage.addCallback((value) => console.log(value + 1))
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — trả về tên của thực thể lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLoading(): boolean`}),` — trả về trạng thái tải hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLoading(): boolean`}),` — trả về trạng thái tải hiện tại (tương tự `,c.jsx(n.code,{children:`isLoading`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: Callback, isOnce?: boolean): this`}),` — thêm một đăng ký mới. Với `,c.jsx(n.code,{children:`isOnce: true`}),`, đăng ký được tiêu thụ trước lần gọi đầu tiên, kể cả khi các lệnh `,c.jsx(n.code,{children:`run()`}),` chồng lấn hoặc lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: Callback): this`}),` — xóa một callback cụ thể khỏi danh sách.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-khiển-control`,children:`Điều khiển (Control)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation(): this`}),` — chuẩn bị trạng thái trước khi thực thi (đặt `,c.jsx(n.code,{children:`loading`}),` thành `,c.jsx(n.code,{children:`true`}),`). Được sử dụng thủ công khi bắt đầu các hoạt động bất đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`run(value: T): Promise<this>`}),` — thực thi một snapshot callback theo trình tự với giá trị được cung cấp. Đặt `,c.jsx(n.code,{children:`loading`}),` về `,c.jsx(n.code,{children:`false`}),` sau khi xử lý.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Mỗi đăng ký một lần được tiêu thụ riêng: đăng ký mới của cùng hàm và đăng ký thường xuyên của hàm đó vẫn được giữ. Callback được thêm trong `,c.jsx(n.code,{children:`run()`}),` sẽ nằm trong snapshot tiếp theo. `,c.jsx(n.code,{children:`removeCallback()`}),` xóa mọi đăng ký của hàm đã cho. Thực thi tuần tự trong một `,c.jsx(n.code,{children:`run()`}),`; các lần chạy riêng có thể chồng lấn. `,c.jsx(n.code,{children:`loading`}),` được đặt thủ công qua `,c.jsx(n.code,{children:`preparation()`}),` và đặt lại sau khi mỗi `,c.jsx(n.code,{children:`run()`}),` hoàn tất.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.h3,{id:`quản-lý-trạng-thái-tải-thủ-công`,children:`Quản lý trạng thái tải thủ công`}),`
`,c.jsxs(n.p,{children:[`Khi dữ liệu được lấy bất đồng bộ từ nguồn bên ngoài (ví dụ: Figma storage), bạn có thể quản lý trạng thái `,c.jsx(n.code,{children:`loading`}),` thủ công để điều phối nhiều yêu cầu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storage = new StorageCallback('figma-data')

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
`,c.jsx(n.h3,{id:`callback-một-lần`,children:`Callback một lần`}),`
`,c.jsxs(n.p,{children:[`Nếu bạn chỉ cần một hàm kích hoạt một lần (ví dụ: để nạp dữ liệu ban đầu), hãy sử dụng cờ `,c.jsx(n.code,{children:`isOnce`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storage = new StorageCallback('initial-data')

storage.addCallback((data) => {
  console.log('Đã thực thi một lần:', data)
}, true)

await storage.run('update 1') // 'Đã thực thi một lần: update 1'
await storage.run('update 2') // (không có đầu ra, callback đã bị xóa)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};