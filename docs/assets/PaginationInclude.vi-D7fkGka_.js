import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/PaginationInclude - Trợ giúp phân trang danh sách phía máy khách`}),`
`,c.jsx(n.h1,{id:`lớp-paginationinclude`,children:`Lớp PaginationInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PaginationInclude<T = unknown>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` đóng gói logic phân trang phản hồi phía máy khách — tính toán giới hạn số dòng nguyên (`,c.jsx(n.code,{children:`rows`}),`), tổng số trang (`,c.jsx(n.code,{children:`max`}),`), trang hiện tại được kẹp trong giới hạn (`,c.jsx(n.code,{children:`page`}),`) và lát cắt danh sách được ghi nhớ (`,c.jsx(n.code,{children:`list`}),`) từ `,c.jsx(n.code,{children:`props.list`}),` hoặc nguồn `,c.jsx(n.code,{children:`targetList`}),` nối tiếp.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kết nối chuỗi dữ liệu qua `,c.jsx(n.code,{children:`targetList`})]}),` — chấp nhận mảng tĩnh hoặc hàm gọi lại phản hồi (ví dụ: `,c.jsx(n.code,{children:`() => sort.getList()`}),` hoặc `,c.jsx(n.code,{children:`() => search.list`}),`), giữ nguyên mảng rỗng (`,c.jsx(n.code,{children:`[]`}),`) khi lọc không có kết quả thay vì quay lại `,c.jsx(n.code,{children:`props.list`}),` chưa lọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi nhớ lát cắt và ổn định tham chiếu`}),` — lưu đệm lát cắt trang trong Vue `,c.jsx(n.code,{children:`computed`}),` (`,c.jsx(n.code,{children:`listComputed`}),`), tránh gọi `,c.jsx(n.code,{children:`.slice()`}),` dư thừa và đảm bảo tham chiếu mảng ổn định qua nhiều lần đọc khi dữ liệu đầu vào không đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa biên số nguyên an toàn`}),` — phân tích `,c.jsx(n.code,{children:`page`}),` và `,c.jsx(n.code,{children:`rows`}),` dạng số hoặc chuỗi bằng `,c.jsx(n.code,{children:`toNumberPositive`}),` kết hợp `,c.jsx(n.code,{children:`Math.floor`}),`, kẹp `,c.jsx(n.code,{children:`page`}),` trong `,c.jsx(n.code,{children:`[1, max]`}),` và tắt phân trang sạch sẽ khi `,c.jsx(n.code,{children:`rows`}),` bằng `,c.jsx(n.code,{children:`0`}),`, âm, `,c.jsx(n.code,{children:`NaN`}),`, hoặc `,c.jsx(n.code,{children:`Infinity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ thuộc tính linh hoạt `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận đối tượng thường/phản hồi, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter mà không phá vỡ khả năng tương thích ngược.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bất biến dữ liệu và đẳng cấu SSR`}),` — không bao giờ làm thay đổi mảng nguồn của bên gọi và thực thi tất định trong kết xuất phía máy chủ mà không dùng biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trạng thái phân trang phản hồi gắn với `,c.jsx(n.code,{children:`props`}),` và nguồn danh sách ghi đè `,c.jsx(n.code,{children:`targetList`}),` tùy chọn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<PaginationPropsInclude<T>>>`}),` — Thuộc tính phân trang (đối tượng thường/phản hồi, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetList?: T[] | (() => T[] | undefined)`}),` — Mảng danh sách ghi đè hoặc hàm getter phản hồi tùy chọn (ví dụ: đầu ra đã lọc/sắp xếp).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`PaginationInclude<T>`}),` — Thực thể trợ giúp phân trang đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PaginationInclude } from '@dxtmisha/constructor'

const pagination = new PaginationInclude(
  props,
  () => sort.getList()
)
`})}),`
`,c.jsx(n.h3,{id:`các-getter-phản-hồi`,children:`Các getter phản hồi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): T[]`}),` — Trả về lát cắt trang đã ghi nhớ cho `,c.jsx(n.code,{children:`page`}),` và `,c.jsx(n.code,{children:`rows`}),` hiện tại, hoặc toàn bộ danh sách nguồn khi `,c.jsx(n.code,{children:`rows === 0`}),` hoặc `,c.jsx(n.code,{children:`sourceList.length <= rows`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get max(): number`}),` — Trả về tổng số trang khả dụng (`,c.jsx(n.code,{children:`Math.ceil(sourceList.length / rows)`}),` khi `,c.jsx(n.code,{children:`rows > 0`}),` và danh sách không rỗng; ngược lại là `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get page(): number`}),` — Trả về số trang hiện tại dạng số nguyên nằm trong đoạn `,c.jsx(n.code,{children:`[1, max]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get rows(): number`}),` — Trả về số dòng nguyên trên mỗi trang, hoặc `,c.jsx(n.code,{children:`0`}),` khi tắt phân trang.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`paginationpropsinclude`,children:`PaginationPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: T[]`}),` — Mảng phần tử đầu vào được dùng khi không truyền `,c.jsx(n.code,{children:`targetList`}),` hoặc khi `,c.jsx(n.code,{children:`targetList`}),` trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`page?: number | string`}),` — Số trang yêu cầu tính từ 1 (mặc định `,c.jsx(n.code,{children:`1`}),`, làm tròn xuống và kẹp trong `,c.jsx(n.code,{children:`[1, max]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rows?: number | string`}),` — Số lượng phần tử yêu cầu trên mỗi trang (`,c.jsx(n.code,{children:`0`}),` hoặc giá trị không dương sẽ hiển thị toàn bộ danh sách).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PaginationInclude`}),` được nối ở bước cuối của chuỗi xử lý dữ liệu phản hồi trong `,c.jsx(n.code,{children:`Table`}),` (`,c.jsx(n.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};