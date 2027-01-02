import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ControlAbstract - Điều khiển bàn phím và điều hướng tiêu điểm`}),`
`,c.jsx(t.h1,{id:`lớp-controlabstract`,children:`Lớp ControlAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ControlAbstract`}),` là `,c.jsx(t.strong,{children:`lớp điều khiển cơ sở trừu tượng`}),` kế thừa `,c.jsx(t.code,{children:`FrameAbstract`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, cung cấp điều hướng bàn phím theo chuẩn WAI-ARIA (`,c.jsx(t.code,{children:`ArrowRight`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`Home`}),`, `,c.jsx(t.code,{children:`End`}),`) có hỗ trợ RTL và ủy quyền tiêu điểm DOM bất đồng bộ có thể hủy cho các thành phần UI nhiều mục.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vị từ kích hoạt tĩnh`}),` — cung cấp `,c.jsx(t.code,{children:`ControlAbstract.is(props)`}),` để cấu hình khởi tạo lười (`,c.jsx(t.code,{children:`canCreate`}),`) trong các lớp điều phối `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` mà không cấp phát bộ nhớ cho các thực thể không sử dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gắn kết sự kiện gọn nhẹ`}),` — thuộc tính truy cập `,c.jsx(t.code,{children:`binds`}),` trả về `,c.jsx(t.code,{children:`{ onKeydown }`}),` khi bật điều khiển bàn phím, hoặc `,c.jsx(t.code,{children:`{}`}),` khi tắt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ bộ gõ IME và trạng thái tập trung`}),` — bỏ qua sự kiện bàn phím khi `,c.jsx(t.code,{children:`event.isComposing`}),` đang hoạt động hoặc `,c.jsx(t.code,{children:`isFocusable()`}),` là `,c.jsx(t.code,{children:`false`}),`, bảo vệ quá trình nhập liệu tiếng Việt và CJK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ hướng RTL`}),` — tự động đảo chiều điều hướng `,c.jsx(t.code,{children:`ArrowLeft`}),` và `,c.jsx(t.code,{children:`ArrowRight`}),` trong bố cục phải sang trái (`,c.jsx(t.code,{children:`dir="rtl"`}),` / `,c.jsx(t.code,{children:`direction: rtl`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khung tiêu điểm có thể hủy`}),` — kế thừa `,c.jsx(t.code,{children:`FrameAbstract`}),` (`,c.jsx(t.code,{children:`startFrame`}),` / `,c.jsx(t.code,{children:`stopFrame`}),` / `,c.jsx(t.code,{children:`onUnmounted`}),`) để hủy các `,c.jsx(t.code,{children:`requestAnimationFrame`}),` cũ khi nhấn phím liên tục hoặc khi hủy gắn kết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều hướng an toàn biên`}),` — bảo vệ `,c.jsx(t.code,{children:`set()`}),`, `,c.jsx(t.code,{children:`next()`}),`, `,c.jsx(t.code,{children:`previous()`}),`, `,c.jsx(t.code,{children:`first()`}),` và `,c.jsx(t.code,{children:`last()`}),` khỏi vượt giới hạn `,c.jsx(t.code,{children:`[min, max]`}),` và dải rỗng (`,c.jsx(t.code,{children:`min > max`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — kiểm tra `,c.jsx(t.code,{children:`isDomRuntime()`}),` trước khi gọi `,c.jsx(t.code,{children:`requestAnimationFrame`}),` hoặc truy vấn phần tử DOM khi chuyển tiêu điểm.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: Readonly<ControlProps>): boolean`}),` — Kiểm tra xem điều khiển bàn phím và điều hướng tiêu điểm có được bật hay không (`,c.jsx(t.code,{children:`props?.control !== false`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp điều khiển cơ sở với thuộc tính điều khiển thành phần và tham chiếu Vue `,c.jsx(t.code,{children:`Ref`}),` trỏ tới phần tử HTML vùng chứa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<ControlProps> | undefined`}),` — Thuộc tính đầu vào của thành phần chứa cờ tùy chọn `,c.jsx(t.code,{children:`control`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Tham chiếu đến phần tử HTML gốc của vùng chứa dùng để tìm phần tử mục tiêu trong DOM.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ControlAbstract`}),` — Trạng thái điều khiển cơ sở đã khởi tạo cho lớp con.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import type { Ref } from 'vue'
import { ControlAbstract, type ControlProps } from '@dxtmisha/constructor'

export class PaginationControl extends ControlAbstract {
  constructor(
    protected override readonly props: Readonly<ControlProps>,
    protected override readonly element: Ref<HTMLElement | undefined>,
    private readonly getCurrent: () => number,
    private readonly getTotal: () => number,
    private readonly onSelect: (index: number) => void
  ) {
    super(props, element)
  }

  protected override getIndex(): number {
    return this.getCurrent()
  }

  protected override getMin(): number {
    return 1
  }

  protected override getMax(): number {
    return this.getTotal()
  }

  protected override getSelector(index: number): string {
    return \`[data-index="\${index}"]\`
  }

  protected override setIndex(index: number): void {
    this.onSelect(index)
  }
}
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — Trả về `,c.jsx(t.code,{children:`{ onKeydown: this.onKeydown }`}),` khi `,c.jsx(t.code,{children:`isFocusable()`}),` trả về `,c.jsx(t.code,{children:`true`}),`, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trạng-thái-được-bảo-vệ-và-giao-ước-trừu-tượng`,children:`Trạng thái được bảo vệ và giao ước trừu tượng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFocusable(): boolean`}),` — Kiểm tra trạng thái cho phép điều khiển bàn phím (mặc định là `,c.jsx(t.code,{children:`ControlAbstract.is(this.props)`}),`). Có thể ghi đè ở lớp con để bổ sung điều kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRtl(): boolean`}),` — Kiểm tra xem vùng chứa hoặc tài liệu có sử dụng hướng văn bản phải sang trái (`,c.jsx(t.code,{children:`rtl`}),`) hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getIndex(): number`}),` — Trả về chỉ số đang hoạt động hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getMin(): number`}),` — Trả về chỉ số nhỏ nhất hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getMax(): number`}),` — Trả về chỉ số lớn nhất hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract getSelector(index: number): string`}),` — Trả về bộ chọn CSS để tìm phần tử DOM có thể nhận tiêu điểm cho `,c.jsx(t.code,{children:`index`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abstract setIndex(index: number): void`}),` — Cập nhật chỉ số hoạt động trong trạng thái nền của thành phần.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-điều-hướng-và-tiêu-điểm`,children:`Phương thức điều hướng và tiêu điểm`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(index: number): void`}),` — Gọi `,c.jsx(t.code,{children:`setIndex(index)`}),` và chuyển tiêu điểm DOM thông qua `,c.jsx(t.code,{children:`focus(index)`}),` khi `,c.jsx(t.code,{children:`index`}),` nằm trong `,c.jsx(t.code,{children:`[getMin(), getMax()]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus(index?: number): void`}),` — Lên lịch khung hoạt ảnh có thể hủy qua `,c.jsx(t.code,{children:`startFrame`}),` (khi `,c.jsx(t.code,{children:`isDomRuntime()`}),` là `,c.jsx(t.code,{children:`true`}),`) để tìm phần tử theo `,c.jsx(t.code,{children:`getSelector(index ?? getIndex())`}),` bên trong `,c.jsx(t.code,{children:`element`}),` và gọi `,c.jsx(t.code,{children:`.focus()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first(): void`}),` — Điều hướng và chuyển tiêu điểm tới `,c.jsx(t.code,{children:`getMin()`}),` thông qua `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`last(): void`}),` — Điều hướng và chuyển tiêu điểm tới `,c.jsx(t.code,{children:`getMax()`}),` thông qua `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next(): void`}),` — Tiến tới `,c.jsx(t.code,{children:`getIndex() + 1`}),` và chuyển tiêu điểm thông qua `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`previous(): void`}),` — Lùi về `,c.jsx(t.code,{children:`getIndex() - 1`}),` và chuyển tiêu điểm thông qua `,c.jsx(t.code,{children:`set()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onKeydown(event: KeyboardEvent): void`}),` — Trình xử lý sự kiện đã ràng buộc cho `,c.jsx(t.code,{children:`ArrowRight`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`Home`}),` và `,c.jsx(t.code,{children:`End`}),` (hỗ trợ `,c.jsx(t.code,{children:`isRtl()`}),`, bỏ qua khi `,c.jsx(t.code,{children:`event.isComposing`}),` hoặc `,c.jsx(t.code,{children:`!isFocusable()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`controlprops`,children:`ControlProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`control?: boolean`}),` — Bật hoặc tắt điều khiển bàn phím và điều hướng tiêu điểm (mặc định được bật trừ khi đặt là `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-và-tích-hợp-khởi-tạo-lười`,children:`Kiến trúc và tích hợp khởi tạo lười`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ControlAbstract`}),` được thiết kế để phối hợp với cơ chế khởi tạo lười của `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo lười`}),`: khai báo lớp con trong `,c.jsx(t.code,{children:`constructorItems`}),` với `,c.jsx(t.code,{children:`canCreate: () => SubClass.is(this.props)`}),`. Khi `,c.jsx(t.code,{children:`control`}),` là `,c.jsx(t.code,{children:`false`}),` (hoặc điều kiện lớp con không đạt), thực thể điều khiển sẽ không được tạo trong bộ nhớ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cập nhật phản hồi`}),`: truy cập `,c.jsx(t.code,{children:`binds`}),` qua `,c.jsx(t.code,{children:`this.callInstance('focus', item => item.binds, {})`}),`. Nếu `,c.jsx(t.code,{children:`props.control`}),` ban đầu là `,c.jsx(t.code,{children:`true`}),` rồi chuyển thành `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`isFocusable()`}),` sẽ trả về `,c.jsx(t.code,{children:`false`}),` để `,c.jsx(t.code,{children:`binds`}),` trả về `,c.jsx(t.code,{children:`{}`}),` và gỡ `,c.jsx(t.code,{children:`onKeydown`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { CarouselPaginationFocus } from '@dxtmisha/constructor/CarouselPagination'

export class CustomPagination extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    focus: {
      item: CarouselPaginationFocus,
      canCreate: () => CarouselPaginationFocus.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        () => this.i('selected')
      ]
    }
  }

  get binds(): ConstrBind {
    return this.callInstance('focus', item => item.binds, {})
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};