import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/SearchList - Quản lý Danh sách Tìm kiếm Nâng cao`}),`
`,c.jsx(t.h1,{id:`lớp-searchlist`,children:`Lớp SearchList`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchList`}),` là điểm truy cập chính để triển khai các danh sách có thể tìm kiếm. Nó điều phối giữa việc lưu trữ dữ liệu, trạng thái thành phần tìm kiếm, logic so khớp và các tùy chọn cấu hình để cung cấp trải nghiệm tìm kiếm liền mạch.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm được điều phối`}),` — tự động cập nhật trình so khớp và tạo lại kết quả khi giá trị tìm kiếm hoặc dữ liệu thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết quả linh hoạt`}),` — cung cấp phương thức `,c.jsx(t.code,{children:`to()`}),` trả về toàn bộ danh sách hoặc các kết quả đã được lọc với các phần làm nổi bật HTML tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp dễ dàng`}),` — API đơn giản để thiết lập dữ liệu, cột và giá trị tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ "Trả về tất cả" (Return Everything)`}),` — có thể được cấu hình để hiển thị toàn bộ danh sách với các phần nổi bật tại các điểm khớp, hoặc chỉ các thành phần khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hiệu suất tối ưu`}),` — sử dụng tiện ích `,c.jsx(t.code,{children:`forEach`}),` toàn cục để xử lý nhanh khi tìm kiếm không hoạt động, bỏ qua việc tạo bộ nhớ đệm để đạt hiệu quả tối đa.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`SearchList(list, columns, value, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: T[] | undefined`}),` — mảng dữ liệu ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: K`}),` — các đường dẫn thuộc tính để tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string`}),` — giá trị tìm kiếm ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: SearchOptions`}),` — cấu hình tìm kiếm.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const mockData = [
  { id: 1, name: 'Search Engine', category: 'Web' },
  { id: 2, name: 'List Manager', category: 'Utility' }
]

const search = new SearchList(mockData, ['name', 'category'], 'engine')

// Lấy kết quả đã được lọc và làm nổi bật
const results = search.to()
`})}),`
`,c.jsx(t.h2,{id:`quản-lý-dữ-liệu`,children:`Quản lý dữ liệu`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`Phương thức `,c.jsx(t.code,{children:`to()`}),` xử lý danh sách dữ liệu hiện tại dựa trên truy vấn tìm kiếm và trả về một mảng kết quả đã được định dạng.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SearchFormatList<T, K>`}),` — một danh sách các mục trong đó mỗi trường có thể tìm kiếm được bổ sung thêm thuộc tính `,c.jsx(t.code,{children:`...Search`}),` chứa các phần làm nổi bật HTML.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Hành vi:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm đang hoạt động`}),`: Nếu độ dài chuỗi tìm kiếm lớn hơn hoặc bằng `,c.jsx(t.code,{children:`limit`}),`, nó sẽ lọc danh sách (trừ khi `,c.jsx(t.code,{children:`returnEverything`}),` là true) và áp dụng các thẻ làm nổi bật cho văn bản khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tìm kiếm không hoạt động`}),`: Nếu chuỗi tìm kiếm trống hoặc quá ngắn, nó sẽ trả về các mục danh sách ban đầu được định dạng với các thuộc tính tìm kiếm của chúng, nhưng không có bất kỳ phần làm nổi bật nào và với `,c.jsx(t.code,{children:`searchActive: false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const results = search.to()

results.forEach(item => {
  if (item.searchActive) {
    console.log(\`Đã tìm thấy mục khớp: \${item.nameSearch}\`)
  }
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thông-tin-getters`,children:`Thông tin (Getters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getData(): SearchListData`}),` — Trả về thực thể quản lý dữ liệu nội bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[] | undefined`}),` — Trả về danh sách dữ liệu nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getColumns(): K | undefined`}),` — Trả về các cột tìm kiếm hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): SearchListItem`}),` — Trả về thực thể trạng thái thành phần tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(): string`}),` — Trả về chuỗi tìm kiếm hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): SearchListOptions`}),` — Trả về thực thể quản lý tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list: T[] | undefined): this`}),` — Thiết lập danh sách dữ liệu mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setColumns(columns?: K): this`}),` — Thiết lập các cột tìm kiếm mới.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValue(value?: string): this`}),` — Thiết lập giá trị tìm kiếm mới và kích hoạt cập nhật trình so khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: SearchOptions): this`}),` — Thiết lập các tùy chọn tìm kiếm mới.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(t.h3,{id:`searchoptions`,children:`SearchOptions`}),`
`,c.jsxs(t.p,{children:[`Đối tượng cấu hình cho hành vi của `,c.jsx(t.code,{children:`SearchList`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — độ dài ký tự tối thiểu để kích hoạt tìm kiếm (mặc định: `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`returnEverything?: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, trả về tất cả các mục thay vì lọc; các mục không khớp sẽ có `,c.jsx(t.code,{children:`searchActive: false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay?: number`}),` — độ trễ debounce tính bằng mili giây (được sử dụng bởi các thành phần cấp cao hơn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findExactMatch?: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, sử dụng chế độ "Phân đoạn chính xác"; nếu không sẽ sử dụng "Chứa tất cả các từ".`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classSearchName?: string`}),` — lớp CSS tùy chỉnh cho các thẻ làm nổi bật `,c.jsx(t.code,{children:`<span />`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`searchformatitem`,children:`SearchFormatItem`}),`
`,c.jsxs(t.p,{children:[`Cấu trúc của một mục được trả về bởi phương thức `,c.jsx(t.code,{children:`to()`}),`. Nó bao gồm tất cả các trường ban đầu từ mục dữ liệu cộng với các trường liên quan đến tìm kiếm động:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key]Search: string`}),` — (Động) giá trị của cột tương ứng, có thể chứa các thẻ `,c.jsx(t.code,{children:`<span />`}),` cho các phần khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchActive?: boolean`}),` — cờ boolean cho biết mục đó có khớp với tiêu chí tìm kiếm hiện tại hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`searchformatlist`,children:`SearchFormatList`}),`
`,c.jsxs(t.p,{children:[`Danh sách các mục tìm kiếm đã được định dạng:
`,c.jsx(t.code,{children:`type SearchFormatList<T, K> = SearchFormatItem<T, K>[]`})]}),`
`,c.jsx(t.h3,{id:`searchitem`,children:`SearchItem`}),`
`,c.jsxs(t.p,{children:[`Một đối tượng chung có thể được tìm kiếm:
`,c.jsx(t.code,{children:`type SearchItem = Record<string, any>`})]}),`
`,c.jsx(t.h3,{id:`searchlistvalue`,children:`SearchListValue`}),`
`,c.jsxs(t.p,{children:[`Giá trị danh sách đầu vào:
`,c.jsx(t.code,{children:`type SearchListValue<T> = T[] | undefined`})]}),`
`,c.jsxs(t.p,{children:[`Thay đổi danh sách và cột qua `,c.jsx(t.code,{children:`setList()`}),` / `,c.jsx(t.code,{children:`setColumns()`}),`: các phương thức này xóa cache văn bản. `,c.jsx(t.code,{children:`setValue()`}),` và `,c.jsx(t.code,{children:`setOptions()`}),` cập nhật matcher; `,c.jsx(t.code,{children:`to()`}),` tính kết quả đồng bộ. `,c.jsx(t.code,{children:`getValue()`}),` trả về chuỗi rỗng khi chưa có giá trị. `,c.jsx(t.code,{children:`limit`}),` dùng độ dài sau `,c.jsx(t.code,{children:`trim()`}),`, còn matcher nhận truy vấn gốc. Truy vấn rỗng vẫn không hoạt động ngay cả với `,c.jsx(t.code,{children:`limit: 0`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Các trường `,c.jsx(t.code,{children:`...Search`}),` chứa HTML đã chuẩn bị: văn bản người dùng được escape và phần làm nổi bật tạo thẻ `,c.jsx(t.code,{children:`span`}),`. Điều này cũng áp dụng khi tìm kiếm chưa hoạt động và với `,c.jsx(t.code,{children:`returnEverything`}),`. Các trường gốc vẫn giữ dữ liệu nguồn; hãy dùng trường đã chuẩn bị để hiển thị HTML. Ở chế độ mọi từ, giới hạn của `,c.jsx(t.code,{children:`getSearchExp`}),` được áp dụng: truy vấn dài hơn 128 ký tự dùng `,c.jsx(t.code,{children:`/^/`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};