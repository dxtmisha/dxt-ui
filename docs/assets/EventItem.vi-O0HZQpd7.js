import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/EventItem - Quản lý sự kiện nâng cao`}),`
`,c.jsx(n.h1,{id:`lớp-eventitem`,children:`Lớp EventItem`}),`
`,c.jsxs(n.p,{children:[`Một vỏ bọc mạnh mẽ để quản lý các trình lắng nghe sự kiện trên các phần tử DOM hoặc đối tượng `,c.jsx(n.code,{children:`window`}),`. Lớp này đơn giản hóa việc làm việc với vòng đời sự kiện (thêm, xóa, chuyển đổi), hỗ trợ tự động kiểm tra sự hiện diện của phần tử trong DOM và cung cấp tối ưu hóa tích hợp cho các sự kiện nặng như `,c.jsx(n.code,{children:`resize`}),` và `,c.jsx(n.code,{children:`scroll`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý vòng đời`}),` — các phương thức `,c.jsx(n.code,{children:`start`}),`, `,c.jsx(n.code,{children:`stop`}),`, `,c.jsx(n.code,{children:`toggle`}),` và `,c.jsx(n.code,{children:`reset`}),` thuận tiện để kiểm soát việc lắng nghe sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn DOM`}),` — tự động kiểm tra `,c.jsx(n.code,{children:`isInDom`}),` trước khi thực thi trình xử lý (có thể cấu hình phần tử điều khiển).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ ResizeObserver`}),` — xử lý tích hợp sự kiện `,c.jsx(n.code,{children:`resize`}),` cho bất kỳ phần tử HTML nào thông qua API hiện đại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa cuộn`}),` — kiểu sự kiện `,c.jsx(n.code,{children:`scroll-sync`}),` đặc biệt sử dụng `,c.jsx(n.code,{children:`requestAnimationFrame`}),` cho hiệu suất cao.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chaining và linh hoạt`}),` — hỗ trợ nối chuỗi cuộc gọi và thay đổi động đích, kiểu hoặc trình xử lý sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dữ liệu tùy chỉnh`}),` — khả năng truyền và điều phối dữ liệu tùy chỉnh thông qua `,c.jsx(n.code,{children:`CustomEvent`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi constructor `,c.jsx(n.code,{children:`EventItem(elementSelector, type, listener, options, detail)`}),`.`]}),`
`,c.jsx(n.h3,{id:`các-ràng-buộc-generic-generic-constraints`,children:`Các ràng buộc Generic (Generic Constraints)`}),`
`,c.jsx(n.p,{children:`Để đảm bảo kiểu nghiêm ngặt, lớp hỗ trợ các generic sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`E extends ElementOrWindow = ElementOrWindow`}),` — Kiểu phần tử mà các sự kiện được lắng nghe.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`O extends Event = Event`}),` — Kiểu của đối tượng sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`D extends Record<string, unknown> = Record<string, unknown>`}),` — Cấu trúc của dữ liệu bổ sung.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementSelector?: ElementOrString<E> | null`}),` — phần tử đích mà trình lắng nghe được đính kèm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string | string[] = ['click']`}),` — kiểu sự kiện, mảng các kiểu hoặc các kiểu đặc biệt (`,c.jsx(n.code,{children:`'resize'`}),`, `,c.jsx(n.code,{children:`'scroll-sync'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: EventListenerDetail<O, D>`}),` — hàm xử lý sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventOptions`}),` — các tùy chọn `,c.jsx(n.code,{children:`addEventListener`}),` tiêu chuẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: D`}),` — dữ liệu tùy chỉnh sẽ có sẵn trong trình xử lý.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EventItem } from '@dxtmisha/functional-basic'

// 1. Khởi tạo cơ bản
const myEvent = new EventItem(
  '.my-button', 
  'click', 
  (event) => console.log('Sự kiện đã kích hoạt:', event.type)
)

// 2. Sử dụng generic cho kiểu nghiêm ngặt
interface MyData { id: number }
const customEvent = new EventItem<Window, MouseEvent, MyData>(
  window,
  'mousedown',
  (event, detail) => {
    console.log('Nhấp vào cửa sổ, ID dữ liệu:', detail?.id)
  },
  { passive: true },
  { id: 42 }
)

// 3. Kích hoạt lắng nghe
myEvent.start()
customEvent.start()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`thông-tin`,children:`Thông tin`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Kiểm tra xem việc lắng nghe sự kiện hiện có đang hoạt động hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Trả về phần tử đích hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-setters`,children:`Cấu hình (Setters)`}),`
`,c.jsxs(n.p,{children:[`Tất cả các phương thức trong nhóm này đều hỗ trợ nối chuỗi và tự động gọi `,c.jsx(n.code,{children:`reset()`}),` nếu sự kiện đang hoạt động.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setDetail(detail?: D): this`}),` — Thay đổi dữ liệu sự kiện tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setElement(elementSelector?: ElementOrString<E> | null): this`}),` — Thay đổi phần tử đích (khởi động lại lắng nghe nếu đang hoạt động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setElementControl<EC extends HTMLElement>(elementSelector?: ElementOrString<EC> | null): this`}),` — Thiết lập phần tử điều khiển (nếu nó không có trong DOM, sự kiện sẽ không kích hoạt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setListener(listener?: EventListenerDetail<O, D>): this`}),` — Thay đổi hàm xử lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: EventOptions): this`}),` — Thay đổi các tham số trình lắng nghe (khởi động lại lắng nghe nếu đang hoạt động).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setType(type: string | string[]): this`}),` — Thay đổi kiểu sự kiện (khởi động lại lắng nghe nếu đang hoạt động).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start(): this`}),` — Bắt đầu lắng nghe sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop(): this`}),` — Dừng lắng nghe sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggle(activity: boolean): this`}),` — Bật hoặc tắt lắng nghe tùy thuộc vào cờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Khởi động lại sự kiện (hữu ích sau khi thay đổi cài đặt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dispatch(detail?: D): this`}),` — Kích hoạt sự kiện trên phần tử đích với việc truyền dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`elementorwindow`,children:c.jsx(n.code,{children:`ElementOrWindow`})}),`
`,c.jsxs(n.p,{children:[`Phần tử mà sự kiện có thể được đính kèm: `,c.jsx(n.code,{children:`HTMLElement | SVGElement | Element | Window`}),`.`]}),`
`,c.jsx(n.h4,{id:`elementorstringe`,children:c.jsx(n.code,{children:`ElementOrString<E>`})}),`
`,c.jsxs(n.p,{children:[`Kiểu để truyền một phần tử hoặc bộ chọn của nó: `,c.jsx(n.code,{children:`E | string`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventlistenerdetailo-d`,children:c.jsx(n.code,{children:`EventListenerDetail<O, D>`})}),`
`,c.jsxs(n.p,{children:[`Hàm lắng nghe sự kiện: `,c.jsx(n.code,{children:`(event: O, detail?: D) => void`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventoptions`,children:c.jsx(n.code,{children:`EventOptions`})}),`
`,c.jsxs(n.p,{children:[`Các tùy chọn lắng nghe: `,c.jsx(n.code,{children:`AddEventListenerOptions | boolean | undefined`}),`.`]}),`
`,c.jsx(n.h4,{id:`eventactivityiteme`,children:c.jsx(n.code,{children:`EventActivityItem<E>`})}),`
`,c.jsx(n.p,{children:`Giao diện nội bộ để theo dõi các trình lắng nghe đang hoạt động.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: E | undefined`}),` — Phần tử đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Kiểu sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener?: (event: any) => void`}),` — Hàm đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`observer?: ResizeObserver`}),` — Thực thể observer (cho `,c.jsx(n.code,{children:`resize`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-sự-kiện-đặc-biệt`,children:`Các sự kiện đặc biệt`}),`
`,c.jsx(n.h3,{id:`resize`,children:c.jsx(n.code,{children:`resize`})}),`
`,c.jsxs(n.p,{children:[`Nếu kiểu sự kiện được đặt thành `,c.jsx(n.code,{children:`resize`}),`, lớp sẽ tự động sử dụng `,c.jsx(n.code,{children:`ResizeObserver`}),` để theo dõi những thay đổi về kích thước của phần tử (ngay cả khi đó không phải là `,c.jsx(n.code,{children:`window`}),`).`]}),`
`,c.jsx(n.h3,{id:`scroll-sync`,children:c.jsx(n.code,{children:`scroll-sync`})}),`
`,c.jsxs(n.p,{children:[`Một kiểu đặc biệt cho việc cuộn tối ưu hóa. Bên trong sử dụng `,c.jsx(n.code,{children:`requestAnimationFrame`}),`, ngăn chặn các cuộc gọi trình xử lý không cần thiết và tăng hiệu suất.`]}),`
`,c.jsx(n.p,{children:`Khung hình đã lên lịch chỉ gọi trình xử lý cho lượt lắng nghe đã tạo khung hình đó. Khi đổi phần tử đích, các sự kiện đang chờ của phần tử cũ bị bỏ qua.`}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`chuyển-đổi-phần-tử-động`,children:`Chuyển đổi phần tử động`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const tracker = new EventItem('.item-1', 'mousemove', (e) => {
  console.log('Tọa độ:', e.clientX)
})

tracker.start()

// ... chuyển sang phần tử khác sau đó
tracker.setElement('.item-2')
`})}),`
`,c.jsx(n.h3,{id:`sử-dụng-customevent-với-dữ-liệu`,children:`Sử dụng CustomEvent với dữ liệu`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const emitter = new EventItem(window, 'my-custom-event')

emitter.setListener((e, detail) => {
  console.log('Dữ liệu đã nhận:', e.detail) // dữ liệu từ CustomEvent
})

emitter.start()

// Điều phối sự kiện
emitter.dispatch({ userId: 123, action: 'refresh' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};