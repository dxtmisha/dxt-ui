import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/EventClickInclude - Xử lý sự kiện nhấp, bàn phím và router`}),`
`,c.jsx(n.h1,{id:`lớp-eventclickinclude`,children:`Lớp EventClickInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`EventClickInclude`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích tích hợp (Inclusion Class)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, chịu trách nhiệm xử lý thống nhất thao tác nhấp chuột, kích hoạt bằng bàn phím (`,c.jsx(n.code,{children:`Enter`}),` và `,c.jsx(n.code,{children:`Space`}),`), điều hướng qua `,c.jsx(n.code,{children:`RouterItemRef`}),`, phân giải `,c.jsx(n.code,{children:`href`}),` và phát ra các sự kiện chuẩn hóa `,c.jsx(n.code,{children:`click`}),` và `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ràng buộc phần tử thống nhất`}),` — getter `,c.jsx(n.code,{children:`binds`}),` gộp `,c.jsx(n.code,{children:`href`}),`, `,c.jsx(n.code,{children:`onClick`}),` và `,c.jsx(n.code,{children:`onKeydown`}),` thành một đối tượng duy nhất sẵn sàng gắn lên phần tử gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Router và liên kết`}),` — getter `,c.jsx(n.code,{children:`href`}),` dùng Vue Router để phân giải chuỗi đích không rỗng, đối tượng có `,c.jsx(n.code,{children:`path`}),` và tuyến đường có tên. Với `,c.jsx(n.code,{children:`to`}),` dạng chuỗi hoặc đối tượng có `,c.jsx(n.code,{children:`path`}),`, getter dùng `,c.jsx(n.code,{children:`props.href`}),` khi không có router. Khi nhấp, `,c.jsx(n.code,{children:`RouterItemRef.push(to)`}),` thực hiện điều hướng và trình xử lý gọi `,c.jsx(n.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ thẻ liên kết lồng nhau`}),` — `,c.jsx(n.code,{children:`isTargetHref`}),` phát hiện thao tác nhấp hoặc nhấn phím trên phần tử `,c.jsx(n.code,{children:`<a>`}),` có `,c.jsx(n.code,{children:`href`}),` trùng với `,c.jsx(n.code,{children:`props.href`}),` (khi không có `,c.jsx(n.code,{children:`props.to`}),`) để trình duyệt tự điều hướng mà không phát trùng sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhận biết trạng thái khả dụng và chỉ đọc`}),` — đánh giá lười hàm gọi lại `,c.jsx(n.code,{children:`enabled`}),` (`,c.jsx(n.code,{children:`EnabledInclude`}),`) ở mỗi tương tác, chặn phần tử bị vô hiệu hóa (`,c.jsx(n.code,{children:`preventDefault()`}),`) nhưng vẫn cho phép nhấp vào `,c.jsx(n.code,{children:`icon-trailing`}),` ở chế độ `,c.jsx(n.code,{children:`readonly`}),` (`,c.jsx(n.code,{children:`!isDisabled`}),` và `,c.jsx(n.code,{children:`!isEnabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất giá trị và loại mục tiêu`}),` — đọc `,c.jsx(n.code,{children:`data-event-type`}),` từ phần tử cha gần nhất (mặc định `,c.jsx(n.code,{children:`'click'`}),`) và bảo toàn các giá trị falsy (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`) nhờ toán tử `,c.jsx(n.code,{children:`??`}),` (`,c.jsx(n.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn với bộ gõ IME`}),` — `,c.jsx(n.code,{children:`onKeydown`}),` kiểm tra qua `,c.jsx(n.code,{children:`isEnter(event)`}),`, tự động bỏ qua phím `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` khi `,c.jsx(n.code,{children:`event.isComposing`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trình xử lý sự kiện nhấp với các thuộc tính tùy chọn của thành phần, hàm gọi lại lười trả về trạng thái khả dụng và hàm phát sự kiện.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: EventClickProps`}),` — Thuộc tính đầu vào tùy chọn gồm `,c.jsx(n.code,{children:`to`}),`, `,c.jsx(n.code,{children:`href`}),`, `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`detail`}),` và `,c.jsx(n.code,{children:`index`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`enabled?: () => EnabledInclude | undefined`}),` — Hàm gọi lại lười tùy chọn trả về thực thể `,c.jsx(n.code,{children:`EnabledInclude`}),` đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<EventClickEmits>`}),` — Hàm phát sự kiện tùy chọn để kích hoạt `,c.jsx(n.code,{children:`click`}),` và `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`EventClickInclude`}),` — Thực thể trình xử lý sự kiện nhấp đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EnabledInclude, EventClickInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(props)
const eventClick = new EventClickInclude(
  props,
  () => enabled,
  emits
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrHrefProps & { onClick: (event: MouseEvent, options?: EventClickValue) => void; onKeydown: (event: KeyboardEvent, options?: EventClickValue) => void }`}),` — Trả về `,c.jsx(n.code,{children:`{ ...this.href, onClick: this.onClick, onKeydown: this.onKeydown }`}),` để gắn vào phần tử gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose(): EventClickExpose`}),` — Trả về `,c.jsx(n.code,{children:`{ getValue: () => this.getValue(), getDetail: () => this.props?.detail }`}),` để tích hợp với `,c.jsx(n.code,{children:`defineExpose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get href(): ConstrHrefProps`}),` — Phân giải `,c.jsx(n.code,{children:`to`}),` dạng chuỗi và đối tượng có `,c.jsx(n.code,{children:`path`}),` với `,c.jsx(n.code,{children:`router.resolve(to).href`}),` hoặc dùng `,c.jsx(n.code,{children:`props.href`}),` khi không có router. Trả về `,c.jsx(n.code,{children:`RouterItemRef.rawToHref(to)`}),` cho đối tượng tuyến đường có tên và `,c.jsx(n.code,{children:`{ href: this.props?.href }`}),` cho các đầu vào khác.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trình-xử-lý-sự-kiện`,children:`Trình xử lý sự kiện`}),`
`,c.jsx(n.h4,{id:`onclick`,children:c.jsx(n.code,{children:`onClick`})}),`
`,c.jsxs(n.p,{children:[`Xử lý sự kiện nhấp chuột (và kích hoạt từ bàn phím được chuyển tiếp): hủy hành vi mặc định khi bị vô hiệu hóa hoặc khi liên kết không khả dụng (readonly, loading), phát trực tiếp `,c.jsx(n.code,{children:`options`}),` tùy chỉnh khi được truyền, gọi `,c.jsx(n.code,{children:`RouterItemRef.push(to)`}),` khi đang hoạt động, nhường điều hướng gốc cho `,c.jsx(n.code,{children:`<a href>`}),` trùng khớp hoặc phân giải `,c.jsx(n.code,{children:`data-event-type`}),` và phát `,c.jsx(n.code,{children:`click`}),` cùng `,c.jsx(n.code,{children:`clickLite`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: MouseEvent`}),` — Sự kiện chuột gốc (hoặc sự kiện bàn phím được chuyển tiếp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Tải trọng tùy chọn được dựng sẵn, bỏ qua bước phân giải router/mục tiêu mặc định.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventClick.onClick(mouseEvent, {
  type: 'custom',
  value: 'item-1',
  detail: { source: 'menu' }
})
`})}),`
`,c.jsx(n.h4,{id:`onkeydown`,children:c.jsx(n.code,{children:`onKeydown`})}),`
`,c.jsxs(n.p,{children:[`Xử lý kích hoạt bằng bàn phím trên các phần tử tương tác không phải thẻ gốc: thoát sớm nếu bị vô hiệu hóa hoặc nhắm vào thẻ `,c.jsx(n.code,{children:`<a href>`}),` trùng khớp, và chuyển tiếp phím `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` (ngoài phiên gõ IME) tới `,c.jsx(n.code,{children:`onClick`}),` đồng thời ngăn cuộn/gửi biểu mẫu mặc định. Các phím được nhấn trong `,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`button`}),`, liên kết hoặc phần tử `,c.jsx(n.code,{children:`contenteditable`}),` nằm bên trong phần tử đang lắng nghe sẽ được bỏ qua, nhờ đó chúng giữ nguyên hành vi gốc.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: KeyboardEvent`}),` — Sự kiện bàn phím gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Tải trọng tùy chọn được chuyển tiếp cho `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventClick.onKeydown(keyboardEvent)
`})}),`
`,c.jsx(n.h3,{id:`chuyển-tiếp-sự-kiện-của-thành-phần-con`,children:`Chuyển tiếp sự kiện của thành phần con`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onClickTo(options: EventClickValue): void`}),` — Phát lại điều hướng route của thành phần con dưới tên `,c.jsx(n.code,{children:`clickTo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getForwardBinds(event): { onClick, onClickTo }`}),` — Trả về các hàm xử lý gắn vào thành phần con để phát lại sự kiện click và điều hướng của nó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static forward(emits, name: string, event: MouseEvent, options: EventClickValue): void`}),` — Phát lại sự kiện click của thành phần con dưới tên `,c.jsx(n.code,{children:`<name>`}),` và `,c.jsx(n.code,{children:`<name>Lite`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static forwardTo(emits, name: string, options: EventClickValue): void`}),` — Phát lại điều hướng route của thành phần con dưới tên `,c.jsx(n.code,{children:`<name>To`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`eventclickprops`,children:`EventClickProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to?: string | RouteLocationRaw`}),` — Đích điều hướng truyền cho `,c.jsx(n.code,{children:`RouterItemRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`href?: string`}),` — URL tĩnh dùng để gắn liên kết gốc và đối chiếu thẻ `,c.jsx(n.code,{children:`<a>`}),` lồng nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: EventClickValue['value']`}),` — Giá trị chính của thành phần trả về trong sự kiện và `,c.jsx(n.code,{children:`expose.getValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: EventClickValue['detail']`}),` — Dữ liệu mô tả bổ sung (`,c.jsx(n.code,{children:`Record<string, any> | undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: number | string`}),` — Định danh dự phòng được trả về khi `,c.jsx(n.code,{children:`props.value`}),` là `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickvalue`,children:`EventClickValue`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Giá trị thuộc tính `,c.jsx(n.code,{children:`data-event-type`}),` được phân giải hoặc `,c.jsx(n.code,{children:`'click'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: any`}),` — Giá trị sự kiện đã phân giải (`,c.jsx(n.code,{children:`props.value ?? props.index`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail: Record<string, any> | undefined`}),` — Chi tiết sự kiện bổ sung từ `,c.jsx(n.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickemits`,children:`EventClickEmits`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`click: [event: MouseEvent, value: EventClickValue]`}),` — Sự kiện nhấp đầy đủ gồm đối tượng DOM và tải trọng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clickLite: [value: EventClickValue]`}),` — Sự kiện nhấp rút gọn chỉ truyền tải trọng chuẩn hóa.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`eventclickexpose`,children:`EventClickExpose`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue?: () => EventClickValue['value'] | undefined`}),` — Trả về giá trị đã phân giải hoặc chỉ mục của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetail?: () => EventClickValue['detail'] | undefined`}),` — Trả về `,c.jsx(n.code,{children:`props.detail`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`EventClickInclude`}),` thường được đăng ký trong `,c.jsx(n.code,{children:`constructorItems`}),` của các lớp con `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` cùng với `,c.jsx(n.code,{children:`EnabledInclude`}),` để giữ cơ chế khởi tạo lười và tách biệt phụ thuộc:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};