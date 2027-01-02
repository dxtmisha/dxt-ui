import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/EventRef - Trình quản lý sự kiện phản ứng`}),`
`,c.jsx(t.h1,{id:`lớp-eventref`,children:`Lớp EventRef`}),`
`,c.jsxs(t.p,{children:[`Mở rộng phản ứng của `,c.jsx(t.code,{children:`EventItem`}),` cho sự kiện DOM hoặc cửa sổ. Theo dõi ref đích và phần tử kiểm soát từ hàm dựng; phạm vi hiệu ứng Vue sở hữu sẽ dừng lắng nghe khi kết thúc.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đổi đích`}),` — listener đang hoạt động được chuyển khi ref đích đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bắt đầu tường minh`}),` — khởi tạo không tự bật lắng nghe.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều khiển kế thừa`}),` — `,c.jsx(t.code,{children:`EventItem`}),` cung cấp gọi nối tiếp, nhiều loại sự kiện và detail.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( elementSelector?: RefOrNormal<ElementOrString<E> | undefined>, elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>, type: string | string[] = ['click'], listener?: EventListenerDetail<O, D>, options?: EventOptions, detail?: D )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelector?: RefOrNormal<ElementOrString<E> | undefined>`}),` — Phần tử đích hoặc bộ chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementSelectorControl?: RefOrNormal<ElementOrString<HTMLElement> | undefined>`}),` — Phần tử kiểm soát hoặc bộ chọn tùy chọn để kiểm tra hiện diện DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string | string[] = ['click']`}),` — Loại sự kiện hoặc mảng; mặc định click.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener?: EventListenerDetail<O, D>`}),` — Callback nhận sự kiện và detail đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventOptions`}),` — Tùy chọn cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: D`}),` — Dữ liệu sự kiện tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Tham số kiểu: `,c.jsx(t.code,{children:`E`}),` là đích, `,c.jsx(t.code,{children:`O`}),` là sự kiện, `,c.jsx(t.code,{children:`D`}),` là detail tùy chỉnh. Chỉ đầu vào đích/kiểm soát của hàm dựng nhận ref; setter kế thừa nhận giá trị đã mở ref. Watcher gắn lại sau lần cập nhật Vue tiếp theo. Ngoài phạm vi hiệu ứng, gọi `,c.jsx(t.code,{children:`stop()`}),` thủ công. Việc xóa phần tử kiểm soát được kiểm tra khi xử lý sự kiện. `,c.jsx(t.code,{children:`resize`}),` dùng `,c.jsx(t.code,{children:`ResizeObserver`}),`; `,c.jsx(t.code,{children:`scroll-sync`}),` dùng lịch khung hình.`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EventRef } from '@dxtmisha/functional'
import { effectScope, ref } from 'vue'

const target = /*#__PURE__*/ ref<HTMLElement>()
const clicks = /*#__PURE__*/ ref(0)
const scope = /*#__PURE__*/ effectScope()
const listener = /*#__PURE__*/ scope.run(() => new EventRef(
  target, undefined, 'click', () => { clicks.value++ }
).start())
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`điều-khiển-listener-kế-thừa`,children:`Điều khiển listener (kế thừa)`}),`
`,c.jsx(t.h4,{id:`start`,children:c.jsx(t.code,{children:`start`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`start(): this`})}),`
`,c.jsx(t.p,{children:`Bật lắng nghe; gọi lặp không tạo đăng ký trùng.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.start()
`})}),`
`,c.jsx(t.h4,{id:`stop`,children:c.jsx(t.code,{children:`stop`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`stop(): this`})}),`
`,c.jsx(t.p,{children:`Gỡ listener và observer đang hoạt động; có thể gọi lặp.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.stop()
`})}),`
`,c.jsx(t.h4,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`toggle(activity: boolean): this`})}),`
`,c.jsx(t.p,{children:`Bật hoặc tắt theo tham số boolean.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activity: boolean`}),` — Trạng thái lắng nghe được yêu cầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.toggle(false)
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`reset(): this`})}),`
`,c.jsx(t.p,{children:`Gắn lại listener đang hoạt động, giữ listener không hoạt động ở trạng thái dừng.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.reset()
`})}),`
`,c.jsx(t.h3,{id:`trạng-thái-và-cấu-hình-kế-thừa`,children:`Trạng thái và cấu hình (kế thừa)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Cho biết lắng nghe đã bật hay chưa.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Trả đích hiện tại đã được phân giải.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setElement(elementSelector?: ElementOrString<E>): this`}),` — Đổi đích và đặt lại listener đang hoạt động.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC>): this`}),` — Đổi phần tử dùng để kiểm tra hiện diện trong DOM.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setType(type: string | string[]): this`}),` — Đổi loại sự kiện và đặt lại listener đang hoạt động.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setListener(listener: EventListenerDetail<O, D>): this`}),` — Thay callback.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setOptions(options?: EventOptions): this`}),` — Thay tùy chọn, gắn lại nếu đang hoạt động.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`setDetail(detail?: D): this`}),` — Thay detail truyền làm tham số thứ hai của callback.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phát-sự-kiện-kế-thừa`,children:`Phát sự kiện (kế thừa)`}),`
`,c.jsx(t.h4,{id:`dispatch`,children:c.jsx(t.code,{children:`dispatch`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`dispatch(detail: D | undefined = this.detail): this`})}),`
`,c.jsx(t.p,{children:`Phát CustomEvent cho từng loại đã cấu hình. Detail truyền vào là event.detail; tham số thứ hai của callback vẫn là detail listener đã lưu.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail: D | undefined = this.detail`}),` — Dữ liệu sự kiện tùy chỉnh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Đối tượng hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`listener?.dispatch({ source: 'manual' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};