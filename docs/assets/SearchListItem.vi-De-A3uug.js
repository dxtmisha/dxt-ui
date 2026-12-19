import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListItem - Quản lý Thành phần Tìm kiếm`}),`
`,c.jsx(n.h1,{id:`lớp-searchlistitem`,children:`Lớp SearchListItem`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchListItem`}),` đại diện cho trạng thái hiện tại của nội dung nhập tìm kiếm. Nó quản lý giá trị đang được tìm kiếm và xác định liệu có nên kích hoạt thao tác tìm kiếm hay không dựa trên các tùy chọn đã cấu hình.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý giá trị`}),` — cung cấp các phương thức dễ dàng để lấy và thiết lập chuỗi tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Logic kích hoạt`}),` — xác định liệu có nên bắt đầu tìm kiếm hay không dựa trên độ dài của chuỗi tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn kiểu dữ liệu`}),` — bao gồm các type guard để xác minh xem giá trị có khác rỗng hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`SearchListItem(value, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string | undefined`}),` — giá trị tìm kiếm ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — một thực thể của `,c.jsx(n.code,{children:`SearchListOptions`}),` để cung cấp giới hạn tìm kiếm.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ limit: 3 })
const item = new SearchListItem('he', options)

console.log(item.isSearch()) // false (độ dài < 3)
item.set('hello')
console.log(item.isSearch()) // true (độ dài >= 3)
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Kiểm tra xem giá trị hiện tại có khác rỗng hoặc không xác định hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch(): boolean`}),` — Kiểm tra xem có nên thực hiện tìm kiếm hay không (giá trị tồn tại VÀ độ dài >= giới hạn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Trả về giá trị tìm kiếm hiện tại dưới dạng chuỗi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: string): this`}),` — Thiết lập giá trị tìm kiếm mới và trả về thực thể hiện tại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is()`}),` và `,c.jsx(n.code,{children:`isSearch()`}),` kiểm tra chuỗi sau `,c.jsx(n.code,{children:`trim()`}),`, còn `,c.jsx(n.code,{children:`get()`}),` giữ nguyên khoảng trắng ở hai đầu. `,c.jsx(n.code,{children:`limit`}),` tính theo đơn vị UTF-16 (`,c.jsx(n.code,{children:`String.length`}),`). Thay đổi của `,c.jsx(n.code,{children:`SearchListOptions`}),` dùng chung được đọc ở lần kiểm tra tiếp theo. Gọi `,c.jsx(n.code,{children:`set()`}),` không có đối số sẽ đặt lại giá trị thành undefined.`]}),`
`,c.jsx(n.h2,{id:`kích-hoạt-tìm-kiếm`,children:`Kích hoạt tìm kiếm`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchListItem`}),` đóng vai trò như một bộ lọc quyết định xem hệ thống tìm kiếm có nên bắt đầu xử lý dữ liệu hay không. Điều này được xử lý bởi phương thức `,c.jsx(n.code,{children:`isSearch()`}),`, phương thức này sử dụng tùy chọn `,c.jsx(n.code,{children:`limit`}),` từ `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Độ dài tối thiểu (`,c.jsx(n.code,{children:`limit`}),`)`]}),`: Một tìm kiếm chỉ được coi là hoạt động nếu số lượng ký tự trong chuỗi tìm kiếm lớn hơn hoặc bằng giới hạn đã xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hành vi mặc định`}),`: Theo mặc định, giới hạn được đặt thành `,c.jsx(n.code,{children:`2`}),`. Điều này có nghĩa là việc tìm kiếm `,c.jsx(n.code,{children:`"a"`}),` sẽ không kích hoạt kết quả khớp, nhưng `,c.jsx(n.code,{children:`"ad"`}),` hoặc `,c.jsx(n.code,{children:`"admin"`}),` thì có.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Logic này giúp ngăn chặn các tính toán không cần thiết và các kết quả "nhiễu" khi người dùng mới chỉ nhập một ký tự duy nhất.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};