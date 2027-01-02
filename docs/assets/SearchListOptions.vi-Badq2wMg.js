import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListOptions - Quản lý Tùy chọn Danh sách Tìm kiếm`}),`
`,c.jsx(t.h1,{id:`lớp-searchlistoptions`,children:`Lớp SearchListOptions`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchListOptions`}),` chịu trách nhiệm quản lý và cung cấp quyền truy cập vào các tùy chọn cấu hình được sử dụng bởi hệ thống `,c.jsx(t.code,{children:`SearchList`}),`. Nó đảm bảo rằng các giá trị mặc định được sử dụng khi các tùy chọn cụ thể không được cung cấp.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cấu hình tập trung`}),` — cung cấp một điểm truy cập duy nhất cho tất cả các cài đặt liên quan đến tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý giá trị mặc định`}),` — tự động áp dụng các giá trị mặc định hợp lý (ví dụ: giới hạn, độ trễ) nếu chúng thiếu trong các tùy chọn được cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện Fluent`}),` — hỗ trợ chuỗi lệnh (method chaining) để thiết lập các tùy chọn mới.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`SearchListOptions(options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — một đối tượng chứa cấu hình tìm kiếm.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({
  limit: 3,
  delay: 300,
  findExactMatch: true
})

console.log(options.getLimit()) // 3
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): SearchOptions`}),` — Trả về đối tượng tùy chọn tìm kiếm hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLimit(): number`}),` — Trả về số lượng ký tự tối thiểu cần thiết để kích hoạt tìm kiếm (mặc định là `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getReturnEverything(): boolean`}),` — Trả về liệu có trả về tất cả các mục ngay cả khi chúng không khớp với truy vấn tìm kiếm hay không (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDelay(): number`}),` — Trả về độ trễ tìm kiếm tính bằng mili giây (mặc định là `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFindExactMatch(): boolean`}),` — Trả về liệu có thực hiện tìm kiếm khớp chính xác hay không (mặc định là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClassName(): string`}),` — Trả về tên lớp CSS được sử dụng để làm nổi bật các kết quả khớp (mặc định là `,c.jsx(t.code,{children:`'sys-search-selection'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: SearchOptions): this`}),` — Thiết lập các tùy chọn tìm kiếm mới và trả về thực thể hiện tại để tạo chuỗi lệnh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(t.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsx(t.p,{children:`Đối tượng cấu hình chính cho hệ thống tìm kiếm. Tất cả các trường là tùy chọn:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — độ dài ký tự tối thiểu để kích hoạt tìm kiếm. Mặc định: `,c.jsx(t.code,{children:`2`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, trả về tất cả các mục bất kể có khớp hay không. Mặc định: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — độ trễ thực hiện tìm kiếm tính bằng mili giây. Mặc định: `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — cho phép khớp cụm từ liên tục. Mặc định: `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — tên lớp CSS để làm nổi bật các kết quả khớp. Mặc định: `,c.jsx(t.code,{children:`'sys-search-selection'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOptions()`}),` thay thế toàn bộ đối tượng, không gộp với cấu hình cũ; gọi không có đối số sẽ khôi phục giá trị mặc định. Đối tượng được giữ theo tham chiếu và trả về qua `,c.jsx(t.code,{children:`getOptions()`}),`. Các giá trị `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),` và tên lớp rỗng được giữ nhờ `,c.jsx(t.code,{children:`??`}),`. Lớp này không tạo bộ hẹn giờ: `,c.jsx(t.code,{children:`useSearchValueRef`}),` đọc `,c.jsx(t.code,{children:`delay`}),`. Dùng `,c.jsx(t.code,{children:`SearchList.setOptions()`}),` để cập nhật matcher. `,c.jsx(t.code,{children:`findExactMatch`}),` là cụm từ liên tục trong chuỗi, không phân biệt hoa/thường.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};