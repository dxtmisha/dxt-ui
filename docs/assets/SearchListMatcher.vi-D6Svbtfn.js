import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListMatcher - Logic So khớp Tìm kiếm`}),`
`,c.jsx(t.h1,{id:`lớp-searchlistmatcher`,children:`Lớp SearchListMatcher`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchListMatcher`}),` chịu trách nhiệm về logic so khớp cốt lõi. Nó chuyển đổi chuỗi tìm kiếm hiện tại thành một biểu thức chính quy (regular expression) và cung cấp các phương thức để kiểm tra xem các giá trị dữ liệu khác nhau có khớp với biểu thức đó hay không.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo RegExp động`}),` — tạo trình so khớp trong hàm khởi tạo; gọi `,c.jsx(t.code,{children:`update()`}),` sau khi thay đổi truy vấn hoặc tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chế độ tìm kiếm`}),` — hỗ trợ cả chế độ khớp một phần tiêu chuẩn và khớp chính xác dựa trên `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra hiệu quả`}),` — sử dụng kiểm tra biểu thức chính quy hiệu suất cao để xác định các kết quả khớp trong dữ liệu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`SearchListMatcher(item, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchListItem`}),` — trạng thái thành phần tìm kiếm chứa giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — các tùy chọn cấu hình (ví dụ: `,c.jsx(t.code,{children:`findExactMatch`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListMatcher, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions({ findExactMatch: false })
const item = new SearchListItem('admin', options)
const matcher = new SearchListMatcher(item, options)

console.log(matcher.isSelection('System Administrator')) // true
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Kiểm tra xem trình so khớp biểu thức chính quy nội bộ đã được khởi tạo hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelection(value: string): boolean`}),` — Kiểm tra xem giá trị đã cho có khớp với biểu thức tìm kiếm hiện tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): RegExp | undefined`}),` — Trả về thực thể biểu thức chính quy hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(): void`}),` — Khởi tạo lại trình so khớp dựa trên trạng thái hiện tại của thành phần tìm kiếm và các tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`chế-độ-tìm-kiếm`,children:`Chế độ tìm kiếm`}),`
`,c.jsxs(t.p,{children:[`Lớp hỗ trợ hai chế độ so khớp chính, được điều khiển bởi tùy chọn `,c.jsx(t.code,{children:`findExactMatch`}),` trong `,c.jsx(t.code,{children:`SearchListOptions`}),`:`]}),`
`,c.jsx(t.h3,{id:`1-chứa-tất-cả-các-từ-mặc-định`,children:`1. Chứa tất cả các từ (Mặc định)`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`findExactMatch`}),` là `,c.jsx(t.code,{children:`false`}),`, chuỗi tìm kiếm được chia thành các từ riêng lẻ. Kết quả khớp chỉ được tìm thấy nếu `,c.jsx(t.strong,{children:`mọi từ`}),` đều có mặt trong chuỗi đích, bất kể thứ tự của chúng.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ví dụ`}),`: Tìm kiếm `,c.jsx(t.code,{children:`"chuột chơi game"`}),` sẽ khớp với `,c.jsx(t.code,{children:`"Chuột dành cho chơi game"`}),` và `,c.jsx(t.code,{children:`"Chơi game Pro Chuột"`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-cụm-từ-chính-xác`,children:`2. Cụm từ chính xác`}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`findExactMatch`}),` là `,c.jsx(t.code,{children:`true`}),`, chuỗi tìm kiếm được xử lý như một cụm từ liên tục duy nhất. Kết quả khớp chỉ được tìm thấy nếu `,c.jsx(t.strong,{children:`chính xác trình tự`}),` các ký tự (không phân biệt hoa thường) tồn tại trong chuỗi đích.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ví dụ`}),`: Tìm kiếm `,c.jsx(t.code,{children:`"chuột chơi game"`}),` sẽ khớp với `,c.jsx(t.code,{children:`"Chuột chơi game cực ngầu"`}),`, nhưng sẽ `,c.jsx(t.strong,{children:`không`}),` khớp với `,c.jsx(t.code,{children:`"Chuột dành cho chơi game"`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsxs(t.p,{children:[`Lớp này chủ yếu sử dụng kiểu gốc `,c.jsx(t.code,{children:`RegExp`}),` và logic nội bộ được quản lý bởi `,c.jsx(t.code,{children:`SearchListOptions`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Truy vấn không rỗng kích hoạt matcher qua `,c.jsx(t.code,{children:`SearchListItem.is()`}),`. Lớp sở hữu `,c.jsx(t.code,{children:`SearchList`}),` kiểm tra độ dài tối thiểu `,c.jsx(t.code,{children:`limit`}),` qua `,c.jsx(t.code,{children:`isSearch()`}),`. Khi truy vấn chưa hoạt động, `,c.jsx(t.code,{children:`get()`}),` trả về `,c.jsx(t.code,{children:`undefined`}),` và `,c.jsx(t.code,{children:`isSelection()`}),` trả về `,c.jsx(t.code,{children:`false`}),`. `,c.jsx(t.code,{children:`get()`}),` trả về đối tượng `,c.jsx(t.code,{children:`RegExp`}),` hiện tại; phép kiểm tra thông thường không dùng cờ `,c.jsx(t.code,{children:`g`}),`, nên cho cùng kết quả khi lặp lại. Ở chế độ mọi từ, truy vấn dài hơn 128 ký tự dùng fallback `,c.jsx(t.code,{children:`/^/`}),` của `,c.jsx(t.code,{children:`getSearchExp`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};