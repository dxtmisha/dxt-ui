import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/SearchInclude - Trợ giúp tìm kiếm danh sách phản hồi`}),`
`,c.jsx(n.h1,{id:`lớp-searchinclude`,children:`Lớp SearchInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SearchInclude<T extends SearchItem = SearchItem>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` bao bọc `,c.jsx(n.code,{children:`useSearchRef`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` để cung cấp lọc danh sách phản hồi phía máy khách, xác định cột tìm kiếm (`,c.jsx(n.code,{children:`props.searchColumns`}),` kèm dự phòng `,c.jsx(n.code,{children:`columns`}),`), độ trễ tìm kiếm tùy chọn (`,c.jsx(n.code,{children:`searchOptions`}),`) và kết quả đã định dạng (`,c.jsx(n.code,{children:`SearchFormatList`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Xây dựng trên `,c.jsx(n.code,{children:`useSearchRef`})]}),` — ủy quyền việc thoát ký tự RegExp, debounce (`,c.jsx(n.code,{children:`delay`}),`), ngưỡng độ dài tối thiểu (`,c.jsx(n.code,{children:`limit`}),`) và định dạng kết quả mà không lặp lại logic tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Theo dõi phản hồi bằng `,c.jsx(n.code,{children:`toRef`})]}),` — gắn `,c.jsx(n.code,{children:`toRef(props, 'search', '')`}),` giúp chuỗi tìm kiếm luôn phản hồi ngay cả khi khóa `,c.jsx(n.code,{children:`search`}),` chưa tồn tại lúc đầu, đồng thời hỗ trợ an toàn các đối tượng đóng băng (frozen) mà không phát sinh cảnh báo Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên xác định cột tìm kiếm`}),` — ưu tiên `,c.jsx(n.code,{children:`props.searchColumns`}),` khi không rỗng và tự động quay về mảng hoặc callback `,c.jsx(n.code,{children:`columns`}),` (`,c.jsx(n.code,{children:`() => SearchColumns<T>`}),`) truyền vào hàm khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bất biến dữ liệu và an toàn SSR`}),` — không bao giờ làm thay đổi mảng `,c.jsx(n.code,{children:`props.list`}),` gốc; bộ đếm thời gian debounce bị bỏ qua trong SSR (`,c.jsx(n.code,{children:`isDomRuntime()`}),`) và tự động dọn dẹp khi `,c.jsx(n.code,{children:`effectScope`}),` kết thúc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sẵn sàng nối chuỗi xử lý`}),` — được thiết kế để kết nối trực tiếp tới sắp xếp (`,c.jsx(n.code,{children:`TableSort`}),`) và phân trang (`,c.jsx(n.code,{children:`PaginationInclude`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: ReturnType<typeof useSearchRef<T, SearchColumns<T>>>`}),` — Thực thể composable phản hồi bên dưới do `,c.jsx(n.code,{children:`useSearchRef`}),` trả về.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trạng thái tìm kiếm phản hồi trên `,c.jsx(n.code,{children:`props.list`}),`, xác định cột tìm kiếm từ `,c.jsx(n.code,{children:`props.searchColumns`}),` hoặc tham số dự phòng `,c.jsx(n.code,{children:`columns`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<SearchPropsInclude<T>>`}),` — Thuộc tính tìm kiếm của thành phần (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`searchColumns`}),`, `,c.jsx(n.code,{children:`searchOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns?: SearchColumns<T> | (() => SearchColumns<T>)`}),` — Mảng cột dự phòng hoặc hàm gọi lại trả về danh sách khóa trường cần tìm kiếm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SearchInclude<T>`}),` — Thực thể trợ giúp tìm kiếm đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchInclude } from '@dxtmisha/constructor'

const search = new SearchInclude(
  props,
  () => columns.list
)
`})}),`
`,c.jsx(n.h3,{id:`trạng-thái-phản-hồi-và-getter`,children:`Trạng thái phản hồi và getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get length(): number`}),` — Trả về số lượng phần tử khớp trong `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): SearchFormatList<T, SearchColumns<T>>`}),` — Trả về danh sách phần tử đã lọc (và định dạng khi tìm kiếm đang hoạt động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get loading(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi đang chờ độ trễ debounce tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get search(): string`}),` — Trả về chuỗi truy vấn tìm kiếm hiện tại (`,c.jsx(n.code,{children:`''`}),` khi chưa đặt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSearch(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi tìm kiếm đang hoạt động (truy vấn đạt ngưỡng tối thiểu).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`searchpropsinclude`,children:`SearchPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Mảng phần tử đầu vào cần lọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Chuỗi từ khóa tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchColumns?: string[]`}),` — Danh sách tên cột/thuộc tính cụ thể để tìm kiếm (ghi đè `,c.jsx(n.code,{children:`columns`}),` dự phòng khi không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`searchOptions?: SearchOptions`}),` — Tùy chọn tìm kiếm bổ sung (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`delay`}),`, v.v.).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SearchInclude`}),` là bước đầu tiên trong chuỗi xử lý dữ liệu phản hồi của `,c.jsx(n.code,{children:`Table`}),` (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};