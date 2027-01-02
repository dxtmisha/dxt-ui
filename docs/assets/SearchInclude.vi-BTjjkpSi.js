import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/SearchInclude - Trợ giúp tìm kiếm danh sách phản hồi`}),`
`,c.jsx(t.h1,{id:`lớp-searchinclude`,children:`Lớp SearchInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SearchInclude<T extends SearchItem = SearchItem>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` bao bọc `,c.jsx(t.code,{children:`useSearchRef`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` để cung cấp lọc danh sách phản hồi phía máy khách, xác định cột tìm kiếm (`,c.jsx(t.code,{children:`props.searchColumns`}),` kèm dự phòng `,c.jsx(t.code,{children:`columns`}),`), độ trễ tìm kiếm tùy chọn (`,c.jsx(t.code,{children:`searchOptions`}),`) và kết quả đã định dạng (`,c.jsx(t.code,{children:`SearchFormatList`}),`).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xây dựng trên `,c.jsx(t.code,{children:`useSearchRef`})]}),` — ủy quyền việc thoát ký tự RegExp, debounce (`,c.jsx(t.code,{children:`delay`}),`), ngưỡng độ dài tối thiểu (`,c.jsx(t.code,{children:`limit`}),`) và định dạng kết quả mà không lặp lại logic tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Theo dõi phản hồi bằng `,c.jsx(t.code,{children:`toRef`})]}),` — gắn `,c.jsx(t.code,{children:`toRef(props, 'search', '')`}),` giúp chuỗi tìm kiếm luôn phản hồi ngay cả khi khóa `,c.jsx(t.code,{children:`search`}),` chưa tồn tại lúc đầu, đồng thời hỗ trợ an toàn các đối tượng đóng băng (frozen) mà không phát sinh cảnh báo Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên xác định cột tìm kiếm`}),` — ưu tiên `,c.jsx(t.code,{children:`props.searchColumns`}),` khi không rỗng và tự động quay về mảng hoặc callback `,c.jsx(t.code,{children:`columns`}),` (`,c.jsx(t.code,{children:`() => SearchColumns<T>`}),`) truyền vào hàm khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bất biến dữ liệu và an toàn SSR`}),` — không bao giờ làm thay đổi mảng `,c.jsx(t.code,{children:`props.list`}),` gốc; bộ đếm thời gian debounce bị bỏ qua trong SSR (`,c.jsx(t.code,{children:`isDomRuntime()`}),`) và tự động dọn dẹp khi `,c.jsx(t.code,{children:`effectScope`}),` kết thúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sẵn sàng nối chuỗi xử lý`}),` — được thiết kế để kết nối trực tiếp tới sắp xếp (`,c.jsx(t.code,{children:`TableSort`}),`) và phân trang (`,c.jsx(t.code,{children:`PaginationInclude`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: ReturnType<typeof useSearchRef<T, SearchColumns<T>>>`}),` — Thực thể composable phản hồi bên dưới do `,c.jsx(t.code,{children:`useSearchRef`}),` trả về.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trạng thái tìm kiếm phản hồi trên `,c.jsx(t.code,{children:`props.list`}),`, xác định cột tìm kiếm từ `,c.jsx(t.code,{children:`props.searchColumns`}),` hoặc tham số dự phòng `,c.jsx(t.code,{children:`columns`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<SearchPropsInclude<T>>`}),` — Thuộc tính tìm kiếm của thành phần (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`searchColumns`}),`, `,c.jsx(t.code,{children:`searchOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns?: SearchColumns<T> | (() => SearchColumns<T>)`}),` — Mảng cột dự phòng hoặc hàm gọi lại trả về danh sách khóa trường cần tìm kiếm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SearchInclude<T>`}),` — Thực thể trợ giúp tìm kiếm đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchInclude } from '@dxtmisha/constructor'

const search = new SearchInclude(
  props,
  () => columns.list
)
`})}),`
`,c.jsx(t.h3,{id:`trạng-thái-phản-hồi-và-getter`,children:`Trạng thái phản hồi và getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get length(): number`}),` — Trả về số lượng phần tử khớp trong `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): SearchFormatList<T, SearchColumns<T>>`}),` — Trả về danh sách phần tử đã lọc (và định dạng khi tìm kiếm đang hoạt động).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get loading(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi đang chờ độ trễ debounce tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get search(): string`}),` — Trả về chuỗi truy vấn tìm kiếm hiện tại (`,c.jsx(t.code,{children:`''`}),` khi chưa đặt).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSearch(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi tìm kiếm đang hoạt động (truy vấn đạt ngưỡng tối thiểu).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`searchpropsinclude`,children:`SearchPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Mảng phần tử đầu vào cần lọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Chuỗi từ khóa tìm kiếm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchColumns?: string[]`}),` — Danh sách tên cột/thuộc tính cụ thể để tìm kiếm (ghi đè `,c.jsx(t.code,{children:`columns`}),` dự phòng khi không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`searchOptions?: SearchOptions`}),` — Tùy chọn tìm kiếm bổ sung (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`delay`}),`, v.v.).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SearchInclude`}),` là bước đầu tiên trong chuỗi xử lý dữ liệu phản hồi của `,c.jsx(t.code,{children:`Table`}),` (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { SearchInclude } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    search: {
      item: SearchInclude,
      parameters: () => [
        this.props,
        () => this.callInstanceArray('columns', item => item.list)
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};