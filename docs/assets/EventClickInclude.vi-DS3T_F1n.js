import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/EventClickInclude - Xử lý sự kiện nhấp, bàn phím và router`}),`
`,c.jsx(t.h1,{id:`lớp-eventclickinclude`,children:`Lớp EventClickInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`EventClickInclude`}),` là `,c.jsx(t.strong,{children:`lớp tiện ích tích hợp (Inclusion Class)`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, chịu trách nhiệm xử lý thống nhất thao tác nhấp chuột, kích hoạt bằng bàn phím (`,c.jsx(t.code,{children:`Enter`}),` và `,c.jsx(t.code,{children:`Space`}),`), điều hướng qua `,c.jsx(t.code,{children:`RouterItemRef`}),`, phân giải `,c.jsx(t.code,{children:`href`}),` và phát ra các sự kiện chuẩn hóa `,c.jsx(t.code,{children:`click`}),` và `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ràng buộc phần tử thống nhất`}),` — getter `,c.jsx(t.code,{children:`binds`}),` gộp `,c.jsx(t.code,{children:`href`}),`, `,c.jsx(t.code,{children:`onClick`}),` và `,c.jsx(t.code,{children:`onKeydown`}),` thành một đối tượng duy nhất sẵn sàng gắn lên phần tử gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Router và liên kết`}),` — getter `,c.jsx(t.code,{children:`href`}),` dùng Vue Router để phân giải chuỗi đích không rỗng, đối tượng có `,c.jsx(t.code,{children:`path`}),` và tuyến đường có tên. Với `,c.jsx(t.code,{children:`to`}),` dạng chuỗi hoặc đối tượng có `,c.jsx(t.code,{children:`path`}),`, getter dùng `,c.jsx(t.code,{children:`props.href`}),` khi không có router. Khi nhấp, `,c.jsx(t.code,{children:`RouterItemRef.push(to)`}),` thực hiện điều hướng và trình xử lý gọi `,c.jsx(t.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ thẻ liên kết lồng nhau`}),` — `,c.jsx(t.code,{children:`isTargetHref`}),` phát hiện thao tác nhấp hoặc nhấn phím trên phần tử `,c.jsx(t.code,{children:`<a>`}),` có `,c.jsx(t.code,{children:`href`}),` trùng với `,c.jsx(t.code,{children:`props.href`}),` (khi không có `,c.jsx(t.code,{children:`props.to`}),`) để trình duyệt tự điều hướng mà không phát trùng sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhận biết trạng thái khả dụng và chỉ đọc`}),` — đánh giá lười hàm gọi lại `,c.jsx(t.code,{children:`enabled`}),` (`,c.jsx(t.code,{children:`EnabledInclude`}),`) ở mỗi tương tác, chặn phần tử bị vô hiệu hóa (`,c.jsx(t.code,{children:`preventDefault()`}),`) nhưng vẫn cho phép nhấp vào `,c.jsx(t.code,{children:`icon-trailing`}),` ở chế độ `,c.jsx(t.code,{children:`readonly`}),` (`,c.jsx(t.code,{children:`!isDisabled`}),` và `,c.jsx(t.code,{children:`!isEnabled`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất giá trị và loại mục tiêu`}),` — đọc `,c.jsx(t.code,{children:`data-event-type`}),` từ phần tử cha gần nhất (mặc định `,c.jsx(t.code,{children:`'click'`}),`) và bảo toàn các giá trị falsy (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`) nhờ toán tử `,c.jsx(t.code,{children:`??`}),` (`,c.jsx(t.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn với bộ gõ IME`}),` — `,c.jsx(t.code,{children:`onKeydown`}),` kiểm tra qua `,c.jsx(t.code,{children:`isEnter(event)`}),`, tự động bỏ qua phím `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` khi `,c.jsx(t.code,{children:`event.isComposing`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình xử lý sự kiện nhấp với các thuộc tính tùy chọn của thành phần, hàm gọi lại lười trả về trạng thái khả dụng và hàm phát sự kiện.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: EventClickProps`}),` — Thuộc tính đầu vào tùy chọn gồm `,c.jsx(t.code,{children:`to`}),`, `,c.jsx(t.code,{children:`href`}),`, `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`detail`}),` và `,c.jsx(t.code,{children:`index`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`enabled?: () => EnabledInclude | undefined`}),` — Hàm gọi lại lười tùy chọn trả về thực thể `,c.jsx(t.code,{children:`EnabledInclude`}),` đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<EventClickEmits>`}),` — Hàm phát sự kiện tùy chọn để kích hoạt `,c.jsx(t.code,{children:`click`}),` và `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`EventClickInclude`}),` — Thực thể trình xử lý sự kiện nhấp đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(props)
const eventClick = new EventClickInclude(
  props,
  () => enabled,
  emits
)
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrHrefProps & { onClick: (event: MouseEvent, options?: EventClickValue) => void; onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void }`}),` — Trả về `,c.jsx(t.code,{children:`{ ...this.href, onClick: this.onClick, onKeydown: this.onKeydown }`}),` để gắn vào phần tử gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get expose(): EventClickExpose`}),` — Trả về `,c.jsx(t.code,{children:`{ getValue: () => this.getValue(), getDetail: () => this.props?.detail }`}),` để tích hợp với `,c.jsx(t.code,{children:`defineExpose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get href(): ConstrHrefProps`}),` — Phân giải `,c.jsx(t.code,{children:`to`}),` dạng chuỗi và đối tượng có `,c.jsx(t.code,{children:`path`}),` với `,c.jsx(t.code,{children:`router.resolve(to).href`}),` hoặc dùng `,c.jsx(t.code,{children:`props.href`}),` khi không có router. Trả về `,c.jsx(t.code,{children:`RouterItemRef.rawToHref(to)`}),` cho đối tượng tuyến đường có tên và `,c.jsx(t.code,{children:`{ href: this.props?.href }`}),` cho các đầu vào khác.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trình-xử-lý-sự-kiện`,children:`Trình xử lý sự kiện`}),`
`,c.jsx(t.h4,{id:`onclick`,children:c.jsx(t.code,{children:`onClick`})}),`
`,c.jsxs(t.p,{children:[`Xử lý sự kiện nhấp chuột (và kích hoạt từ bàn phím được chuyển tiếp): hủy hành vi mặc định khi bị vô hiệu hóa hoặc khi liên kết không khả dụng (readonly, loading), phát trực tiếp `,c.jsx(t.code,{children:`options`}),` tùy chỉnh khi được truyền, gọi `,c.jsx(t.code,{children:`RouterItemRef.push(to)`}),` khi đang hoạt động, nhường điều hướng gốc cho `,c.jsx(t.code,{children:`<a href>`}),` trùng khớp hoặc phân giải `,c.jsx(t.code,{children:`data-event-type`}),` và phát `,c.jsx(t.code,{children:`click`}),` cùng `,c.jsx(t.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: MouseEvent`}),` — Sự kiện chuột gốc (hoặc sự kiện bàn phím được chuyển tiếp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Tải trọng tùy chọn được dựng sẵn, bỏ qua bước phân giải router/mục tiêu mặc định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventClick.onClick(mouseEvent, {
  type: 'custom',
  value: 'item-1',
  detail: { source: 'menu' }
})
`})}),`
`,c.jsx(t.h4,{id:`onkeydown`,children:c.jsx(t.code,{children:`onKeydown`})}),`
`,c.jsxs(t.p,{children:[`Xử lý kích hoạt bằng bàn phím trên các phần tử tương tác không phải thẻ gốc: thoát sớm nếu bị vô hiệu hóa hoặc nhắm vào thẻ `,c.jsx(t.code,{children:`<a href>`}),` trùng khớp, và chuyển tiếp phím `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` (ngoài phiên gõ IME) tới `,c.jsx(t.code,{children:`onClick`}),` đồng thời ngăn cuộn/gửi biểu mẫu mặc định. Các phím được nhấn trong `,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`button`}),`, liên kết hoặc phần tử `,c.jsx(t.code,{children:`contenteditable`}),` nằm bên trong phần tử đang lắng nghe sẽ được bỏ qua, nhờ đó chúng giữ nguyên hành vi gốc.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: KeyboardEvent`}),` — Sự kiện bàn phím gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Tải trọng tùy chọn được chuyển tiếp cho `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventClick.onKeydown(keyboardEvent)
`})}),`
`,c.jsx(t.h3,{id:`chuyển-tiếp-sự-kiện-của-thành-phần-con`,children:`Chuyển tiếp sự kiện của thành phần con`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onClickTo(options: EventClickValue): void`}),` — Phát lại điều hướng route của thành phần con dưới tên `,c.jsx(t.code,{children:`clickTo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getForwardBinds(event): { onClick, onClickTo }`}),` — Trả về các hàm xử lý gắn vào thành phần con để phát lại sự kiện click và điều hướng của nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static forward(emits, name: string, event: MouseEvent, options: EventClickValue): void`}),` — Phát lại sự kiện click của thành phần con dưới tên `,c.jsx(t.code,{children:`<name>`}),` và `,c.jsx(t.code,{children:`<name>Lite`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static forwardTo(emits, name: string, options: EventClickValue): void`}),` — Phát lại điều hướng route của thành phần con dưới tên `,c.jsx(t.code,{children:`<name>To`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`eventclickprops`,children:`EventClickProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to?: string | RouteLocationRaw`}),` — Đích điều hướng truyền cho `,c.jsx(t.code,{children:`RouterItemRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`href?: string`}),` — URL tĩnh dùng để gắn liên kết gốc và đối chiếu thẻ `,c.jsx(t.code,{children:`<a>`}),` lồng nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: EventClickValue['value']`}),` — Giá trị chính của thành phần trả về trong sự kiện và `,c.jsx(t.code,{children:`expose.getValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: EventClickValue['detail']`}),` — Dữ liệu mô tả bổ sung (`,c.jsx(t.code,{children:`Record<string, any> | undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: number | string`}),` — Định danh dự phòng được trả về khi `,c.jsx(t.code,{children:`props.value`}),` là `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickvalue`,children:`EventClickValue`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Giá trị thuộc tính `,c.jsx(t.code,{children:`data-event-type`}),` được phân giải hoặc `,c.jsx(t.code,{children:`'click'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: any`}),` — Giá trị sự kiện đã phân giải (`,c.jsx(t.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail: Record<string, any> | undefined`}),` — Chi tiết sự kiện bổ sung từ `,c.jsx(t.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickemits`,children:`EventClickEmits`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`click: [event: MouseEvent, value: EventClickValue]`}),` — Sự kiện nhấp đầy đủ gồm đối tượng DOM và tải trọng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clickLite: [value: EventClickValue]`}),` — Sự kiện nhấp rút gọn chỉ truyền tải trọng chuẩn hóa.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`eventclickexpose`,children:`EventClickExpose`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue?: () => EventClickValue['value'] | undefined`}),` — Trả về giá trị đã phân giải hoặc chỉ mục của thành phần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetail?: () => EventClickValue['detail'] | undefined`}),` — Trả về `,c.jsx(t.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`EventClickInclude`}),` thường được đăng ký trong `,c.jsx(t.code,{children:`constructorItems`}),` của các lớp con `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` cùng với `,c.jsx(t.code,{children:`EnabledInclude`}),` để giữ cơ chế khởi tạo lười và tách biệt phụ thuộc:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

export class CustomButton extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    }
  }

  get binds() {
    return {
      ...this.i('event').binds
    }
  }

  get expose() {
    return {
      ...this.i('event').expose
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};