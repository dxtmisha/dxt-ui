import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListOptions - Quản lý Tùy chọn Danh sách Tìm kiếm`}),`
`,c.jsx(n.h1,{id:`lớp-searchlistoptions`,children:`Lớp SearchListOptions`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchListOptions`}),` chịu trách nhiệm quản lý và cung cấp quyền truy cập vào các tùy chọn cấu hình được sử dụng bởi hệ thống `,c.jsx(n.code,{children:`SearchList`}),`. Nó đảm bảo rằng các giá trị mặc định được sử dụng khi các tùy chọn cụ thể không được cung cấp.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cấu hình tập trung`}),` — cung cấp một điểm truy cập duy nhất cho tất cả các cài đặt liên quan đến tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý giá trị mặc định`}),` — tự động áp dụng các giá trị mặc định hợp lý (ví dụ: giới hạn, độ trễ) nếu chúng thiếu trong các tùy chọn được cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao diện Fluent`}),` — hỗ trợ chuỗi lệnh (method chaining) để thiết lập các tùy chọn mới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`SearchListOptions(options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — một đối tượng chứa cấu hình tìm kiếm.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({
  limit: 3,
  delay: 300,
  findExactMatch: true
})

console.log(options.getLimit()) // 3
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): SearchOptions`}),` — Trả về đối tượng tùy chọn tìm kiếm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(): number`}),` — Trả về số lượng ký tự tối thiểu cần thiết để kích hoạt tìm kiếm (mặc định là `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getReturnEverything(): boolean`}),` — Trả về liệu có trả về tất cả các mục ngay cả khi chúng không khớp với truy vấn tìm kiếm hay không (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDelay(): number`}),` — Trả về độ trễ tìm kiếm tính bằng mili giây (mặc định là `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFindExactMatch(): boolean`}),` — Trả về liệu có thực hiện tìm kiếm khớp chính xác hay không (mặc định là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClassName(): string`}),` — Trả về tên lớp CSS được sử dụng để làm nổi bật các kết quả khớp (mặc định là `,c.jsx(n.code,{children:`'sys-search-selection'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: SearchOptions): this`}),` — Thiết lập các tùy chọn tìm kiếm mới và trả về thực thể hiện tại để tạo chuỗi lệnh.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsx(n.p,{children:`Đối tượng cấu hình chính cho hệ thống tìm kiếm. Tất cả các trường là tùy chọn:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — độ dài ký tự tối thiểu để kích hoạt tìm kiếm. Mặc định: `,c.jsx(n.code,{children:`2`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — nếu là `,c.jsx(n.code,{children:`true`}),`, trả về tất cả các mục bất kể có khớp hay không. Mặc định: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — độ trễ thực hiện tìm kiếm tính bằng mili giây. Mặc định: `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — cho phép khớp cụm từ liên tục. Mặc định: `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — tên lớp CSS để làm nổi bật các kết quả khớp. Mặc định: `,c.jsx(n.code,{children:`'sys-search-selection'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOptions()`}),` thay thế toàn bộ đối tượng, không gộp với cấu hình cũ; gọi không có đối số sẽ khôi phục giá trị mặc định. Đối tượng được giữ theo tham chiếu và trả về qua `,c.jsx(n.code,{children:`getOptions()`}),`. Các giá trị `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),` và tên lớp rỗng được giữ nhờ `,c.jsx(n.code,{children:`??`}),`. Lớp này không tạo bộ hẹn giờ: `,c.jsx(n.code,{children:`useSearchValueRef`}),` đọc `,c.jsx(n.code,{children:`delay`}),`. Dùng `,c.jsx(n.code,{children:`SearchList.setOptions()`}),` để cập nhật matcher. `,c.jsx(n.code,{children:`findExactMatch`}),` là cụm từ liên tục trong chuỗi, không phân biệt hoa/thường.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};