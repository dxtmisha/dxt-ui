import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListItem - Quản lý Thành phần Tìm kiếm`}),`
`,c.jsx(t.h1,{id:`lớp-searchlistitem`,children:`Lớp SearchListItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchListItem`}),` đại diện cho trạng thái hiện tại của nội dung nhập tìm kiếm. Nó quản lý giá trị đang được tìm kiếm và xác định liệu có nên kích hoạt thao tác tìm kiếm hay không dựa trên các tùy chọn đã cấu hình.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quản lý giá trị`}),` — cung cấp các phương thức dễ dàng để lấy và thiết lập chuỗi tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Logic kích hoạt`}),` — xác định liệu có nên bắt đầu tìm kiếm hay không dựa trên độ dài của chuỗi tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn kiểu dữ liệu`}),` — bao gồm các type guard để xác minh xem giá trị có khác rỗng hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`SearchListItem(value, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string | undefined`}),` — giá trị tìm kiếm ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — một thực thể của `,c.jsx(t.code,{children:`SearchListOptions`}),` để cung cấp giới hạn tìm kiếm.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ limit: 3 })
const item = new SearchListItem('he', options)

console.log(item.isSearch()) // false (độ dài < 3)
item.set('hello')
console.log(item.isSearch()) // true (độ dài >= 3)
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Kiểm tra xem giá trị hiện tại có khác rỗng hoặc không xác định hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch(): boolean`}),` — Kiểm tra xem có nên thực hiện tìm kiếm hay không (giá trị tồn tại VÀ độ dài >= giới hạn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Trả về giá trị tìm kiếm hiện tại dưới dạng chuỗi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: string): this`}),` — Thiết lập giá trị tìm kiếm mới và trả về thực thể hiện tại.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is()`}),` và `,c.jsx(t.code,{children:`isSearch()`}),` kiểm tra chuỗi sau `,c.jsx(t.code,{children:`trim()`}),`, còn `,c.jsx(t.code,{children:`get()`}),` giữ nguyên khoảng trắng ở hai đầu. `,c.jsx(t.code,{children:`limit`}),` tính theo đơn vị UTF-16 (`,c.jsx(t.code,{children:`String.length`}),`). Thay đổi của `,c.jsx(t.code,{children:`SearchListOptions`}),` dùng chung được đọc ở lần kiểm tra tiếp theo. Gọi `,c.jsx(t.code,{children:`set()`}),` không có đối số sẽ đặt lại giá trị thành undefined.`]}),`
`,c.jsx(t.h2,{id:`kích-hoạt-tìm-kiếm`,children:`Kích hoạt tìm kiếm`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchListItem`}),` đóng vai trò như một bộ lọc quyết định xem hệ thống tìm kiếm có nên bắt đầu xử lý dữ liệu hay không. Điều này được xử lý bởi phương thức `,c.jsx(t.code,{children:`isSearch()`}),`, phương thức này sử dụng tùy chọn `,c.jsx(t.code,{children:`limit`}),` từ `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Độ dài tối thiểu (`,c.jsx(t.code,{children:`limit`}),`)`]}),`: Một tìm kiếm chỉ được coi là hoạt động nếu số lượng ký tự trong chuỗi tìm kiếm lớn hơn hoặc bằng giới hạn đã xác định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hành vi mặc định`}),`: Theo mặc định, giới hạn được đặt thành `,c.jsx(t.code,{children:`2`}),`. Điều này có nghĩa là việc tìm kiếm `,c.jsx(t.code,{children:`"a"`}),` sẽ không kích hoạt kết quả khớp, nhưng `,c.jsx(t.code,{children:`"ad"`}),` hoặc `,c.jsx(t.code,{children:`"admin"`}),` thì có.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Logic này giúp ngăn chặn các tính toán không cần thiết và các kết quả "nhiễu" khi người dùng mới chỉ nhập một ký tự duy nhất.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};