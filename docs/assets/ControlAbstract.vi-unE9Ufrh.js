import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/ControlAbstract - Điều khiển bàn phím và điều hướng tiêu điểm`}),`
`,c.jsx(n.h1,{id:`lớp-controlabstract`,children:`Lớp ControlAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ControlAbstract`}),` là `,c.jsx(n.strong,{children:`lớp điều khiển cơ sở trừu tượng`}),` kế thừa `,c.jsx(n.code,{children:`FrameAbstract`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, cung cấp điều hướng bàn phím theo chuẩn WAI-ARIA (`,c.jsx(n.code,{children:`ArrowRight`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`Home`}),`, `,c.jsx(n.code,{children:`End`}),`) có hỗ trợ RTL và ủy quyền tiêu điểm DOM bất đồng bộ có thể hủy cho các thành phần UI nhiều mục.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị từ kích hoạt tĩnh`}),` — cung cấp `,c.jsx(n.code,{children:`ControlAbstract.is(props)`}),` để cấu hình khởi tạo lười (`,c.jsx(n.code,{children:`canCreate`}),`) trong các lớp điều phối `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` mà không cấp phát bộ nhớ cho các thực thể không sử dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gắn kết sự kiện gọn nhẹ`}),` — thuộc tính truy cập `,c.jsx(n.code,{children:`binds`}),` trả về `,c.jsx(n.code,{children:`{ onKeydown }`}),` khi bật điều khiển bàn phím, hoặc `,c.jsx(n.code,{children:`{}`}),` khi tắt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ bộ gõ IME và trạng thái tập trung`}),` — bỏ qua sự kiện bàn phím khi `,c.jsx(n.code,{children:`event.isComposing`}),` đang hoạt động hoặc `,c.jsx(n.code,{children:`isFocusable()`}),` là `,c.jsx(n.code,{children:`false`}),`, bảo vệ quá trình nhập liệu tiếng Việt và CJK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ hướng RTL`}),` — tự động đảo chiều điều hướng `,c.jsx(n.code,{children:`ArrowLeft`}),` và `,c.jsx(n.code,{children:`ArrowRight`}),` trong bố cục phải sang trái (`,c.jsx(n.code,{children:`dir="rtl"`}),` / `,c.jsx(n.code,{children:`direction: rtl`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khung tiêu điểm có thể hủy`}),` — kế thừa `,c.jsx(n.code,{children:`FrameAbstract`}),` (`,c.jsx(n.code,{children:`startFrame`}),` / `,c.jsx(n.code,{children:`stopFrame`}),` / `,c.jsx(n.code,{children:`onUnmounted`}),`) để hủy các `,c.jsx(n.code,{children:`requestAnimationFrame`}),` cũ khi nhấn phím liên tục hoặc khi hủy gắn kết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều hướng an toàn biên`}),` — bảo vệ `,c.jsx(n.code,{children:`set()`}),`, `,c.jsx(n.code,{children:`next()`}),`, `,c.jsx(n.code,{children:`previous()`}),`, `,c.jsx(n.code,{children:`first()`}),` và `,c.jsx(n.code,{children:`last()`}),` khỏi vượt giới hạn `,c.jsx(n.code,{children:`[min, max]`}),` và dải rỗng (`,c.jsx(n.code,{children:`min > max`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — kiểm tra `,c.jsx(n.code,{children:`isDomRuntime()`}),` trước khi gọi `,c.jsx(n.code,{children:`requestAnimationFrame`}),` hoặc truy vấn phần tử DOM khi chuyển tiêu điểm.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: Readonly<ControlProps>): boolean`}),` — Kiểm tra xem điều khiển bàn phím và điều hướng tiêu điểm có được bật hay không (`,c.jsx(n.code,{children:`props?.control !== false`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp điều khiển cơ sở với thuộc tính điều khiển thành phần và tham chiếu Vue `,c.jsx(n.code,{children:`Ref`}),` trỏ tới phần tử HTML vùng chứa.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<ControlProps> | undefined`}),` — Thuộc tính đầu vào của thành phần chứa cờ tùy chọn `,c.jsx(n.code,{children:`control`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Tham chiếu đến phần tử HTML gốc của vùng chứa dùng để tìm phần tử mục tiêu trong DOM.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ControlAbstract`}),` — Trạng thái điều khiển cơ sở đã khởi tạo cho lớp con.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import type { Ref } from 'vue'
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
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — Trả về `,c.jsx(n.code,{children:`{ onKeydown: this.onKeydown }`}),` khi `,c.jsx(n.code,{children:`isFocusable()`}),` trả về `,c.jsx(n.code,{children:`true`}),`, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trạng-thái-được-bảo-vệ-và-giao-ước-trừu-tượng`,children:`Trạng thái được bảo vệ và giao ước trừu tượng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFocusable(): boolean`}),` — Kiểm tra trạng thái cho phép điều khiển bàn phím (mặc định là `,c.jsx(n.code,{children:`ControlAbstract.is(this.props)`}),`). Có thể ghi đè ở lớp con để bổ sung điều kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRtl(): boolean`}),` — Kiểm tra xem vùng chứa hoặc tài liệu có sử dụng hướng văn bản phải sang trái (`,c.jsx(n.code,{children:`rtl`}),`) hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getIndex(): number`}),` — Trả về chỉ số đang hoạt động hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getMin(): number`}),` — Trả về chỉ số nhỏ nhất hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getMax(): number`}),` — Trả về chỉ số lớn nhất hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract getSelector(index: number): string`}),` — Trả về bộ chọn CSS để tìm phần tử DOM có thể nhận tiêu điểm cho `,c.jsx(n.code,{children:`index`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abstract setIndex(index: number): void`}),` — Cập nhật chỉ số hoạt động trong trạng thái nền của thành phần.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-điều-hướng-và-tiêu-điểm`,children:`Phương thức điều hướng và tiêu điểm`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(index: number): void`}),` — Gọi `,c.jsx(n.code,{children:`setIndex(index)`}),` và chuyển tiêu điểm DOM thông qua `,c.jsx(n.code,{children:`focus(index)`}),` khi `,c.jsx(n.code,{children:`index`}),` nằm trong `,c.jsx(n.code,{children:`[getMin(), getMax()]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus(index?: number): void`}),` — Lên lịch khung hoạt ảnh có thể hủy qua `,c.jsx(n.code,{children:`startFrame`}),` (khi `,c.jsx(n.code,{children:`isDomRuntime()`}),` là `,c.jsx(n.code,{children:`true`}),`) để tìm phần tử theo `,c.jsx(n.code,{children:`getSelector(index ?? getIndex())`}),` bên trong `,c.jsx(n.code,{children:`element`}),` và gọi `,c.jsx(n.code,{children:`.focus()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first(): void`}),` — Điều hướng và chuyển tiêu điểm tới `,c.jsx(n.code,{children:`getMin()`}),` thông qua `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`last(): void`}),` — Điều hướng và chuyển tiêu điểm tới `,c.jsx(n.code,{children:`getMax()`}),` thông qua `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next(): void`}),` — Tiến tới `,c.jsx(n.code,{children:`getIndex() + 1`}),` và chuyển tiêu điểm thông qua `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`previous(): void`}),` — Lùi về `,c.jsx(n.code,{children:`getIndex() - 1`}),` và chuyển tiêu điểm thông qua `,c.jsx(n.code,{children:`set()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onKeydown(event: KeyboardEvent): void`}),` — Trình xử lý sự kiện đã ràng buộc cho `,c.jsx(n.code,{children:`ArrowRight`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`Home`}),` và `,c.jsx(n.code,{children:`End`}),` (hỗ trợ `,c.jsx(n.code,{children:`isRtl()`}),`, bỏ qua khi `,c.jsx(n.code,{children:`event.isComposing`}),` hoặc `,c.jsx(n.code,{children:`!isFocusable()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`controlprops`,children:`ControlProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`control?: boolean`}),` — Bật hoặc tắt điều khiển bàn phím và điều hướng tiêu điểm (mặc định được bật trừ khi đặt là `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-và-tích-hợp-khởi-tạo-lười`,children:`Kiến trúc và tích hợp khởi tạo lười`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ControlAbstract`}),` được thiết kế để phối hợp với cơ chế khởi tạo lười của `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo lười`}),`: khai báo lớp con trong `,c.jsx(n.code,{children:`constructorItems`}),` với `,c.jsx(n.code,{children:`canCreate: () => SubClass.is(this.props)`}),`. Khi `,c.jsx(n.code,{children:`control`}),` là `,c.jsx(n.code,{children:`false`}),` (hoặc điều kiện lớp con không đạt), thực thể điều khiển sẽ không được tạo trong bộ nhớ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cập nhật phản hồi`}),`: truy cập `,c.jsx(n.code,{children:`binds`}),` qua `,c.jsx(n.code,{children:`this.callInstance('focus', item => item.binds, {})`}),`. Nếu `,c.jsx(n.code,{children:`props.control`}),` ban đầu là `,c.jsx(n.code,{children:`true`}),` rồi chuyển thành `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`isFocusable()`}),` sẽ trả về `,c.jsx(n.code,{children:`false`}),` để `,c.jsx(n.code,{children:`binds`}),` trả về `,c.jsx(n.code,{children:`{}`}),` và gỡ `,c.jsx(n.code,{children:`onKeydown`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};