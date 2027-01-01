import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/LabelHighlightInclude - Trợ giúp kết xuất nhãn có làm nổi bật`}),`
`,c.jsx(t.h1,{id:`lớp-labelhighlightinclude`,children:`Lớp LabelHighlightInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LabelHighlightInclude`}),` kế thừa `,c.jsx(t.code,{children:`LabelInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, bổ sung khả năng khớp chuỗi con không phân biệt chữ hoa/thường, đối chiếu siêu dữ liệu tìm kiếm (`,c.jsx(t.code,{children:`value`}),` và `,c.jsx(t.code,{children:`search`}),`), kiểm tra hiển thị khi lọc (`,c.jsx(t.code,{children:`isHighlight`}),`) và kết xuất nhãn được làm nổi bật theo cơ chế phản hồi.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Cảnh báo (HTML thô & XSS):`}),` Khi chế độ làm nổi bật được kích hoạt, giá trị `,c.jsx(t.code,{children:`props.label`}),` được chèn trực tiếp vào chuỗi HTML thô và kết xuất qua `,c.jsx(t.code,{children:`innerHTML`}),` (thông qua `,c.jsx(t.code,{children:`LabelInclude`}),`) mà không tự động thoát ký tự hay làm sạch (sanitize). Nhà phát triển phải tự kiểm tra và làm sạch dữ liệu không đáng tin cậy trước khi truyền vào để ngăn ngừa lỗ hổng XSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kế thừa đầy đủ tính năng của `,c.jsx(t.code,{children:`LabelInclude`})]}),` — giữ nguyên vị từ tĩnh `,c.jsx(t.code,{children:`is`}),`, mã định danh ổn định `,c.jsx(t.code,{children:`id`}),`, kết xuất slot, phần tử bổ sung, tích hợp lười với `,c.jsx(t.code,{children:`skeleton`}),` và đẳng cấu SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ chuỗi khoảng trắng và ngưỡng độ dài`}),` — chuẩn hóa `,c.jsx(t.code,{children:`props.highlight`}),` bằng `,c.jsx(t.code,{children:`.trim()`}),` và chỉ kích hoạt lọc/làm nổi bật khi chuỗi sau khi cắt khoảng trắng đạt `,c.jsx(t.code,{children:`highlightLengthStart`}),` (mặc định `,c.jsx(t.code,{children:`2`}),`), tránh ẩn toàn bộ mục khi người dùng chỉ nhập dấu cách.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thoát ký tự RegExp an toàn`}),` — tạo biểu thức chính quy qua `,c.jsx(t.code,{children:`getExp(highlight, 'i')`}),`, xử lý an toàn các ký tự đặc biệt (`,c.jsx(t.code,{children:`C++`}),`, `,c.jsx(t.code,{children:`$10`}),`, `,c.jsx(t.code,{children:`a.b`}),`, `,c.jsx(t.code,{children:`+84`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Làm nổi bật dự phòng theo siêu dữ liệu`}),` — ưu tiên khớp trong `,c.jsx(t.code,{children:`props.label`}),`, và làm nổi bật toàn bộ nhãn nếu `,c.jsx(t.code,{children:`props.value`}),` (bao gồm số `,c.jsx(t.code,{children:`0`}),`) hoặc `,c.jsx(t.code,{children:`props.search`}),` khớp với từ khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — hoạt động linh hoạt với đối tượng thường, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter thông qua kế thừa `,c.jsx(t.code,{children:`LabelInclude<LabelHighlightProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp trợ giúp nhãn có làm nổi bật và truyền tham chiếu phản hồi `,c.jsx(t.code,{children:`computed(() => this.getLabel())`}),` vào hàm khởi tạo của lớp cha `,c.jsx(t.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>`}),` — Thuộc tính thành phần (đối tượng thường, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(t.code,{children:`__label`}),` và `,c.jsx(t.code,{children:`__highlight`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Các lớp CSS bổ sung áp dụng cho phần tử bao bọc nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelHighlightSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(t.code,{children:`default`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Hàm gọi lại tùy chọn trả về các phần tử VNode bổ sung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`LabelHighlightInclude`}),` — Thực thể trợ giúp nhãn có làm nổi bật đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelHighlightInclude } from '@dxtmisha/constructor'

const label = new LabelHighlightInclude(
  props,
  new DesignName('d1.listItem'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsx(t.h3,{id:`khớp-và-lọc`,children:`Khớp và lọc`}),`
`,c.jsx(t.h4,{id:`ishighlight`,children:c.jsx(t.code,{children:`isHighlight`})}),`
`,c.jsxs(t.p,{children:[`Xác định xem mục có khớp với truy vấn làm nổi bật đang hoạt động hay không (hoặc chế độ làm nổi bật chưa kích hoạt do chuỗi sau khi cắt khoảng trắng bị rỗng hoặc ngắn hơn `,c.jsx(t.code,{children:`highlightLengthStart`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu làm nổi bật không hoạt động hoặc có khớp trong `,c.jsx(t.code,{children:`props.label`}),`, `,c.jsx(t.code,{children:`props.value`}),`, hay `,c.jsx(t.code,{children:`props.search`}),`; ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const visibleInFilter = label.isHighlight()
`})}),`
`,c.jsxs(t.h3,{id:`api-kế-thừa-labelinclude`,children:[`API kế thừa (`,c.jsx(t.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Kiểm tra xem nhãn hoặc slot có nội dung hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Kiểm tra trạng thái hiển thị của nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Trả về `,c.jsx(t.code,{children:`props.labelId`}),` hoặc mã định danh dự phòng được tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Kết xuất phần tử bao bọc nhãn với đoạn văn bản được làm nổi bật hoặc văn bản thuần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`labelhighlightprops`,children:`LabelHighlightProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Văn bản hoặc giá trị số của nhãn (kế thừa từ `,c.jsx(t.code,{children:`LabelProps`}),`). Được kết xuất trực tiếp dưới dạng HTML thô qua `,c.jsx(t.code,{children:`innerHTML`}),` khi chế độ làm nổi bật kích hoạt — bên gọi phải tự làm sạch dữ liệu không đáng tin cậy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Mã định danh tùy chỉnh cho phần tử nhãn (kế thừa từ `,c.jsx(t.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlight?: string`}),` — Chuỗi từ khóa tìm kiếm cần đối chiếu và làm nổi bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`highlightLengthStart?: number`}),` — Độ dài tối thiểu của chuỗi tìm kiếm đã cắt khoảng trắng để kích hoạt làm nổi bật (mặc định `,c.jsx(t.code,{children:`2`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: any`}),` — Giá trị liên kết của mục được kiểm tra khi `,c.jsx(t.code,{children:`label`}),` không khớp trực tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: string`}),` — Chuỗi siêu dữ liệu tìm kiếm bổ sung (bí danh, mã quốc gia, tên bản địa hóa).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelhighlightslots`,children:`LabelHighlightSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Slot mặc định cho nội dung HTML tùy chỉnh của nhãn (mở rộng `,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelHighlightInclude`}),` được tích hợp trong `,c.jsx(t.code,{children:`ListItem`}),` (và lớp con `,c.jsx(t.code,{children:`NavigationItem`}),`) để kết hợp làm nổi bật trực quan với khả năng lọc hiển thị `,c.jsx(t.code,{children:`filterMode`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelHighlightInclude } from '@dxtmisha/constructor'

export class CustomListItem extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelHighlightInclude,
      canCreate: () => LabelHighlightInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }

  isRender(): boolean {
    if (!this.props.filterMode) {
      return true
    }

    return this.callInstance('label', item => item.isHighlight(), true)
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};