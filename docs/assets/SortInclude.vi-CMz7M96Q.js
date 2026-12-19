import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/SortInclude - Trợ giúp sắp xếp danh sách đa cột phản hồi`}),`
`,c.jsx(n.h1,{id:`lớp-sortinclude`,children:`Lớp SortInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`SortInclude<T = unknown>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` bao bọc `,c.jsx(n.code,{children:`sortList`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` bằng các thuộc tính `,c.jsx(n.code,{children:`computed`}),` của Vue để cung cấp sắp xếp phản hồi một cột và đa cột với ký hiệu tiền tố (`,c.jsx(n.code,{children:`-column`}),` / `,c.jsx(n.code,{children:`+column`}),`), bản đồ hướng theo đối tượng, đường dẫn thuộc tính lồng nhau, hàm so sánh tùy chỉnh và cơ chế ghi đè ưu tiên qua hàm khởi tạo.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đặc tả sắp xếp đa cột linh hoạt`}),` — hỗ trợ khóa cột đơn (`,c.jsx(n.code,{children:`'age'`}),`), ký hiệu tiền tố (`,c.jsx(n.code,{children:`'-age'`}),`, `,c.jsx(n.code,{children:`'+name'`}),`), mảng hoặc tuple `,c.jsx(n.code,{children:`readonly`}),` (`,c.jsx(n.code,{children:`['-category', '+name'] as const`}),`) và bản đồ hướng (`,c.jsx(n.code,{children:`{ category: 'asc', age: 'desc' }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi đè ưu tiên từ hàm khởi tạo`}),` — các tham số `,c.jsx(n.code,{children:`sort`}),` và `,c.jsx(n.code,{children:`sortDir`}),` của hàm khởi tạo (giá trị thường, `,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),` hoặc hàm getter) được ưu tiên cao hơn `,c.jsx(n.code,{children:`props.sort`}),` và `,c.jsx(n.code,{children:`props.sortDir`}),`, trong khi chuỗi rỗng tường minh `,c.jsx(n.code,{children:`''`}),` sẽ xóa trạng thái sắp xếp mà không quay về `,c.jsx(n.code,{children:`props.sort`}),` (hỗ trợ chu trình 3 trạng thái `,c.jsx(n.code,{children:`asc -> desc -> none`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sẵn sàng nối chuỗi xử lý (`,c.jsx(n.code,{children:`targetList`}),`)`]}),` — chấp nhận mảng tĩnh, `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter (ví dụ `,c.jsx(n.code,{children:`() => search.list`}),`), giữ nguyên mảng rỗng sau lọc (`,c.jsx(n.code,{children:`[]`}),`) thay vì quay về `,c.jsx(n.code,{children:`props.list`}),` chưa lọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ổn định tham chiếu và bất biến dữ liệu`}),` — ghi nhớ cả `,c.jsx(n.code,{children:`columns`}),` đã chuẩn hóa và `,c.jsx(n.code,{children:`sortedList`}),` trong Vue `,c.jsx(n.code,{children:`computed`}),`; không bao giờ làm thay đổi mảng gốc của bên gọi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sắp xếp tự nhiên và an toàn SSR`}),` — ủy quyền phép so sánh cho `,c.jsx(n.code,{children:`sortList`}),` (`,c.jsx(n.code,{children:`Intl.Collator`}),`, xử lý số, boolean, `,c.jsx(n.code,{children:`Date`}),`, đẩy giá trị nullish xuống cuối và bảo vệ đường dẫn khỏi prototype pollution) với đầu ra SSR xác định và không dùng biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly columns: ComputedRef<SortColumnItem[]>`}),` — Danh sách đã chuẩn hóa các đặc tả sắp xếp `,c.jsx(n.code,{children:`{ column, dir }`}),` đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly sortedList: ComputedRef<T[]>`}),` — Danh sách phần tử đã sắp xếp (hoặc bản sao nông của danh sách gốc) được lưu đệm.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trạng thái sắp xếp phản hồi trên `,c.jsx(n.code,{children:`targetList`}),` (hoặc `,c.jsx(n.code,{children:`props.list`}),`), xác định các cột và hướng sắp xếp từ tham số ưu tiên của hàm khởi tạo hoặc `,c.jsx(n.code,{children:`props`}),` của thành phần.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<SortPropsInclude<T>>`}),` — Thuộc tính sắp xếp của thành phần (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`sort`}),`, `,c.jsx(n.code,{children:`sortDir`}),`, `,c.jsx(n.code,{children:`sortFunction`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetList?: SortIncludeList<T>`}),` — Mảng danh sách ưu tiên tùy chọn, `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter trả về danh sách nguồn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort?: SortIncludeSort`}),` — Cột mục tiêu ưu tiên tùy chọn, `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter ghi đè `,c.jsx(n.code,{children:`props.sort`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortDir?: SortIncludeSortDir`}),` — Hướng sắp xếp ưu tiên tùy chọn (`,c.jsx(n.code,{children:`'asc' | 'desc'`}),`), `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter ghi đè `,c.jsx(n.code,{children:`props.sortDir`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`SortInclude<T>`}),` — Thực thể trợ giúp sắp xếp đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude } from '@dxtmisha/constructor'

