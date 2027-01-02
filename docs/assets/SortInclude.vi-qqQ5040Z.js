import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/SortInclude - Trợ giúp sắp xếp danh sách đa cột phản hồi`}),`
`,c.jsx(t.h1,{id:`lớp-sortinclude`,children:`Lớp SortInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SortInclude<T = unknown>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` bao bọc `,c.jsx(t.code,{children:`sortList`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` bằng các thuộc tính `,c.jsx(t.code,{children:`computed`}),` của Vue để cung cấp sắp xếp phản hồi một cột và đa cột với ký hiệu tiền tố (`,c.jsx(t.code,{children:`-column`}),` / `,c.jsx(t.code,{children:`+column`}),`), bản đồ hướng theo đối tượng, đường dẫn thuộc tính lồng nhau, hàm so sánh tùy chỉnh và cơ chế ghi đè ưu tiên qua hàm khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đặc tả sắp xếp đa cột linh hoạt`}),` — hỗ trợ khóa cột đơn (`,c.jsx(t.code,{children:`'age'`}),`), ký hiệu tiền tố (`,c.jsx(t.code,{children:`'-age'`}),`, `,c.jsx(t.code,{children:`'+name'`}),`), mảng hoặc tuple `,c.jsx(t.code,{children:`readonly`}),` (`,c.jsx(t.code,{children:`['-category', '+name'] as const`}),`) và bản đồ hướng (`,c.jsx(t.code,{children:`{ category: 'asc', age: 'desc' }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi đè ưu tiên từ hàm khởi tạo`}),` — các tham số `,c.jsx(t.code,{children:`sort`}),` và `,c.jsx(t.code,{children:`sortDir`}),` của hàm khởi tạo (giá trị thường, `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),` hoặc hàm getter) được ưu tiên cao hơn `,c.jsx(t.code,{children:`props.sort`}),` và `,c.jsx(t.code,{children:`props.sortDir`}),`, trong khi chuỗi rỗng tường minh `,c.jsx(t.code,{children:`''`}),` sẽ xóa trạng thái sắp xếp mà không quay về `,c.jsx(t.code,{children:`props.sort`}),` (hỗ trợ chu trình 3 trạng thái `,c.jsx(t.code,{children:`asc -> desc -> none`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Sẵn sàng nối chuỗi xử lý (`,c.jsx(t.code,{children:`targetList`}),`)`]}),` — chấp nhận mảng tĩnh, `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter (ví dụ `,c.jsx(t.code,{children:`() => search.list`}),`), giữ nguyên mảng rỗng sau lọc (`,c.jsx(t.code,{children:`[]`}),`) thay vì quay về `,c.jsx(t.code,{children:`props.list`}),` chưa lọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ổn định tham chiếu và bất biến dữ liệu`}),` — ghi nhớ cả `,c.jsx(t.code,{children:`columns`}),` đã chuẩn hóa và `,c.jsx(t.code,{children:`sortedList`}),` trong Vue `,c.jsx(t.code,{children:`computed`}),`; không bao giờ làm thay đổi mảng gốc của bên gọi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sắp xếp tự nhiên và an toàn SSR`}),` — ủy quyền phép so sánh cho `,c.jsx(t.code,{children:`sortList`}),` (`,c.jsx(t.code,{children:`Intl.Collator`}),`, xử lý số, boolean, `,c.jsx(t.code,{children:`Date`}),`, đẩy giá trị nullish xuống cuối và bảo vệ đường dẫn khỏi prototype pollution) với đầu ra SSR xác định và không dùng biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly columns: ComputedRef<SortColumnItem[]>`}),` — Danh sách đã chuẩn hóa các đặc tả sắp xếp `,c.jsx(t.code,{children:`{ column, dir }`}),` đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly sortedList: ComputedRef<T[]>`}),` — Danh sách phần tử đã sắp xếp (hoặc bản sao nông của danh sách gốc) được lưu đệm.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trạng thái sắp xếp phản hồi trên `,c.jsx(t.code,{children:`targetList`}),` (hoặc `,c.jsx(t.code,{children:`props.list`}),`), xác định các cột và hướng sắp xếp từ tham số ưu tiên của hàm khởi tạo hoặc `,c.jsx(t.code,{children:`props`}),` của thành phần.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<SortPropsInclude<T>>`}),` — Thuộc tính sắp xếp của thành phần (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`sort`}),`, `,c.jsx(t.code,{children:`sortDir`}),`, `,c.jsx(t.code,{children:`sortFunction`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetList?: SortIncludeList<T>`}),` — Mảng danh sách ưu tiên tùy chọn, `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter trả về danh sách nguồn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort?: SortIncludeSort`}),` — Cột mục tiêu ưu tiên tùy chọn, `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter ghi đè `,c.jsx(t.code,{children:`props.sort`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortDir?: SortIncludeSortDir`}),` — Hướng sắp xếp ưu tiên tùy chọn (`,c.jsx(t.code,{children:`'asc' | 'desc'`}),`), `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` phản hồi hoặc hàm getter ghi đè `,c.jsx(t.code,{children:`props.sortDir`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`SortInclude<T>`}),` — Thực thể trợ giúp sắp xếp đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(t.h3,{id:`trạng-thái-phản-hồi-và-getter`,children:`Trạng thái phản hồi và getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get column(): string | undefined`}),` — Trả về khóa cột sắp xếp chính đang hoạt động (`,c.jsx(t.code,{children:`columns.value[0]?.column`}),`) hoặc `,c.jsx(t.code,{children:`undefined`}),` khi không sắp xếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get dir(): SortDir`}),` — Trả về hướng sắp xếp chính đang hoạt động (`,c.jsx(t.code,{children:`'asc'`}),` hoặc `,c.jsx(t.code,{children:`'desc'`}),`), mặc định là `,c.jsx(t.code,{children:`'asc'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSort(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi có ít nhất một đặc tả cột sắp xếp hợp lệ đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[]`}),` — Trả về mảng `,c.jsx(t.code,{children:`sortedList.value`}),` đã lưu đệm (đã sắp xếp khi đang bật, hoặc bản sao bất biến của danh sách nguồn).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`sortcolumn`,children:`SortColumn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | readonly string[] | Record<string, SortDir>`}),` — Khóa cột đơn (có thể kèm tiền tố `,c.jsx(t.code,{children:`-`}),`/`,c.jsx(t.code,{children:`+`}),`), mảng/tuple các khóa cột hoặc bản đồ đối tượng ánh xạ khóa cột tới hướng sắp xếp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludelist`,children:`SortIncludeList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)`}),` — Kiểu danh sách nguồn được chấp nhận bởi tham số `,c.jsx(t.code,{children:`targetList`}),` của hàm khởi tạo.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludesort`,children:`SortIncludeSort`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)`}),` — Kiểu đặc tả cột ưu tiên được chấp nhận bởi tham số `,c.jsx(t.code,{children:`sort`}),` của hàm khởi tạo.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludesortdir`,children:`SortIncludeSortDir`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)`}),` — Kiểu hướng sắp xếp ưu tiên được chấp nhận bởi tham số `,c.jsx(t.code,{children:`sortDir`}),` của hàm khởi tạo.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortpropsinclude`,children:`SortPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Mảng phần tử đầu vào dùng khi `,c.jsx(t.code,{children:`targetList`}),` không được truyền hoặc trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort?: SortColumn`}),` — Cột hoặc đường dẫn thuộc tính dùng để sắp xếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortDir?: SortDir`}),` — Hướng sắp xếp mặc định (`,c.jsx(t.code,{children:`'asc'`}),` hoặc `,c.jsx(t.code,{children:`'desc'`}),`) áp dụng cho các cột không có tiền tố `,c.jsx(t.code,{children:`-`}),`/`,c.jsx(t.code,{children:`+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortFunction?: SortFunction<T>`}),` — Hàm so sánh tùy chỉnh `,c.jsx(t.code,{children:`(a, b, column?, dir?) => number`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SortInclude`}),` là lõi sắp xếp nền tảng trong `,c.jsx(t.code,{children:`Table`}),` (được kế thừa bởi `,c.jsx(t.code,{children:`TableSort`}),`) và nằm ở giai đoạn giữa trong chuỗi xử lý dữ liệu phản hồi (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};