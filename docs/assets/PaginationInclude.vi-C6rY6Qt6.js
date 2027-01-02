import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/PaginationInclude - Trợ giúp phân trang danh sách phía máy khách`}),`
`,c.jsx(t.h1,{id:`lớp-paginationinclude`,children:`Lớp PaginationInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`PaginationInclude<T = unknown>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` đóng gói logic phân trang phản hồi phía máy khách — tính toán giới hạn số dòng nguyên (`,c.jsx(t.code,{children:`rows`}),`), tổng số trang (`,c.jsx(t.code,{children:`max`}),`), trang hiện tại được kẹp trong giới hạn (`,c.jsx(t.code,{children:`page`}),`) và lát cắt danh sách được ghi nhớ (`,c.jsx(t.code,{children:`list`}),`) từ `,c.jsx(t.code,{children:`props.list`}),` hoặc nguồn `,c.jsx(t.code,{children:`targetList`}),` nối tiếp.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kết nối chuỗi dữ liệu qua `,c.jsx(t.code,{children:`targetList`})]}),` — chấp nhận mảng tĩnh hoặc hàm gọi lại phản hồi (ví dụ: `,c.jsx(t.code,{children:`() => sort.getList()`}),` hoặc `,c.jsx(t.code,{children:`() => search.list`}),`), giữ nguyên mảng rỗng (`,c.jsx(t.code,{children:`[]`}),`) khi lọc không có kết quả thay vì quay lại `,c.jsx(t.code,{children:`props.list`}),` chưa lọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi nhớ lát cắt và ổn định tham chiếu`}),` — lưu đệm lát cắt trang trong Vue `,c.jsx(t.code,{children:`computed`}),` (`,c.jsx(t.code,{children:`listComputed`}),`), tránh gọi `,c.jsx(t.code,{children:`.slice()`}),` dư thừa và đảm bảo tham chiếu mảng ổn định qua nhiều lần đọc khi dữ liệu đầu vào không đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa biên số nguyên an toàn`}),` — phân tích `,c.jsx(t.code,{children:`page`}),` và `,c.jsx(t.code,{children:`rows`}),` dạng số hoặc chuỗi bằng `,c.jsx(t.code,{children:`toNumberPositive`}),` kết hợp `,c.jsx(t.code,{children:`Math.floor`}),`, kẹp `,c.jsx(t.code,{children:`page`}),` trong `,c.jsx(t.code,{children:`[1, max]`}),` và tắt phân trang sạch sẽ khi `,c.jsx(t.code,{children:`rows`}),` bằng `,c.jsx(t.code,{children:`0`}),`, âm, `,c.jsx(t.code,{children:`NaN`}),`, hoặc `,c.jsx(t.code,{children:`Infinity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ thuộc tính linh hoạt `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận đối tượng thường/phản hồi, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter mà không phá vỡ khả năng tương thích ngược.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bất biến dữ liệu và đẳng cấu SSR`}),` — không bao giờ làm thay đổi mảng nguồn của bên gọi và thực thi tất định trong kết xuất phía máy chủ mà không dùng biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trạng thái phân trang phản hồi gắn với `,c.jsx(t.code,{children:`props`}),` và nguồn danh sách ghi đè `,c.jsx(t.code,{children:`targetList`}),` tùy chọn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<PaginationPropsInclude<T>>>`}),` — Thuộc tính phân trang (đối tượng thường/phản hồi, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetList?: T[] | (() => T[] | undefined)`}),` — Mảng danh sách ghi đè hoặc hàm getter phản hồi tùy chọn (ví dụ: đầu ra đã lọc/sắp xếp).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`PaginationInclude<T>`}),` — Thực thể trợ giúp phân trang đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PaginationInclude } from '@dxtmisha/constructor'

const pagination = new PaginationInclude(
  props,
  () => sort.getList()
)
`})}),`
`,c.jsx(t.h3,{id:`các-getter-phản-hồi`,children:`Các getter phản hồi`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): T[]`}),` — Trả về lát cắt trang đã ghi nhớ cho `,c.jsx(t.code,{children:`page`}),` và `,c.jsx(t.code,{children:`rows`}),` hiện tại, hoặc toàn bộ danh sách nguồn khi `,c.jsx(t.code,{children:`rows === 0`}),` hoặc `,c.jsx(t.code,{children:`sourceList.length <= rows`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get max(): number`}),` — Trả về tổng số trang khả dụng (`,c.jsx(t.code,{children:`Math.ceil(sourceList.length / rows)`}),` khi `,c.jsx(t.code,{children:`rows > 0`}),` và danh sách không rỗng; ngược lại là `,c.jsx(t.code,{children:`1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get page(): number`}),` — Trả về số trang hiện tại dạng số nguyên nằm trong đoạn `,c.jsx(t.code,{children:`[1, max]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get rows(): number`}),` — Trả về số dòng nguyên trên mỗi trang, hoặc `,c.jsx(t.code,{children:`0`}),` khi tắt phân trang.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`paginationpropsinclude`,children:`PaginationPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Mảng phần tử đầu vào được dùng khi không truyền `,c.jsx(t.code,{children:`targetList`}),` hoặc khi `,c.jsx(t.code,{children:`targetList`}),` trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number | string`}),` — Số trang yêu cầu tính từ 1 (mặc định `,c.jsx(t.code,{children:`1`}),`, làm tròn xuống và kẹp trong `,c.jsx(t.code,{children:`[1, max]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rows?: number | string`}),` — Số lượng phần tử yêu cầu trên mỗi trang (`,c.jsx(t.code,{children:`0`}),` hoặc giá trị không dương sẽ hiển thị toàn bộ danh sách).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PaginationInclude`}),` được nối ở bước cuối của chuỗi xử lý dữ liệu phản hồi trong `,c.jsx(t.code,{children:`Table`}),` (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'
import { PaginationInclude, type TableRowItem } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    pagination: {
      item: PaginationInclude,
      canCreate: () => isFilled(this.props.list),
      parameters: () => [
        this.props,
        () => this.i('sort').getList()
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};