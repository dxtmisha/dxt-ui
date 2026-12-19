import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/EventRef - Trình quản lý sự kiện phản ứng`}),`
`,c.jsx(n.h1,{id:`lớp-eventref`,children:`Lớp EventRef`}),`
`,c.jsxs(n.p,{children:[`Mở rộng phản ứng của `,c.jsx(n.code,{children:`EventItem`}),` cho sự kiện DOM hoặc cửa sổ. Theo dõi ref đích và phần tử kiểm soát từ hàm dựng; phạm vi hiệu ứng Vue sở hữu sẽ dừng lắng nghe khi kết thúc.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đổi đích`}),` — listener đang hoạt động được chuyển khi ref đích đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bắt đầu tường minh`}),` — khởi tạo không tự bật lắng nghe.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều khiển kế thừa`}),` — `,c.jsx(n.code,{children:`EventItem`}),` cung cấp gọi nối tiếp, nhiều loại sự kiện và detail.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( elementSelector?: RefOrNormal<ElementOrString<E> | undefined>, elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>, type: string | string[] = ['click'], listener?: EventListenerDetail<O, D>, options?: EventOptions, detail?: D )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelector?: RefOrNormal<ElementOrString<E> | undefined>`}),` — Phần tử đích hoặc bộ chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>`}),` — Phần tử kiểm soát hoặc bộ chọn tùy chọn để kiểm tra hiện diện DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | string[] = ['click']`}),` — Loại sự kiện hoặc mảng; mặc định click.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: EventListenerDetail<O, D>`}),` — Callback nhận sự kiện và detail đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventOptions`}),` — Tùy chọn cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: D`}),` — Dữ liệu sự kiện tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Tham số kiểu: `,c.jsx(n.code,{children:`E`}),` là đích, `,c.jsx(n.code,{children:`O`}),` là sự kiện, `,c.jsx(n.code,{children:`D`}),` là detail tùy chỉnh. Chỉ đầu vào đích/kiểm soát của hàm dựng nhận ref; setter kế thừa nhận giá trị đã mở ref. Watcher gắn lại sau lần cập nhật Vue tiếp theo. Ngoài phạm vi hiệu ứng, gọi `,c.jsx(n.code,{children:`stop()`}),` thủ công. Việc xóa phần tử kiểm soát được kiểm tra khi xử lý sự kiện. `,c.jsx(n.code,{children:`resize`}),` dùng `,c.jsx(n.code,{children:`ResizeObserver`}),`; `,c.jsx(n.code,{children:`scroll-sync`}),` dùng lịch khung hình.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EventRef } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

const target = /*#__PURE__*/ ref<HTMLElement>()
const clicks = /*#__PURE__*/ ref(0)
const scope = /*#__PURE__*/ effectScope()
const listener = /*#__PURE__*/ scope.run(() => new EventRef(
  target, undefined, 'click', () => { clicks.value++ }
).start())
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển-listener-kế-thừa`,children:`Điều khiển listener (kế thừa)`}),`
`,c.jsx(n.h4,{id:`start`,children:c.jsx(n.code,{children:`start`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`start(): this`})}),`
`,c.jsx(n.p,{children:`Bật lắng nghe; gọi lặp không tạo đăng ký trùng.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.start()
`})}),`
`,c.jsx(n.h4,{id:`stop`,children:c.jsx(n.code,{children:`stop`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`stop(): this`})}),`
`,c.jsx(n.p,{children:`Gỡ listener và observer đang hoạt động; có thể gọi lặp.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.stop()
`})}),`
`,c.jsx(n.h4,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`toggle(activity: boolean): this`})}),`
`,c.jsx(n.p,{children:`Bật hoặc tắt theo tham số boolean.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activity: boolean`}),` — Trạng thái lắng nghe được yêu cầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.toggle(false)
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`reset(): this`})}),`
`,c.jsx(n.p,{children:`Gắn lại listener đang hoạt động, giữ listener không hoạt động ở trạng thái dừng.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.reset()
`})}),`
`,c.jsx(n.h3,{id:`trạng-thái-và-cấu-hình-kế-thừa`,children:`Trạng thái và cấu hình (kế thừa)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Cho biết lắng nghe đã bật hay chưa.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Trả đích hiện tại đã được phân giải.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setElement(elementSelector?: ElementOrString<E>): this`}),` — Đổi đích và đặt lại listener đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC>): this`}),` — Đổi phần tử dùng để kiểm tra hiện diện trong DOM.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setType(type: string | string[]): this`}),` — Đổi loại sự kiện và đặt lại listener đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setListener(listener: EventListenerDetail<O, D>): this`}),` — Thay callback.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setOptions(options?: EventOptions): this`}),` — Thay tùy chọn, gắn lại nếu đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`setDetail(detail?: D): this`}),` — Thay detail truyền làm tham số thứ hai của callback.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phát-sự-kiện-kế-thừa`,children:`Phát sự kiện (kế thừa)`}),`
`,c.jsx(n.h4,{id:`dispatch`,children:c.jsx(n.code,{children:`dispatch`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`dispatch(detail: D | undefined = this.detail): this`})}),`
`,c.jsx(n.p,{children:`Phát CustomEvent cho từng loại đã cấu hình. Detail truyền vào là event.detail; tham số thứ hai của callback vẫn là detail listener đã lưu.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail: D | undefined = this.detail`}),` — Dữ liệu sự kiện tùy chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`listener?.dispatch({ source: 'manual' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};