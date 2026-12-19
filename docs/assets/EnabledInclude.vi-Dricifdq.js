import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/EnabledInclude - Trạng thái hoạt động tương tác`}),`
`,c.jsx(n.h1,{id:`lớp-enabledinclude`,children:`Lớp EnabledInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`EnabledInclude`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích tích hợp (Inclusion Class)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, dùng để quản lý tập trung trạng thái khả dụng tương tác của thành phần. Lớp kết hợp các thuộc tính `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, cờ tùy chọn `,c.jsx(n.code,{children:`dynamic`}),` và trạng thái tải `,c.jsx(n.code,{children:`ProgressInclude`}),` thành các getter thống nhất cùng thuộc tính WAI-ARIA.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác định khả dụng thống nhất`}),` — getter `,c.jsx(n.code,{children:`isEnabled`}),` kiểm tra `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, lời gọi lười `,c.jsx(n.code,{children:`progress?.()?.is`}),` và `,c.jsx(n.code,{children:`isDynamic`}),` với cơ chế đoản mạch (short-circuit), bỏ qua việc gọi hàm lấy tiến trình khi thành phần đã bị vô hiệu hóa hoặc chỉ đọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm soát chế độ động`}),` — getter `,c.jsx(n.code,{children:`isDynamic`}),` phân biệt giữa việc không khai báo khóa `,c.jsx(n.code,{children:`dynamic`}),` trong `,c.jsx(n.code,{children:`props`}),` (mặc định bật) và việc truyền rõ thuộc tính `,c.jsx(n.code,{children:`dynamic`}),` (`,c.jsx(n.code,{children:`false`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),` sẽ tắt tương tác).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp WAI-ARIA`}),` — getter `,c.jsx(n.code,{children:`aria`}),` ủy quyền cho `,c.jsx(n.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),`, trả về `,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` khi không khả dụng hoặc `,c.jsx(n.code,{children:`{}`}),` khi khả dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ ràng buộc thuộc tính DOM`}),` — `,c.jsx(n.code,{children:`isDisabledOrUndefined`}),` trả về `,c.jsx(n.code,{children:`true`}),` khi bị vô hiệu hóa và `,c.jsx(n.code,{children:`undefined`}),` trong các trường hợp còn lại, tránh sinh thuộc tính `,c.jsx(n.code,{children:`disabled="false"`}),` dư thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — chỉ đọc thuộc tính thuần túy và gọi `,c.jsx(n.code,{children:`AriaStaticInclude`}),`, không phụ thuộc vào biến toàn cục của trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình quản lý trạng thái tương tác với thuộc tính đầu vào của thành phần và hàm gọi lại tùy chọn trả về thực thể `,c.jsx(n.code,{children:`ProgressInclude`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: EnabledProps & { dynamic?: boolean }`}),` — Thuộc tính phản hồi của thành phần gồm `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),` và `,c.jsx(n.code,{children:`dynamic`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`progress?: () => ProgressInclude | undefined`}),` — Hàm gọi lại lười tùy chọn trả về trình hỗ trợ `,c.jsx(n.code,{children:`ProgressInclude`}),` đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`EnabledInclude`}),` — Thực thể trình quản lý trạng thái khả dụng đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EnabledInclude } from '@dxtmisha/constructor'

const enabled = new EnabledInclude(
  props,
  () => callInstance('progress', item => item)
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get aria(): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`AriaStaticInclude.disabled(!this.isEnabled)`}),` (`,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` khi không khả dụng, hoặc `,c.jsx(n.code,{children:`{}`}),` khi khả dụng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDisabled(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`props.disabled`}),` có giá trị đúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDisabledOrUndefined(): boolean | undefined`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`isDisabled`}),` là `,c.jsx(n.code,{children:`true`}),`, ngược lại trả về `,c.jsx(n.code,{children:`undefined`}),` để gắn thuộc tính HTML gọn gàng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isDynamic(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi khóa `,c.jsx(n.code,{children:`'dynamic'`}),` không tồn tại trong `,c.jsx(n.code,{children:`props`}),` hoặc `,c.jsx(n.code,{children:`props.dynamic`}),` có giá trị đúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isEnabled(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` chỉ khi `,c.jsx(n.code,{children:`!props.disabled`}),`, `,c.jsx(n.code,{children:`!props.readonly`}),`, `,c.jsx(n.code,{children:`!progress?.()?.is`}),` và `,c.jsx(n.code,{children:`isDynamic`}),` đều thỏa mãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get isReadonly(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`props.readonly`}),` có giá trị đúng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`enabledprops`,children:`EnabledProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly?: boolean`}),` — Đánh dấu thành phần ở chế độ chỉ đọc (không tương tác qua `,c.jsx(n.code,{children:`isEnabled`}),`, không đặt `,c.jsx(n.code,{children:`isDisabled`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled?: boolean`}),` — Vô hiệu hóa thành phần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`EnabledInclude`}),` thường được đăng ký trong `,c.jsx(n.code,{children:`constructorItems`}),` của các lớp con `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` và truyền qua hàm gọi lại cho các lớp hỗ trợ tương tác như `,c.jsx(n.code,{children:`EventClickInclude`}),` và `,c.jsx(n.code,{children:`RippleInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { EnabledInclude, EventClickInclude, RippleInclude } from '@dxtmisha/constructor'

export class CustomButton extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props,
        () => this.callInstance('progress', item => item)
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => RippleInclude.is(this.props),
      parameters: () => [
        this.naming,
        () => this.i('enabled'),
        this.components
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};