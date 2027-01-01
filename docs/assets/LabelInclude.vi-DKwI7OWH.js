import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/LabelInclude - Trợ giúp kết xuất nhãn`}),`
`,c.jsx(n.h1,{id:`lớp-labelinclude`,children:`Lớp LabelInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LabelInclude`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích tích hợp (Inclusion Class)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, dùng để kiểm tra sự tồn tại của nhãn, xác định mã định danh phần tử ổn định cho thuộc tính trợ năng (`,c.jsx(n.code,{children:`aria-labelledby`}),`), áp dụng lớp CSS của skeleton khi đang tải và kết xuất VNode nhãn từ props, slot, nội dung thay thế phản hồi và các phần tử con bổ sung.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị từ kiểm tra tĩnh`}),` — cung cấp `,c.jsx(n.code,{children:`LabelInclude.is(props, slots)`}),` cho cơ chế khởi tạo lười (`,c.jsx(n.code,{children:`canCreate`}),`) trong các lớp điều phối `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` mà không cấp phát thực thể thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu tổng quát mở rộng cho Props`}),` — hỗ trợ `,c.jsx(n.code,{children:`Props extends LabelProps & SkeletonPropsInclude`}),` giúp các lớp con (`,c.jsx(n.code,{children:`LabelHighlightInclude`}),`, `,c.jsx(n.code,{children:`LabelNumberInclude`}),`) kế thừa `,c.jsx(n.code,{children:`this.getProps()`}),` có kiểu chặt chẽ mà không cần ép kiểu thủ công.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầu vào phản hồi linh hoạt`}),` — chấp nhận đối tượng thường, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter thông qua `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` cho `,c.jsx(n.code,{children:`props`}),`, `,c.jsx(n.code,{children:`skeleton`}),` và `,c.jsx(n.code,{children:`tag`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Bảo toàn giá trị số `,c.jsx(n.code,{children:`0`})]}),` — sử dụng `,c.jsx(n.code,{children:`isFilledOrNumber`}),` để số `,c.jsx(n.code,{children:`0`}),` và chuỗi `,c.jsx(n.code,{children:`'0'`}),` được kết xuất hợp lệ, đồng thời bỏ qua chuỗi rỗng hoặc chỉ chứa khoảng trắng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chế độ Slot và ưu tiên hiển thị`}),` — hỗ trợ slot mặc định (`,c.jsx(n.code,{children:`default`}),`) và slot thay thế (`,c.jsx(n.code,{children:`label`}),`) qua `,c.jsx(n.code,{children:`alternativeSlots`}),`, cùng cờ `,c.jsx(n.code,{children:`ignoreLabelIfSlot`}),` để bỏ qua `,c.jsx(n.code,{children:`props.label`}),` và `,c.jsx(n.code,{children:`labelReplacing`}),` khi có slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Skeleton và SSR`}),` — chỉ gọi `,c.jsx(n.code,{children:`skeleton`}),` khi `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` đang bật và dùng `,c.jsx(n.code,{children:`getElementId()`}),` đẳng cấu cho SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Kiểm tra xem `,c.jsx(n.code,{children:`props?.label`}),` có giá trị hợp lệ (bao gồm số `,c.jsx(n.code,{children:`0`}),`) hoặc có hàm slot `,c.jsx(n.code,{children:`default`}),` / `,c.jsx(n.code,{children:`label`}),` trong `,c.jsx(n.code,{children:`slots`}),` hay không.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo lớp trợ giúp nhãn với thuộc tính phản hồi hoặc hàm getter, trình đặt tên thành phần, lớp CSS bổ sung, danh sách slot, hàm trả về VNode bổ sung, tham chiếu thay thế văn bản, cờ slot thay thế, skeleton, thẻ HTML bao bọc và cờ ưu tiên slot.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Props>`}),` — Thuộc tính đầu vào của thành phần (đối tượng thường, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(n.code,{children:`__label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Các lớp CSS bổ sung áp dụng cho phần tử nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelSlots | LabelAlternativeSlots`}),` — Đối tượng slot Vue tùy chọn chứa `,c.jsx(n.code,{children:`default`}),` hoặc `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Hàm gọi lại tùy chọn trả về các VNode bổ sung chèn sau nội dung slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelReplacing?: Ref<string | number | undefined>`}),` — Tham chiếu phản hồi thay thế `,c.jsx(n.code,{children:`props.label`}),` khi có giá trị (kết xuất qua `,c.jsx(n.code,{children:`innerHTML`}),`; cần làm sạch dữ liệu đầu vào không tin cậy trước khi truyền).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`alternativeSlots?: boolean`}),` — Cờ chuyển tra cứu slot từ `,c.jsx(n.code,{children:`default`}),` sang `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormalOrFunction<string | undefined>`}),` — Thẻ HTML, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter cho phần tử bao bọc (mặc định là `,c.jsx(n.code,{children:`'span'`}),` khi bỏ trống hoặc chỉ chứa khoảng trắng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ignoreLabelIfSlot?: boolean`}),` — Cờ bỏ qua `,c.jsx(n.code,{children:`props.label`}),` và `,c.jsx(n.code,{children:`labelReplacing`}),` khi slot đang hoạt động được cung cấp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`LabelInclude<Props>`}),` — Thực thể trợ giúp nhãn đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelInclude } from '@dxtmisha/constructor'

const label = new LabelInclude(
  props,
  new DesignName('d1.button'),
  undefined,
  slots,
  undefined,
  undefined,
  false,
  () => skeletonInstance,
  () => props.tag
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Trả về `,c.jsx(n.code,{children:`this.getProps().labelId`}),` hoặc giá trị dự phòng `,c.jsx(n.code,{children:`elementIdDefault`}),` theo từng thực thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu có hàm slot đang hoạt động, `,c.jsx(n.code,{children:`props.label`}),` có giá trị (bao gồm `,c.jsx(n.code,{children:`0`}),`) hoặc `,c.jsx(n.code,{children:`labelReplacing?.value`}),` có giá trị.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra `,c.jsx(n.code,{children:`this.is`}),`, thu thập phần tử con từ `,c.jsx(n.code,{children:`props.label`}),`, `,c.jsx(n.code,{children:`labelReplacing`}),`, slot đang hoạt động, `,c.jsx(n.code,{children:`elementsExtra`}),` và `,c.jsx(n.code,{children:`slotsChildren`}),`, sau đó kết xuất VNode bao bọc nếu có nội dung.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Các phần tử con bổ sung được chèn vào cuối phần tử nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrBind = {}`}),` — Các thuộc tính HTML hoặc trình lắng nghe sự kiện bổ sung được hợp nhất qua `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Mảng chứa VNode nhãn đã kết xuất, hoặc `,c.jsx(n.code,{children:`[]`}),` khi không hoạt động hoặc rỗng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = label.render(undefined, { 'data-testid': 'button-label' })
`})}),`
`,c.jsx(n.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, naming, slots?, skeleton?)`}),` — Trả về mục `,c.jsx(n.code,{children:`constructorItems`}),` chỉ tạo `,c.jsx(n.code,{children:`LabelInclude`}),` khi có label hoặc slot của nó.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`labelprops`,children:`LabelProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Văn bản hoặc giá trị số của nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Mã định danh tùy chỉnh cho phần tử nhãn được kết xuất.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelslots--labelalternativeslots`,children:`LabelSlots & LabelAlternativeSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Slot mặc định cho nội dung HTML tùy chỉnh của nhãn (`,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?(props: any): any`}),` — Slot thay thế có tên được dùng khi `,c.jsx(n.code,{children:`alternativeSlots`}),` là `,c.jsx(n.code,{children:`true`}),` (`,c.jsx(n.code,{children:`LabelAlternativeSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelInclude`}),` kết hợp với cơ chế khởi tạo lười của `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`) và `,c.jsx(n.code,{children:`AriaStaticInclude.labelledby`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { AriaStaticInclude, LabelInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        undefined,
        () => this.callInstance('skeleton', item => item),
        () => this.props.tag
      ]
    }
  }

  get aria() {
    return {
      ...AriaStaticInclude.labelledby(
        this.callInstance('label', item => (item.is ? item.id : undefined))
      )
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};