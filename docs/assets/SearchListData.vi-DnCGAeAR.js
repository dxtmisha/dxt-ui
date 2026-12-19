import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/SearchListData - Quản lý Dữ liệu Tìm kiếm`}),`
`,c.jsx(n.h1,{id:`lớp-searchlistdata`,children:`Lớp SearchListData`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchListData`}),` quản lý danh sách dữ liệu nguồn và bộ nhớ đệm (cache) tìm kiếm liên quan. Nó xử lý việc định dạng các thành phần, trích xuất các giá trị từ các đường dẫn lồng nhau và áp dụng các thẻ làm nổi bật (highlight tags) cho các chuỗi khớp.`]}),`
`,c.jsxs(n.p,{children:[`Các trường có hậu tố `,c.jsx(n.code,{children:`Search`}),` chứa biểu diễn HTML: văn bản nguồn được escape và các phần khớp được bọc trong `,c.jsx(n.code,{children:`span`}),` do lớp tạo ra. Các trường không được làm nổi bật cũng được escape. Trường gốc giữ nguyên giá trị. Hiển thị `,c.jsx(n.code,{children:`*Search`}),` dưới dạng HTML đã chuẩn bị; khi nội suy văn bản thuần túy, dùng trường gốc để tránh mã hóa hai lần.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo trễ (Lazy Initialization)`}),` — thực hiện tạo bộ nhớ đệm theo yêu cầu, đảm bảo chi phí hiệu suất chỉ xảy ra khi tìm kiếm đang được thực hiện tích cực.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm tìm kiếm`}),` — tạo ra một biểu diễn chuỗi phẳng của các cột được chỉ định cho mỗi thành phần để cho phép tìm kiếm nhanh chóng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ đường dẫn lồng nhau`}),` — khả năng trích xuất dữ liệu từ các cấu trúc đối tượng sâu (ví dụ: `,c.jsx(n.code,{children:`'user.profile.name'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm nổi bật tự động`}),` — bao quanh các phần khớp của chuỗi trong các thẻ HTML để phản hồi trực quan.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng CamelCase`}),` — biến đổi các đường dẫn cột thành các tên thuộc tính tiện lợi (ví dụ: `,c.jsx(n.code,{children:`'user.name'`}),` trở thành `,c.jsx(n.code,{children:`'userNameSearch'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`SearchListData(list, columns, item, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: T[] | undefined`}),` — mảng ban đầu của các thành phần dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: K | undefined`}),` — một mảng các đường dẫn thuộc tính để tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchListItem`}),` — trạng thái thành phần tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — các tùy chọn cấu hình.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListData, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions()
const item = new SearchListItem('alice', options)
const data = new SearchListData(
  [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }],
  ['name'],
  item,
  options
)

const results = data.forEach((originalItem, value) => {
  return data.toFormatItem(originalItem, true)
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Kiểm tra xem cả danh sách và các cột đã được khởi tạo hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isList(): boolean`}),` — Kiểm tra xem danh sách nguồn có được cung cấp hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[] | undefined`}),` — Trả về danh sách dữ liệu ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getColumns(): K | undefined`}),` — Trả về các cột tìm kiếm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findCacheItem(item: T)`}),` — Tìm thành phần tìm kiếm đã lưu trong bộ nhớ đệm cho một thành phần gốc cụ thể.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list: T[] | undefined): this`}),` — Cập nhật danh sách dữ liệu và tạo lại bộ nhớ đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setColumns(columns?: string[]): this`}),` — Cập nhật các cột tìm kiếm và tạo lại bộ nhớ đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xử-lý`,children:`Xử lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toFormatItem(item: T, selection: boolean): object`}),` — Chuyển đổi một thành phần gốc thành một thành phần đã định dạng với các thẻ làm nổi bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`forEach(callback: Function): Array`}),` — Lặp qua bộ nhớ đệm và trả về danh sách các thành phần được định dạng thông qua hàm gọi lại (callback).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`quá-trình-tạo-bộ-nhớ-đệm`,children:`Quá trình tạo bộ nhớ đệm`}),`
`,c.jsx(n.p,{children:`Hệ thống tìm kiếm sử dụng chiến lược khởi tạo trễ (lazy initialization) để tối ưu hóa hiệu suất khi làm việc với các danh sách lớn:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo theo yêu cầu`}),`: Bộ nhớ đệm không được xây dựng khi lớp được khởi tạo. Thay vào đó, nó chỉ được tạo ra vào lần đầu tiên một thao tác tìm kiếm yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vô hiệu hóa bộ nhớ đệm`}),`: Gọi `,c.jsx(n.code,{children:`setList()`}),` hoặc `,c.jsx(n.code,{children:`setColumns()`}),` sẽ tự động phá hủy bộ nhớ đệm hiện tại. Nó sẽ được xây dựng lại một cách liền mạch trong lần tìm kiếm tiếp theo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Biểu diễn phẳng`}),`: Để tạo bộ nhớ đệm, lớp sẽ lặp qua danh sách ban đầu và trích xuất các giá trị từ các `,c.jsx(n.code,{children:`columns`}),` (bao gồm cả các đường dẫn sâu). Các giá trị này được chuyển đổi thành chuỗi và nối thành một chuỗi duy nhất, cách nhau bằng dấu cách. Chuỗi tổng hợp này được lưu trong `,c.jsx(n.code,{children:`SearchCacheItem.value`}),` và được sử dụng cho tất cả các kiểm tra biểu thức chính quy tốc độ cao tiếp theo. Phương pháp này loại bỏ hoàn toàn việc duyệt đối tượng phức tạp trong quá trình người dùng đang gõ phím.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`searchcacheitem`,children:`SearchCacheItem`}),`
`,c.jsx(n.p,{children:`Đối tượng đại diện cho một mục duy nhất trong bộ nhớ đệm tìm kiếm:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: T`}),` — tham chiếu đến thành phần dữ liệu gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — biểu diễn chuỗi phẳng của các cột có thể tìm kiếm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchcache`,children:`SearchCache`}),`
`,c.jsxs(n.p,{children:[`Một tập hợp các đối tượng `,c.jsx(n.code,{children:`SearchCacheItem`}),` được sử dụng để tìm kiếm hiệu quả:
`,c.jsx(n.code,{children:`type SearchCache<T> = SearchCacheItem<T>[]`})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};