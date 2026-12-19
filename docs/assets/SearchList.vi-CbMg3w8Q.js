import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/SearchList - Quản lý Danh sách Tìm kiếm Nâng cao`}),`
`,c.jsx(n.h1,{id:`lớp-searchlist`,children:`Lớp SearchList`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchList`}),` là điểm truy cập chính để triển khai các danh sách có thể tìm kiếm. Nó điều phối giữa việc lưu trữ dữ liệu, trạng thái thành phần tìm kiếm, logic so khớp và các tùy chọn cấu hình để cung cấp trải nghiệm tìm kiếm liền mạch.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm được điều phối`}),` — tự động cập nhật trình so khớp và tạo lại kết quả khi giá trị tìm kiếm hoặc dữ liệu thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết quả linh hoạt`}),` — cung cấp phương thức `,c.jsx(n.code,{children:`to()`}),` trả về toàn bộ danh sách hoặc các kết quả đã được lọc với các phần làm nổi bật HTML tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp dễ dàng`}),` — API đơn giản để thiết lập dữ liệu, cột và giá trị tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ "Trả về tất cả" (Return Everything)`}),` — có thể được cấu hình để hiển thị toàn bộ danh sách với các phần nổi bật tại các điểm khớp, hoặc chỉ các thành phần khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hiệu suất tối ưu`}),` — sử dụng tiện ích `,c.jsx(n.code,{children:`forEach`}),` toàn cục để xử lý nhanh khi tìm kiếm không hoạt động, bỏ qua việc tạo bộ nhớ đệm để đạt hiệu quả tối đa.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`SearchList(list, columns, value, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: T[] | undefined`}),` — mảng dữ liệu ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: K`}),` — các đường dẫn thuộc tính để tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string`}),` — giá trị tìm kiếm ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: SearchOptions`}),` — cấu hình tìm kiếm.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const mockData = [
  { id: 1, name: 'Search Engine', category: 'Web' },
  { id: 2, name: 'List Manager', category: 'Utility' }
]

const search = new SearchList(mockData, ['name', 'category'], 'engine')

// Lấy kết quả đã được lọc và làm nổi bật
const results = search.to()
`})}),`
`,c.jsx(n.h2,{id:`quản-lý-dữ-liệu`,children:`Quản lý dữ liệu`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`Phương thức `,c.jsx(n.code,{children:`to()`}),` xử lý danh sách dữ liệu hiện tại dựa trên truy vấn tìm kiếm và trả về một mảng kết quả đã được định dạng.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SearchFormatList<T, K>`}),` — một danh sách các mục trong đó mỗi trường có thể tìm kiếm được bổ sung thêm thuộc tính `,c.jsx(n.code,{children:`...Search`}),` chứa các phần làm nổi bật HTML.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Hành vi:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm đang hoạt động`}),`: Nếu độ dài chuỗi tìm kiếm lớn hơn hoặc bằng `,c.jsx(n.code,{children:`limit`}),`, nó sẽ lọc danh sách (trừ khi `,c.jsx(n.code,{children:`returnEverything`}),` là true) và áp dụng các thẻ làm nổi bật cho văn bản khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tìm kiếm không hoạt động`}),`: Nếu chuỗi tìm kiếm trống hoặc quá ngắn, nó sẽ trả về các mục danh sách ban đầu được định dạng với các thuộc tính tìm kiếm của chúng, nhưng không có bất kỳ phần làm nổi bật nào và với `,c.jsx(n.code,{children:`searchActive: false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const results = search.to()

results.forEach(item => {
  if (item.searchActive) {
    console.log(\`Đã tìm thấy mục khớp: \${item.nameSearch}\`)
  }
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin-getters`,children:`Thông tin (Getters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getData(): SearchListData`}),` — Trả về thực thể quản lý dữ liệu nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[] | undefined`}),` — Trả về danh sách dữ liệu nguồn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getColumns(): K | undefined`}),` — Trả về các cột tìm kiếm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): SearchListItem`}),` — Trả về thực thể trạng thái thành phần tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(): string`}),` — Trả về chuỗi tìm kiếm hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): SearchListOptions`}),` — Trả về thực thể quản lý tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list: T[] | undefined): this`}),` — Thiết lập danh sách dữ liệu mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setColumns(columns?: K): this`}),` — Thiết lập các cột tìm kiếm mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValue(value?: string): this`}),` — Thiết lập giá trị tìm kiếm mới và kích hoạt cập nhật trình so khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: SearchOptions): this`}),` — Thiết lập các tùy chọn tìm kiếm mới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(n.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsxs(n.p,{children:[`Đối tượng cấu hình cho hành vi của `,c.jsx(n.code,{children:`SearchList`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — độ dài ký tự tối thiểu để kích hoạt tìm kiếm (mặc định: `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`returnEverything?: boolean`}),` — nếu là `,c.jsx(n.code,{children:`true`}),`, trả về tất cả các mục thay vì lọc; các mục không khớp sẽ có `,c.jsx(n.code,{children:`searchActive: false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delay?: number`}),` — độ trễ debounce tính bằng mili giây (được sử dụng bởi các thành phần cấp cao hơn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findExactMatch?: boolean`}),` — nếu là `,c.jsx(n.code,{children:`true`}),`, sử dụng chế độ "Phân đoạn chính xác"; nếu không sẽ sử dụng "Chứa tất cả các từ".`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classSearchName?: string`}),` — lớp CSS tùy chỉnh cho các thẻ làm nổi bật `,c.jsx(n.code,{children:`<span />`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchformatitem`,children:`SearchFormatItem`}),`
`,c.jsxs(n.p,{children:[`Cấu trúc của một mục được trả về bởi phương thức `,c.jsx(n.code,{children:`to()`}),`. Nó bao gồm tất cả các trường ban đầu từ mục dữ liệu cộng với các trường liên quan đến tìm kiếm động:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[key]Search: string`}),` — (Động) giá trị của cột tương ứng, có thể chứa các thẻ `,c.jsx(n.code,{children:`<span />`}),` cho các phần khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchActive?: boolean`}),` — cờ boolean cho biết mục đó có khớp với tiêu chí tìm kiếm hiện tại hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchformatlist`,children:`SearchFormatList`}),`
`,c.jsxs(n.p,{children:[`Danh sách các mục tìm kiếm đã được định dạng:
`,c.jsx(n.code,{children:`type SearchFormatList<T, K> = SearchFormatItem<T, K>[]`})]}),`
`,c.jsx(n.h3,{id:`searchitem`,children:`SearchItem`}),`
`,c.jsxs(n.p,{children:[`Một đối tượng chung có thể được tìm kiếm:
`,c.jsx(n.code,{children:`type SearchItem = Record<string, any>`})]}),`
`,c.jsx(n.h3,{id:`searchlistvalue`,children:`SearchListValue`}),`
`,c.jsxs(n.p,{children:[`Giá trị danh sách đầu vào:
`,c.jsx(n.code,{children:`type SearchListValue<T> = T[] | undefined`})]}),`
`,c.jsxs(n.p,{children:[`Thay đổi danh sách và cột qua `,c.jsx(n.code,{children:`setList()`}),` / `,c.jsx(n.code,{children:`setColumns()`}),`: các phương thức này xóa cache văn bản. `,c.jsx(n.code,{children:`setValue()`}),` và `,c.jsx(n.code,{children:`setOptions()`}),` cập nhật matcher; `,c.jsx(n.code,{children:`to()`}),` tính kết quả đồng bộ. `,c.jsx(n.code,{children:`getValue()`}),` trả về chuỗi rỗng khi chưa có giá trị. `,c.jsx(n.code,{children:`limit`}),` dùng độ dài sau `,c.jsx(n.code,{children:`trim()`}),`, còn matcher nhận truy vấn gốc. Truy vấn rỗng vẫn không hoạt động ngay cả với `,c.jsx(n.code,{children:`limit: 0`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Các trường `,c.jsx(n.code,{children:`...Search`}),` chứa HTML đã chuẩn bị: văn bản người dùng được escape và phần làm nổi bật tạo thẻ `,c.jsx(n.code,{children:`span`}),`. Điều này cũng áp dụng khi tìm kiếm chưa hoạt động và với `,c.jsx(n.code,{children:`returnEverything`}),`. Các trường gốc vẫn giữ dữ liệu nguồn; hãy dùng trường đã chuẩn bị để hiển thị HTML. Ở chế độ mọi từ, giới hạn của `,c.jsx(n.code,{children:`getSearchExp`}),` được áp dụng: truy vấn dài hơn 128 ký tự dùng `,c.jsx(n.code,{children:`/^/`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};