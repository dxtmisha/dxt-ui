import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/LabelHighlightInclude - Trợ giúp kết xuất nhãn có làm nổi bật`}),`
`,c.jsx(n.h1,{id:`lớp-labelhighlightinclude`,children:`Lớp LabelHighlightInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LabelHighlightInclude`}),` kế thừa `,c.jsx(n.code,{children:`LabelInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, bổ sung khả năng khớp chuỗi con không phân biệt chữ hoa/thường, đối chiếu siêu dữ liệu tìm kiếm (`,c.jsx(n.code,{children:`value`}),` và `,c.jsx(n.code,{children:`search`}),`), kiểm tra hiển thị khi lọc (`,c.jsx(n.code,{children:`isHighlight`}),`) và kết xuất nhãn được làm nổi bật theo cơ chế phản hồi.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Cảnh báo (HTML thô & XSS):`}),` Khi chế độ làm nổi bật được kích hoạt, giá trị `,c.jsx(n.code,{children:`props.label`}),` được chèn trực tiếp vào chuỗi HTML thô và kết xuất qua `,c.jsx(n.code,{children:`innerHTML`}),` (thông qua `,c.jsx(n.code,{children:`LabelInclude`}),`) mà không tự động thoát ký tự hay làm sạch (sanitize). Nhà phát triển phải tự kiểm tra và làm sạch dữ liệu không đáng tin cậy trước khi truyền vào để ngăn ngừa lỗ hổng XSS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kế thừa đầy đủ tính năng của `,c.jsx(n.code,{children:`LabelInclude`})]}),` — giữ nguyên vị từ tĩnh `,c.jsx(n.code,{children:`is`}),`, mã định danh ổn định `,c.jsx(n.code,{children:`id`}),`, kết xuất slot, phần tử bổ sung, tích hợp lười với `,c.jsx(n.code,{children:`skeleton`}),` và đẳng cấu SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ chuỗi khoảng trắng và ngưỡng độ dài`}),` — chuẩn hóa `,c.jsx(n.code,{children:`props.highlight`}),` bằng `,c.jsx(n.code,{children:`.trim()`}),` và chỉ kích hoạt lọc/làm nổi bật khi chuỗi sau khi cắt khoảng trắng đạt `,c.jsx(n.code,{children:`highlightLengthStart`}),` (mặc định `,c.jsx(n.code,{children:`2`}),`), tránh ẩn toàn bộ mục khi người dùng chỉ nhập dấu cách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thoát ký tự RegExp an toàn`}),` — tạo biểu thức chính quy qua `,c.jsx(n.code,{children:`getExp(highlight, 'i')`}),`, xử lý an toàn các ký tự đặc biệt (`,c.jsx(n.code,{children:`C++`}),`, `,c.jsx(n.code,{children:`$10`}),`, `,c.jsx(n.code,{children:`a.b`}),`, `,c.jsx(n.code,{children:`+84`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Làm nổi bật dự phòng theo siêu dữ liệu`}),` — ưu tiên khớp trong `,c.jsx(n.code,{children:`props.label`}),`, và làm nổi bật toàn bộ nhãn nếu `,c.jsx(n.code,{children:`props.value`}),` (bao gồm số `,c.jsx(n.code,{children:`0`}),`) hoặc `,c.jsx(n.code,{children:`props.search`}),` khớp với từ khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — hoạt động linh hoạt với đối tượng thường, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter thông qua kế thừa `,c.jsx(n.code,{children:`LabelInclude<LabelHighlightProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp trợ giúp nhãn có làm nổi bật và truyền tham chiếu phản hồi `,c.jsx(n.code,{children:`computed(() => this.getLabel())`}),` vào hàm khởi tạo của lớp cha `,c.jsx(n.code,{children:`LabelInclude`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<LabelHighlightProps & SkeletonPropsInclude>`}),` — Thuộc tính thành phần (đối tượng thường, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(n.code,{children:`__label`}),` và `,c.jsx(n.code,{children:`__highlight`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Các lớp CSS bổ sung áp dụng cho phần tử bao bọc nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelHighlightSlots`}),` — Đối tượng slot Vue tùy chọn chứa slot `,c.jsx(n.code,{children:`default`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Hàm gọi lại tùy chọn trả về các phần tử VNode bổ sung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`LabelHighlightInclude`}),` — Thực thể trợ giúp nhãn có làm nổi bật đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsx(n.h3,{id:`khớp-và-lọc`,children:`Khớp và lọc`}),`
`,c.jsx(n.h4,{id:`ishighlight`,children:c.jsx(n.code,{children:`isHighlight`})}),`
`,c.jsxs(n.p,{children:[`Xác định xem mục có khớp với truy vấn làm nổi bật đang hoạt động hay không (hoặc chế độ làm nổi bật chưa kích hoạt do chuỗi sau khi cắt khoảng trắng bị rỗng hoặc ngắn hơn `,c.jsx(n.code,{children:`highlightLengthStart`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu làm nổi bật không hoạt động hoặc có khớp trong `,c.jsx(n.code,{children:`props.label`}),`, `,c.jsx(n.code,{children:`props.value`}),`, hay `,c.jsx(n.code,{children:`props.search`}),`; ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const visibleInFilter = label.isHighlight()
`})}),`
`,c.jsxs(n.h3,{id:`api-kế-thừa-labelinclude`,children:[`API kế thừa (`,c.jsx(n.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Kiểm tra xem nhãn hoặc slot có nội dung hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Kiểm tra trạng thái hiển thị của nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Trả về `,c.jsx(n.code,{children:`props.labelId`}),` hoặc mã định danh dự phòng được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Kết xuất phần tử bao bọc nhãn với đoạn văn bản được làm nổi bật hoặc văn bản thuần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`labelhighlightprops`,children:`LabelHighlightProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Văn bản hoặc giá trị số của nhãn (kế thừa từ `,c.jsx(n.code,{children:`LabelProps`}),`). Được kết xuất trực tiếp dưới dạng HTML thô qua `,c.jsx(n.code,{children:`innerHTML`}),` khi chế độ làm nổi bật kích hoạt — bên gọi phải tự làm sạch dữ liệu không đáng tin cậy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Mã định danh tùy chỉnh cho phần tử nhãn (kế thừa từ `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlight?: string`}),` — Chuỗi từ khóa tìm kiếm cần đối chiếu và làm nổi bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightLengthStart?: number`}),` — Độ dài tối thiểu của chuỗi tìm kiếm đã cắt khoảng trắng để kích hoạt làm nổi bật (mặc định `,c.jsx(n.code,{children:`2`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: any`}),` — Giá trị liên kết của mục được kiểm tra khi `,c.jsx(n.code,{children:`label`}),` không khớp trực tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: string`}),` — Chuỗi siêu dữ liệu tìm kiếm bổ sung (bí danh, mã quốc gia, tên bản địa hóa).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelhighlightslots`,children:`LabelHighlightSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Slot mặc định cho nội dung HTML tùy chỉnh của nhãn (mở rộng `,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelHighlightInclude`}),` được tích hợp trong `,c.jsx(n.code,{children:`ListItem`}),` (và lớp con `,c.jsx(n.code,{children:`NavigationItem`}),`) để kết hợp làm nổi bật trực quan với khả năng lọc hiển thị `,c.jsx(n.code,{children:`filterMode`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};