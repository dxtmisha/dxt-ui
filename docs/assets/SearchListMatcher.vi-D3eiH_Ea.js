import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListMatcher - Logic So khớp Tìm kiếm`}),`
`,c.jsx(n.h1,{id:`lớp-searchlistmatcher`,children:`Lớp SearchListMatcher`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchListMatcher`}),` chịu trách nhiệm về logic so khớp cốt lõi. Nó chuyển đổi chuỗi tìm kiếm hiện tại thành một biểu thức chính quy (regular expression) và cung cấp các phương thức để kiểm tra xem các giá trị dữ liệu khác nhau có khớp với biểu thức đó hay không.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo RegExp động`}),` — tạo trình so khớp trong hàm khởi tạo; gọi `,c.jsx(n.code,{children:`update()`}),` sau khi thay đổi truy vấn hoặc tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chế độ tìm kiếm`}),` — hỗ trợ cả chế độ khớp một phần tiêu chuẩn và khớp chính xác dựa trên `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra hiệu quả`}),` — sử dụng kiểm tra biểu thức chính quy hiệu suất cao để xác định các kết quả khớp trong dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`SearchListMatcher(item, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchListItem`}),` — trạng thái thành phần tìm kiếm chứa giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — các tùy chọn cấu hình (ví dụ: `,c.jsx(n.code,{children:`findExactMatch`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListMatcher, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ findExactMatch: false })
const item = new SearchListItem('admin', options)
const matcher = new SearchListMatcher(item, options)

console.log(matcher.isSelection('System Administrator')) // true
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Kiểm tra xem trình so khớp biểu thức chính quy nội bộ đã được khởi tạo hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelection(value: string): boolean`}),` — Kiểm tra xem giá trị đã cho có khớp với biểu thức tìm kiếm hiện tại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): RegExp | undefined`}),` — Trả về thực thể biểu thức chính quy hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(): void`}),` — Khởi tạo lại trình so khớp dựa trên trạng thái hiện tại của thành phần tìm kiếm và các tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`chế-độ-tìm-kiếm`,children:`Chế độ tìm kiếm`}),`
`,c.jsxs(n.p,{children:[`Lớp hỗ trợ hai chế độ so khớp chính, được điều khiển bởi tùy chọn `,c.jsx(n.code,{children:`findExactMatch`}),` trong `,c.jsx(n.code,{children:`SearchListOptions`}),`:`]}),`
`,c.jsx(n.h3,{id:`1-chứa-tất-cả-các-từ-mặc-định`,children:`1. Chứa tất cả các từ (Mặc định)`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`findExactMatch`}),` là `,c.jsx(n.code,{children:`false`}),`, chuỗi tìm kiếm được chia thành các từ riêng lẻ. Kết quả khớp chỉ được tìm thấy nếu `,c.jsx(n.strong,{children:`mọi từ`}),` đều có mặt trong chuỗi đích, bất kể thứ tự của chúng.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ví dụ`}),`: Tìm kiếm `,c.jsx(n.code,{children:`"chuột chơi game"`}),` sẽ khớp với `,c.jsx(n.code,{children:`"Chuột dành cho chơi game"`}),` và `,c.jsx(n.code,{children:`"Chơi game Pro Chuột"`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-cụm-từ-chính-xác`,children:`2. Cụm từ chính xác`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`findExactMatch`}),` là `,c.jsx(n.code,{children:`true`}),`, chuỗi tìm kiếm được xử lý như một cụm từ liên tục duy nhất. Kết quả khớp chỉ được tìm thấy nếu `,c.jsx(n.strong,{children:`chính xác trình tự`}),` các ký tự (không phân biệt hoa thường) tồn tại trong chuỗi đích.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ví dụ`}),`: Tìm kiếm `,c.jsx(n.code,{children:`"chuột chơi game"`}),` sẽ khớp với `,c.jsx(n.code,{children:`"Chuột chơi game cực ngầu"`}),`, nhưng sẽ `,c.jsx(n.strong,{children:`không`}),` khớp với `,c.jsx(n.code,{children:`"Chuột dành cho chơi game"`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsxs(n.p,{children:[`Lớp này chủ yếu sử dụng kiểu gốc `,c.jsx(n.code,{children:`RegExp`}),` và logic nội bộ được quản lý bởi `,c.jsx(n.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Truy vấn không rỗng kích hoạt matcher qua `,c.jsx(n.code,{children:`SearchListItem.is()`}),`. Lớp sở hữu `,c.jsx(n.code,{children:`SearchList`}),` kiểm tra độ dài tối thiểu `,c.jsx(n.code,{children:`limit`}),` qua `,c.jsx(n.code,{children:`isSearch()`}),`. Khi truy vấn chưa hoạt động, `,c.jsx(n.code,{children:`get()`}),` trả về `,c.jsx(n.code,{children:`undefined`}),` và `,c.jsx(n.code,{children:`isSelection()`}),` trả về `,c.jsx(n.code,{children:`false`}),`. `,c.jsx(n.code,{children:`get()`}),` trả về đối tượng `,c.jsx(n.code,{children:`RegExp`}),` hiện tại; phép kiểm tra thông thường không dùng cờ `,c.jsx(n.code,{children:`g`}),`, nên cho cùng kết quả khi lặp lại. Ở chế độ mọi từ, truy vấn dài hơn 128 ký tự dùng fallback `,c.jsx(n.code,{children:`/^/`}),` của `,c.jsx(n.code,{children:`getSearchExp`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};