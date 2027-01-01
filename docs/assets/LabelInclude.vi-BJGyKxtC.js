import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/LabelInclude - Trợ giúp kết xuất nhãn`}),`
`,c.jsx(t.h1,{id:`lớp-labelinclude`,children:`Lớp LabelInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LabelInclude`}),` là `,c.jsx(t.strong,{children:`lớp tiện ích tích hợp (Inclusion Class)`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, dùng để kiểm tra sự tồn tại của nhãn, xác định mã định danh phần tử ổn định cho thuộc tính trợ năng (`,c.jsx(t.code,{children:`aria-labelledby`}),`), áp dụng lớp CSS của skeleton khi đang tải và kết xuất VNode nhãn từ props, slot, nội dung thay thế phản hồi và các phần tử con bổ sung.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vị từ kiểm tra tĩnh`}),` — cung cấp `,c.jsx(t.code,{children:`LabelInclude.is(props, slots)`}),` cho cơ chế khởi tạo lười (`,c.jsx(t.code,{children:`canCreate`}),`) trong các lớp điều phối `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` mà không cấp phát thực thể thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểu tổng quát mở rộng cho Props`}),` — hỗ trợ `,c.jsx(t.code,{children:`Props extends LabelProps & SkeletonPropsInclude`}),` giúp các lớp con (`,c.jsx(t.code,{children:`LabelHighlightInclude`}),`, `,c.jsx(t.code,{children:`LabelNumberInclude`}),`) kế thừa `,c.jsx(t.code,{children:`this.getProps()`}),` có kiểu chặt chẽ mà không cần ép kiểu thủ công.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầu vào phản hồi linh hoạt`}),` — chấp nhận đối tượng thường, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter thông qua `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` cho `,c.jsx(t.code,{children:`props`}),`, `,c.jsx(t.code,{children:`skeleton`}),` và `,c.jsx(t.code,{children:`tag`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Bảo toàn giá trị số `,c.jsx(t.code,{children:`0`})]}),` — sử dụng `,c.jsx(t.code,{children:`isFilledOrNumber`}),` để số `,c.jsx(t.code,{children:`0`}),` và chuỗi `,c.jsx(t.code,{children:`'0'`}),` được kết xuất hợp lệ, đồng thời bỏ qua chuỗi rỗng hoặc chỉ chứa khoảng trắng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chế độ Slot và ưu tiên hiển thị`}),` — hỗ trợ slot mặc định (`,c.jsx(t.code,{children:`default`}),`) và slot thay thế (`,c.jsx(t.code,{children:`label`}),`) qua `,c.jsx(t.code,{children:`alternativeSlots`}),`, cùng cờ `,c.jsx(t.code,{children:`ignoreLabelIfSlot`}),` để bỏ qua `,c.jsx(t.code,{children:`props.label`}),` và `,c.jsx(t.code,{children:`labelReplacing`}),` khi có slot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Skeleton và SSR`}),` — chỉ gọi `,c.jsx(t.code,{children:`skeleton`}),` khi `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),` đang bật và dùng `,c.jsx(t.code,{children:`getElementId()`}),` đẳng cấu cho SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Kiểm tra xem `,c.jsx(t.code,{children:`props?.label`}),` có giá trị hợp lệ (bao gồm số `,c.jsx(t.code,{children:`0`}),`) hoặc có hàm slot `,c.jsx(t.code,{children:`default`}),` / `,c.jsx(t.code,{children:`label`}),` trong `,c.jsx(t.code,{children:`slots`}),` hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo lớp trợ giúp nhãn với thuộc tính phản hồi hoặc hàm getter, trình đặt tên thành phần, lớp CSS bổ sung, danh sách slot, hàm trả về VNode bổ sung, tham chiếu thay thế văn bản, cờ slot thay thế, skeleton, thẻ HTML bao bọc và cờ ưu tiên slot.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Props>`}),` — Thuộc tính đầu vào của thành phần (đối tượng thường, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Trình hỗ trợ đặt tên thành phần để tạo lớp con `,c.jsx(t.code,{children:`__label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Các lớp CSS bổ sung áp dụng cho phần tử nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelSlots | LabelAlternativeSlots`}),` — Đối tượng slot Vue tùy chọn chứa `,c.jsx(t.code,{children:`default`}),` hoặc `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Hàm gọi lại tùy chọn trả về các VNode bổ sung chèn sau nội dung slot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelReplacing?: Ref<string | number | undefined>`}),` — Tham chiếu phản hồi thay thế `,c.jsx(t.code,{children:`props.label`}),` khi có giá trị (kết xuất qua `,c.jsx(t.code,{children:`innerHTML`}),`; cần làm sạch dữ liệu đầu vào không tin cậy trước khi truyền).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`alternativeSlots?: boolean`}),` — Cờ chuyển tra cứu slot từ `,c.jsx(t.code,{children:`default`}),` sang `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Thực thể hoặc hàm lấy skeleton tùy chọn cho trạng thái tải.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormalOrFunction<string | undefined>`}),` — Thẻ HTML, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter cho phần tử bao bọc (mặc định là `,c.jsx(t.code,{children:`'span'`}),` khi bỏ trống hoặc chỉ chứa khoảng trắng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ignoreLabelIfSlot?: boolean`}),` — Cờ bỏ qua `,c.jsx(t.code,{children:`props.label`}),` và `,c.jsx(t.code,{children:`labelReplacing`}),` khi slot đang hoạt động được cung cấp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`LabelInclude<Props>`}),` — Thực thể trợ giúp nhãn đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsx(t.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Trả về `,c.jsx(t.code,{children:`this.getProps().labelId`}),` hoặc giá trị dự phòng `,c.jsx(t.code,{children:`elementIdDefault`}),` theo từng thực thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu có hàm slot đang hoạt động, `,c.jsx(t.code,{children:`props.label`}),` có giá trị (bao gồm `,c.jsx(t.code,{children:`0`}),`) hoặc `,c.jsx(t.code,{children:`labelReplacing?.value`}),` có giá trị.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kết-xuất`,children:`Kết xuất`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra `,c.jsx(t.code,{children:`this.is`}),`, thu thập phần tử con từ `,c.jsx(t.code,{children:`props.label`}),`, `,c.jsx(t.code,{children:`labelReplacing`}),`, slot đang hoạt động, `,c.jsx(t.code,{children:`elementsExtra`}),` và `,c.jsx(t.code,{children:`slotsChildren`}),`, sau đó kết xuất VNode bao bọc nếu có nội dung.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Các phần tử con bổ sung được chèn vào cuối phần tử nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrBind = {}`}),` — Các thuộc tính HTML hoặc trình lắng nghe sự kiện bổ sung được hợp nhất qua `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Mảng chứa VNode nhãn đã kết xuất, hoặc `,c.jsx(t.code,{children:`[]`}),` khi không hoạt động hoặc rỗng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = label.render(undefined, { 'data-testid': 'button-label' })
`})}),`
`,c.jsx(t.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, naming, slots?, skeleton?)`}),` — Trả về mục `,c.jsx(t.code,{children:`constructorItems`}),` chỉ tạo `,c.jsx(t.code,{children:`LabelInclude`}),` khi có label hoặc slot của nó.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`labelprops`,children:`LabelProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Văn bản hoặc giá trị số của nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Mã định danh tùy chỉnh cho phần tử nhãn được kết xuất.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelslots--labelalternativeslots`,children:`LabelSlots & LabelAlternativeSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Slot mặc định cho nội dung HTML tùy chỉnh của nhãn (`,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?(props: any): any`}),` — Slot thay thế có tên được dùng khi `,c.jsx(t.code,{children:`alternativeSlots`}),` là `,c.jsx(t.code,{children:`true`}),` (`,c.jsx(t.code,{children:`LabelAlternativeSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelInclude`}),` kết hợp với cơ chế khởi tạo lười của `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`) và `,c.jsx(t.code,{children:`AriaStaticInclude.labelledby`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};