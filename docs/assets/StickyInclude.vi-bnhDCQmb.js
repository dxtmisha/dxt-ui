import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/StickyInclude - Trình trợ giúp định vị bám dính và cuộn`}),`
`,c.jsx(t.h1,{id:`lớp-stickyinclude`,children:`Lớp StickyInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`StickyInclude`}),` là `,c.jsx(t.strong,{children:`lớp logic vòng đời`}),` (kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`) trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, quản lý vị trí bám dính theo chiều dọc của một phần tử (ví dụ tiêu đề bảng) trong phạm vi hiển thị của phần tử cha. Lớp tự động phát hiện các phần tử cha có thanh cuộn hoặc theo dõi vùng chứa cuộn tùy chỉnh, giám sát sự kiện thay đổi kích thước của phần tử và phần tử cha qua `,c.jsx(t.code,{children:`EventItem`}),`, đồng thời đồng bộ các biến CSS tùy chỉnh và thuộc tính `,c.jsx(t.code,{children:`dataset`}),` khi cuộn.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Vị từ kích hoạt lười (`,c.jsx(t.code,{children:`StickyInclude.is`}),`)`]}),` — vị từ tĩnh kiểm tra `,c.jsx(t.code,{children:`stickyScrollBottom`}),` và giá trị giải gói của `,c.jsx(t.code,{children:`stickyEnable`}),` (mặc định là `,c.jsx(t.code,{children:`true`}),`), cho phép các bộ điều phối `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (như `,c.jsx(t.code,{children:`Table`}),`) trì hoãn khởi tạo qua `,c.jsx(t.code,{children:`conditions`}),` cho tới khi chế độ bám dính được bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Vòng đời được điều phối (`,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`)`]}),` — hàm khởi tạo không tạo tác dụng phụ; `,c.jsx(t.code,{children:`onMounted()`}),` đăng ký các Vue watcher phản hồi và bắt đầu theo dõi qua `,c.jsx(t.code,{children:`reset()`}),`, còn `,c.jsx(t.code,{children:`onUnmounted()`}),` dừng toàn bộ watcher, gỡ trình lắng nghe cuộn/thay đổi kích thước, hủy bộ hẹn giờ và dọn sạch kiểu DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính toán độ lệch có giới hạn`}),` — tính khoảng lệch dọc so với vùng chứa cuộn chính và khung giới hạn của phần tử cha, giới hạn chặt trong khoảng `,c.jsx(t.code,{children:`[0, parentHeight - elementHeight]`}),` và tự động đưa về `,c.jsx(t.code,{children:`0`}),` với các giá trị `,c.jsx(t.code,{children:`stickyTop`}),` không hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động phát hiện vùng chứa cuộn`}),` — duyệt ngược các phần tử tổ tiên DOM có `,c.jsx(t.code,{children:`overflow`}),` / `,c.jsx(t.code,{children:`overflowY`}),` là `,c.jsx(t.code,{children:`auto`}),` hoặc `,c.jsx(t.code,{children:`scroll`}),` kèm `,c.jsx(t.code,{children:`window`}),` dự phòng, hoặc gắn trực tiếp vào `,c.jsx(t.code,{children:`stickyScrollContainer`}),` tùy chỉnh (`,c.jsx(t.code,{children:`string | HTMLElement | Window`}),`) với tùy chọn `,c.jsx(t.code,{children:`{ passive: true }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi thay đổi kích thước`}),` — gắn các trình lắng nghe `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` (`,c.jsx(t.code,{children:`ResizeObserver`}),`) trên cả phần tử đích và phần tử cha để giữ các biến CSS vị trí và chiều cao luôn đồng bộ khi bố cục thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khử dội thuộc tính cuộn đang hoạt động`}),` — thiết lập `,c.jsx(t.code,{children:`data-sticky="active"`}),` khi độ lệch lớn hơn `,c.jsx(t.code,{children:`0`}),` và bật `,c.jsx(t.code,{children:`data-sticky-scroll="active"`}),` khi `,c.jsx(t.code,{children:`scrollTop > element.offsetHeight`}),`, tự xóa sau `,c.jsx(t.code,{children:`64ms`}),` ngừng cuộn mà không tạo bộ hẹn giờ thừa dưới ngưỡng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thuộc tính phản hồi linh hoạt`}),` — chấp nhận cả đối tượng thuộc tính chỉ đọc lẫn hàm getter `,c.jsx(t.code,{children:`() => Readonly<StickyPropsInclude>`}),`, tự giải gói `,c.jsx(t.code,{children:`Ref`}),` cho `,c.jsx(t.code,{children:`stickyTop`}),` và `,c.jsx(t.code,{children:`stickyEnable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — bảo vệ truy cập DOM và `,c.jsx(t.code,{children:`window`}),` qua `,c.jsx(t.code,{children:`isDomRuntime()`}),` và `,c.jsx(t.code,{children:`isWindow()`}),`, đảm bảo thực thi an toàn trên máy chủ mà không ném `,c.jsx(t.code,{children:`ReferenceError`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo-và-kiểm-tra-tĩnh`,children:`Khởi tạo và kiểm tra tĩnh`}),`
`,c.jsx(t.h4,{id:`stickyincludeis`,children:c.jsx(t.code,{children:`StickyInclude.is`})}),`
`,c.jsxs(t.p,{children:[`Vị từ tĩnh kiểm tra xem định vị bám dính có được bật cho các thuộc tính hoặc hàm getter đã truyền hay không (`,c.jsx(t.code,{children:`stickyScrollBottom`}),` là truthy và giá trị giải gói của `,c.jsx(t.code,{children:`stickyEnable`}),` khác `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Thuộc tính cấu hình bám dính tùy chọn hoặc hàm getter.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` nếu việc theo dõi bám dính đang được bật.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StickyInclude } from '@dxtmisha/constructor'

StickyInclude.is({ stickyScrollBottom: true }) // true
StickyInclude.is({ stickyScrollBottom: true, stickyEnable: false }) // false
StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: true })) // true
`})}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình điều khiển `,c.jsx(t.code,{children:`StickyInclude`}),` với các thuộc tính phản hồi, trình trợ giúp đặt tên và tham chiếu tới phần tử đích cùng phần tử cha mà không gắn trình lắng nghe DOM hay watcher.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Thuộc tính cấu hình bám dính đầu vào hoặc hàm getter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Trình trợ giúp đặt tên thành phần dùng để tạo tên biến CSS tùy chỉnh (`,c.jsx(t.code,{children:`sticky-fix`}),`, `,c.jsx(t.code,{children:`sticky-height`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Tham chiếu phản hồi Vue tới phần tử bám dính đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent: Ref<HTMLElement | undefined>`}),` — Tham chiếu phản hồi Vue tới phần tử cha giới hạn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`StickyInclude`}),` — Thực thể trình điều khiển bám dính đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { StickyInclude } from '@dxtmisha/constructor'

const headerElement = ref<HTMLElement>()
const tableElement = ref<HTMLElement>()

const sticky = new StickyInclude(
  () => ({
    stickyScrollBottom: true,
    stickyEnable: true,
    stickyTop: 16
  }),
  new DesignName('d1.table'),
  headerElement,
  tableElement
)
`})}),`
`,c.jsx(t.h3,{id:`vòng-đời-và-định-vị-khi-cuộn`,children:`Vòng đời và định vị khi cuộn`}),`
`,c.jsx(t.h4,{id:`updateposition`,children:c.jsx(t.code,{children:`updatePosition`})}),`
`,c.jsxs(t.p,{children:[`Tính toán độ lệch trên đã giới hạn và cập nhật các biến CSS tùy chỉnh của phần tử đích (`,c.jsx(t.code,{children:`--<prefix>-sys-sticky-fix`}),` và `,c.jsx(t.code,{children:`--<prefix>-sys-sticky-height`}),`) cùng thuộc tính `,c.jsx(t.code,{children:`data-sticky="active"`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.updatePosition()
`})}),`
`,c.jsx(t.h4,{id:`onmounted`,children:c.jsx(t.code,{children:`onMounted`})}),`
`,c.jsxs(t.p,{children:[`Ghi đè `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Dừng mọi watcher đã đăng ký trước đó, đăng ký watcher phản hồi cho `,c.jsx(t.code,{children:`[element, parent, isEnabled, stickyScrollContainer]`}),` (gọi `,c.jsx(t.code,{children:`reset()`}),`) và `,c.jsx(t.code,{children:`stickyTop`}),` (gọi `,c.jsx(t.code,{children:`updatePosition()`}),` khi đang bật), đồng thời khởi chạy theo dõi sạch sẽ qua `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onMounted()
`})}),`
`,c.jsx(t.h4,{id:`onunmounted`,children:c.jsx(t.code,{children:`onUnmounted`})}),`
`,c.jsxs(t.p,{children:[`Ghi đè `,c.jsx(t.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Dừng toàn bộ Vue watcher đã đăng ký (`,c.jsx(t.code,{children:`stopWatchers()`}),`), gỡ mọi trình lắng nghe cuộn và thay đổi kích thước `,c.jsx(t.code,{children:`EventItem`}),`, hủy bộ hẹn giờ đang chờ và xóa các biến CSS nội tuyến cùng thuộc tính `,c.jsx(t.code,{children:`dataset`}),` đã áp dụng (`,c.jsx(t.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onUnmounted()
`})}),`
`,c.jsx(t.h4,{id:`onscroll`,children:c.jsx(t.code,{children:`onScroll`})}),`
`,c.jsxs(t.p,{children:[`Trình xử lý sự kiện cuộn thụ động. Thực thi `,c.jsx(t.code,{children:`updatePosition()`}),`, hủy bộ hẹn giờ kết thúc cuộn đang chờ và bật `,c.jsx(t.code,{children:`data-sticky-scroll="active"`}),` khi `,c.jsx(t.code,{children:`scrollTop > element.offsetHeight`}),` kèm bộ hẹn giờ dọn dẹp `,c.jsx(t.code,{children:`64ms`}),` (hoặc xóa ngay `,c.jsx(t.code,{children:`data-sticky-scroll`}),` nếu chưa vượt ngưỡng).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`sticky.onScroll()
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-tính-toán-và-vòng-đời-được-bảo-vệ`,children:`Phương thức tính toán và vòng đời được bảo vệ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isEnabled(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`stickyScrollBottom`}),` là truthy và giá trị giải gói của `,c.jsx(t.code,{children:`stickyEnable`}),` khác `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClampedTop(): number | undefined`}),` — Tính độ lệch bám dính theo chiều dọc giới hạn trong `,c.jsx(t.code,{children:`[0, parentRect.height - element.offsetHeight]`}),` theo vùng chứa cuộn chính và `,c.jsx(t.code,{children:`stickyTop`}),` hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCustomProperty(): string`}),` — Trả về tên biến CSS cho độ lệch trên qua `,c.jsx(t.code,{children:`this.naming.getStyle('sticky-fix')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCustomPropertyHeight(): string`}),` — Trả về tên biến CSS cho chiều cao phần tử qua `,c.jsx(t.code,{children:`this.naming.getStyle('sticky-height')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDatasetProperty(): string`}),` — Trả về khóa `,c.jsx(t.code,{children:`dataset`}),` `,c.jsx(t.code,{children:`'sticky'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDatasetScrollProperty(): string`}),` — Trả về khóa `,c.jsx(t.code,{children:`dataset`}),` `,c.jsx(t.code,{children:`'stickyScroll'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getProps(): Readonly<StickyPropsInclude>`}),` — Trả về đối tượng cấu hình hiện tại thông qua `,c.jsx(t.code,{children:`executeFunction(this.props)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getScrollContainer(): (HTMLElement | Window)[]`}),` — Phát hiện tất cả các phần tử tổ tiên cuộn được theo chiều dọc (`,c.jsx(t.code,{children:`overflow`}),` / `,c.jsx(t.code,{children:`overflowY`}),` là `,c.jsx(t.code,{children:`'auto'`}),` hoặc `,c.jsx(t.code,{children:`'scroll'`}),`) cùng `,c.jsx(t.code,{children:`window`}),` dưới điều kiện `,c.jsx(t.code,{children:`isDomRuntime()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getScrollTop(): number`}),` — Trả về vị trí cuộn dọc hiện tại của vùng chứa cuộn chính (`,c.jsx(t.code,{children:`window.scrollY || document.documentElement.scrollTop`}),` hoặc `,c.jsx(t.code,{children:`container.scrollTop`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected removeDatasetScroll(element?: HTMLElement): void`}),` — Xóa thuộc tính `,c.jsx(t.code,{children:`dataset`}),` trạng thái cuộn khỏi phần tử được chỉ định hoặc đang theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected reset(): void`}),` — Gọi `,c.jsx(t.code,{children:`stop()`}),` rồi `,c.jsx(t.code,{children:`start()`}),` để gắn lại trình lắng nghe và tính lại kiểu sạch sẽ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventResizeElement(): this`}),` — Khởi chạy trình theo dõi `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` trên `,c.jsx(t.code,{children:`this.element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventResizeParent(): this`}),` — Khởi chạy trình theo dõi `,c.jsx(t.code,{children:`EventItem`}),` `,c.jsx(t.code,{children:`'resize'`}),` trên `,c.jsx(t.code,{children:`this.parent.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initEventScroll(): this`}),` — Gắn các trình lắng nghe `,c.jsx(t.code,{children:`'scroll'`}),` thụ động qua `,c.jsx(t.code,{children:`EventItem`}),` cho mọi vùng chứa trong `,c.jsx(t.code,{children:`this.scrollContainer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initScrollContainer(): this`}),` — Xác định `,c.jsx(t.code,{children:`stickyScrollContainer`}),` qua `,c.jsx(t.code,{children:`getElementOrWindow`}),` hoặc quay về `,c.jsx(t.code,{children:`getScrollContainer()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected start(): void`}),` — Bắt đầu theo dõi cuộn/kích thước và định vị ban đầu khi đang bật và cả hai tham chiếu DOM đều tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stop(): void`}),` — Dừng toàn bộ trình lắng nghe cuộn/kích thước, xóa `,c.jsx(t.code,{children:`scrollTimeout`}),`, gỡ biến CSS nội tuyến cùng thuộc tính `,c.jsx(t.code,{children:`dataset`}),` và xóa `,c.jsx(t.code,{children:`activeElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected stopWatchers(): void`}),` — Dừng và xóa toàn bộ các `,c.jsx(t.code,{children:`WatchStopHandle`}),` đã đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-định-vùng-cuộn`,children:`Xác định vùng cuộn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isPage(target?: HTMLElement | Window): boolean`}),` — Kiểm tra đối tượng có cuộn chính trang hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getScrollport(element?: HTMLElement): HTMLElement | Window`}),` — Trả về khối mà định vị CSS sticky của phần tử bám vào, bỏ qua các khối có `,c.jsx(t.code,{children:`overflow-y: clip`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`stickyscrollbottompropsinclude`,children:`StickyScrollBottomPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyScrollBottom?: boolean`}),` — Bật thanh cuộn bám dính phía dưới và chế độ theo dõi bám dính.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`stickypropsinclude`,children:`StickyPropsInclude`}),`
`,c.jsxs(t.p,{children:[`Mở rộng `,c.jsx(t.code,{children:`StickyScrollBottomPropsInclude`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyTop?: number | RefOrNormal<number>`}),` — Khoảng lệch trên tính bằng pixel từ mép trên hiển thị của vùng chứa cuộn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyScrollContainer?: string | HTMLElement | Window`}),` — Bộ chọn CSS, `,c.jsx(t.code,{children:`HTMLElement`}),` hoặc `,c.jsx(t.code,{children:`Window`}),` của vùng chứa cuộn tùy chỉnh. Mặc định sử dụng các phần tử tổ tiên có thể cuộn và `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stickyEnable?: boolean | RefOrNormal<boolean>`}),` — Bật hoặc tắt trạng thái theo dõi chủ động (mặc định là `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`stickyScrollBottom`}),` được bật).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};