const activeColumn = ref<string | undefined>('age')
const activeDir = ref<'asc' | 'desc' | undefined>('desc')

const sort = new SortInclude(
  props,
  () => search.list,
  activeColumn,
  activeDir
)
`})}),`
`,c.jsx(n.h3,{id:`trạng-thái-phản-hồi-và-getter`,children:`Trạng thái phản hồi và getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get column(): string | undefined`}),` — Trả về khóa cột sắp xếp chính đang hoạt động (`,c.jsx(n.code,{children:`columns.value[0]?.column`}),`) hoặc `,c.jsx(n.code,{children:`undefined`}),` khi không sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get dir(): SortDir`}),` — Trả về hướng sắp xếp chính đang hoạt động (`,c.jsx(n.code,{children:`'asc'`}),` hoặc `,c.jsx(n.code,{children:`'desc'`}),`), mặc định là `,c.jsx(n.code,{children:`'asc'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSort(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi có ít nhất một đặc tả cột sắp xếp hợp lệ đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[]`}),` — Trả về mảng `,c.jsx(n.code,{children:`sortedList.value`}),` đã lưu đệm (đã sắp xếp khi đang bật, hoặc bản sao bất biến của danh sách nguồn).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`sortcolumn`,children:`SortColumn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | readonly string[] | Record<string, SortDir>`}),` — Khóa cột đơn (có thể kèm tiền tố `,c.jsx(n.code,{children:`-`}),`/`,c.jsx(n.code,{children:`+`}),`), mảng/tuple các khóa cột hoặc bản đồ đối tượng ánh xạ khóa cột tới hướng sắp xếp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludelist`,children:`SortIncludeList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)`}),` — Kiểu danh sách nguồn được chấp nhận bởi tham số `,c.jsx(n.code,{children:`targetList`}),` của hàm khởi tạo.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludesort`,children:`SortIncludeSort`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)`}),` — Kiểu đặc tả cột ưu tiên được chấp nhận bởi tham số `,c.jsx(n.code,{children:`sort`}),` của hàm khởi tạo.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortincludesortdir`,children:`SortIncludeSortDir`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)`}),` — Kiểu hướng sắp xếp ưu tiên được chấp nhận bởi tham số `,c.jsx(n.code,{children:`sortDir`}),` của hàm khởi tạo.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`sortpropsinclude`,children:`SortPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Mảng phần tử đầu vào dùng khi `,c.jsx(n.code,{children:`targetList`}),` không được truyền hoặc trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort?: SortColumn`}),` — Cột hoặc đường dẫn thuộc tính dùng để sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortDir?: SortDir`}),` — Hướng sắp xếp mặc định (`,c.jsx(n.code,{children:`'asc'`}),` hoặc `,c.jsx(n.code,{children:`'desc'`}),`) áp dụng cho các cột không có tiền tố `,c.jsx(n.code,{children:`-`}),`/`,c.jsx(n.code,{children:`+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sortFunction?: SortFunction<T>`}),` — Hàm so sánh tùy chỉnh `,c.jsx(n.code,{children:`(a, b, column?, dir?) => number`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SortInclude`}),` là lõi sắp xếp nền tảng trong `,c.jsx(n.code,{children:`Table`}),` (được kế thừa bởi `,c.jsx(n.code,{children:`TableSort`}),`) và nằm ở giai đoạn giữa trong chuỗi xử lý dữ liệu phản hồi (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude, type SortPropsInclude, type SortColumn } from '@dxtmisha/constructor'
import type { SortColumnItem, SortDir } from '@dxtmisha/functional'

export class CustomTableSort<T = unknown> extends SortInclude<T> {
  readonly sortColumn = ref<SortColumn | undefined>()
  readonly sortDirection = ref<SortDir | undefined>()

  constructor(
    props: Readonly<SortPropsInclude<T>>,
    targetList?: () => readonly T[] | undefined
  ) {
    super(
      props,
      targetList,
      () => this.sortColumn.value,
      () => this.sortDirection.value
    )
  }

  readonly onSort = (item: SortColumnItem): void => {
    this.sortColumn.value = item.column ?? ''
    this.sortDirection.value = item.dir
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};