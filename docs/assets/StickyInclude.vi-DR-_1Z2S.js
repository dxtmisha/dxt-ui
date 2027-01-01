import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/StickyInclude - Trình trợ giúp định vị bám dính và cuộn`}),`
`,c.jsx(n.h1,{id:`lớp-stickyinclude`,children:`Lớp StickyInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`StickyInclude`}),` là `,c.jsx(n.strong,{children:`lớp logic vòng đời`}),` (kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`) trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, quản lý vị trí bám dính theo chiều dọc của một phần tử (ví dụ tiêu đề bảng) trong phạm vi hiển thị của phần tử cha. Lớp tự động phát hiện các phần tử cha có thanh cuộn hoặc theo dõi vùng chứa cuộn tùy chỉnh, giám sát sự kiện thay đổi kích thước của phần tử và phần tử cha qua `,c.jsx(n.code,{children:`EventItem`}),`, đồng thời đồng bộ các biến CSS tùy chỉnh và thuộc tính `,c.jsx(n.code,{children:`dataset`}),` khi cuộn.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Vị từ kích hoạt lười (`,c.jsx(n.code,{children:`StickyInclude.is`}),`)`]}),` — vị từ tĩnh kiểm tra `,c.jsx(n.code,{children:`stickyScrollBottom`}),` và giá trị giải gói của `,c.jsx(n.code,{children:`stickyEnable`}),` (mặc định là `,c.jsx(n.code,{children:`true`}),`), cho phép các bộ điều phối `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (như `,c.jsx(n.code,{children:`Table`}),`) trì hoãn khởi tạo qua `,c.jsx(n.code,{children:`conditions`}),` cho tới khi chế độ bám dính được bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Vòng đời được điều phối (`,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`)`]}),` — hàm khởi tạo không tạo tác dụng phụ; `,c.jsx(n.code,{children:`onMounted()`}),` đăng ký các Vue watcher phản hồi và bắt đầu theo dõi qua `,c.jsx(n.code,{children:`reset()`}),`, còn `,c.jsx(n.code,{children:`onUnmounted()`}),` dừng toàn bộ watcher, gỡ trình lắng nghe cuộn/thay đổi kích thước, hủy bộ hẹn giờ và dọn sạch kiểu DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính toán độ lệch có giới hạn`}),` — tính khoảng lệch dọc so với vùng chứa cuộn chính và khung giới hạn của phần tử cha, giới hạn chặt trong khoảng `,c.jsx(n.code,{children:`[0, parentHeight - elementHeight]`}),` và tự động đưa về `,c.jsx(n.code,{children:`0`}),` với các giá trị `,c.jsx(n.code,{children:`stickyTop`}),` không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động phát hiện vùng chứa cuộn`}),` — duyệt ngược các phần tử tổ tiên DOM có `,c.jsx(n.code,{children:`overflow`}),` / `,c.jsx(n.code,{children:`overflowY`}),` là `,c.jsx(n.code,{children:`auto`}),` hoặc `,c.jsx(n.code,{children:`scroll`}),` kèm `,c.jsx(n.code,{children:`window`}),` dự phòng, hoặc gắn trực tiếp vào `,c.jsx(n.code,{children:`stickyScrollContainer`}),` tùy chỉnh (`,c.jsx(n.code,{children:`string | HTMLElement | Window`}),`) với tùy chọn `,c.jsx(n.code,{children:`{ passive: true }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Theo dõi thay đổi kích thước`}),` — gắn các trình lắng nghe `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` (`,c.jsx(n.code,{children:`ResizeObserver`}),`) trên cả phần tử đích và phần tử cha để giữ các biến CSS vị trí và chiều cao luôn đồng bộ khi bố cục thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khử dội thuộc tính cuộn đang hoạt động`}),` — thiết lập `,c.jsx(n.code,{children:`data-sticky="active"`}),` khi độ lệch lớn hơn `,c.jsx(n.code,{children:`0`}),` và bật `,c.jsx(n.code,{children:`data-sticky-scroll="active"`}),` khi `,c.jsx(n.code,{children:`scrollTop > element.offsetHeight`}),`, tự xóa sau `,c.jsx(n.code,{children:`64ms`}),` ngừng cuộn mà không tạo bộ hẹn giờ thừa dưới ngưỡng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thuộc tính phản hồi linh hoạt`}),` — chấp nhận cả đối tượng thuộc tính chỉ đọc lẫn hàm getter `,c.jsx(n.code,{children:`() => Readonly<StickyPropsInclude>`}),`, tự giải gói `,c.jsx(n.code,{children:`Ref`}),` cho `,c.jsx(n.code,{children:`stickyTop`}),` và `,c.jsx(n.code,{children:`stickyEnable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — bảo vệ truy cập DOM và `,c.jsx(n.code,{children:`window`}),` qua `,c.jsx(n.code,{children:`isDomRuntime()`}),` và `,c.jsx(n.code,{children:`isWindow()`}),`, đảm bảo thực thi an toàn trên máy chủ mà không ném `,c.jsx(n.code,{children:`ReferenceError`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo-và-kiểm-tra-tĩnh`,children:`Khởi tạo và kiểm tra tĩnh`}),`
`,c.jsx(n.h4,{id:`stickyincludeis`,children:c.jsx(n.code,{children:`StickyInclude.is`})}),`
`,c.jsxs(n.p,{children:[`Vị từ tĩnh kiểm tra xem định vị bám dính có được bật cho các thuộc tính hoặc hàm getter đã truyền hay không (`,c.jsx(n.code,{children:`stickyScrollBottom`}),` là truthy và giá trị giải gói của `,c.jsx(n.code,{children:`stickyEnable`}),` khác `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Thuộc tính cấu hình bám dính tùy chọn hoặc hàm getter.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu việc theo dõi bám dính đang được bật.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StickyInclude } from '@dxtmisha/constructor'

StickyInclude.is({ stickyScrollBottom: true }) // true
StickyInclude.is({ stickyScrollBottom: true, stickyEnable: false }) // false
StickyInclude.is(() => ({ stickyScrollBottom: true, stickyEnable: true })) // true
`})}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình điều khiển `,c.jsx(n.code,{children:`StickyInclude`}),` với các thuộc tính phản hồi, trình trợ giúp đặt tên và tham chiếu tới phần tử đích cùng phần tử cha mà không gắn trình lắng nghe DOM hay watcher.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)`}),` — Thuộc tính cấu hình bám dính đầu vào hoặc hàm getter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình trợ giúp đặt tên thành phần dùng để tạo tên biến CSS tùy chỉnh (`,c.jsx(n.code,{children:`sticky-fix`}),`, `,c.jsx(n.code,{children:`sticky-height`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Tham chiếu phản hồi Vue tới phần tử bám dính đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent: Ref<HTMLElement | undefined>`}),` — Tham chiếu phản hồi Vue tới phần tử cha giới hạn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`StickyInclude`}),` — Thực thể trình điều khiển bám dính đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`vòng-đời-và-định-vị-khi-cuộn`,children:`Vòng đời và định vị khi cuộn`}),`
`,c.jsx(n.h4,{id:`updateposition`,children:c.jsx(n.code,{children:`updatePosition`})}),`
`,c.jsxs(n.p,{children:[`Tính toán độ lệch trên đã giới hạn và cập nhật các biến CSS tùy chỉnh của phần tử đích (`,c.jsx(n.code,{children:`--<prefix>-sys-sticky-fix`}),` và `,c.jsx(n.code,{children:`--<prefix>-sys-sticky-height`}),`) cùng thuộc tính `,c.jsx(n.code,{children:`data-sticky="active"`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.updatePosition()
`})}),`
`,c.jsx(n.h4,{id:`onmounted`,children:c.jsx(n.code,{children:`onMounted`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Dừng mọi watcher đã đăng ký trước đó, đăng ký watcher phản hồi cho `,c.jsx(n.code,{children:`[element, parent, isEnabled, stickyScrollContainer]`}),` (gọi `,c.jsx(n.code,{children:`reset()`}),`) và `,c.jsx(n.code,{children:`stickyTop`}),` (gọi `,c.jsx(n.code,{children:`updatePosition()`}),` khi đang bật), đồng thời khởi chạy theo dõi sạch sẽ qua `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onMounted()
`})}),`
`,c.jsx(n.h4,{id:`onunmounted`,children:c.jsx(n.code,{children:`onUnmounted`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Dừng toàn bộ Vue watcher đã đăng ký (`,c.jsx(n.code,{children:`stopWatchers()`}),`), gỡ mọi trình lắng nghe cuộn và thay đổi kích thước `,c.jsx(n.code,{children:`EventItem`}),`, hủy bộ hẹn giờ đang chờ và xóa các biến CSS nội tuyến cùng thuộc tính `,c.jsx(n.code,{children:`dataset`}),` đã áp dụng (`,c.jsx(n.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onUnmounted()
`})}),`
`,c.jsx(n.h4,{id:`onscroll`,children:c.jsx(n.code,{children:`onScroll`})}),`
`,c.jsxs(n.p,{children:[`Trình xử lý sự kiện cuộn thụ động. Thực thi `,c.jsx(n.code,{children:`updatePosition()`}),`, hủy bộ hẹn giờ kết thúc cuộn đang chờ và bật `,c.jsx(n.code,{children:`data-sticky-scroll="active"`}),` khi `,c.jsx(n.code,{children:`scrollTop > element.offsetHeight`}),` kèm bộ hẹn giờ dọn dẹp `,c.jsx(n.code,{children:`64ms`}),` (hoặc xóa ngay `,c.jsx(n.code,{children:`data-sticky-scroll`}),` nếu chưa vượt ngưỡng).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`sticky.onScroll()
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-tính-toán-và-vòng-đời-được-bảo-vệ`,children:`Phương thức tính toán và vòng đời được bảo vệ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isEnabled(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`stickyScrollBottom`}),` là truthy và giá trị giải gói của `,c.jsx(n.code,{children:`stickyEnable`}),` khác `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClampedTop(): number | undefined`}),` — Tính độ lệch bám dính theo chiều dọc giới hạn trong `,c.jsx(n.code,{children:`[0, parentRect.height - element.offsetHeight]`}),` theo vùng chứa cuộn chính và `,c.jsx(n.code,{children:`stickyTop`}),` hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCustomProperty(): string`}),` — Trả về tên biến CSS cho độ lệch trên qua `,c.jsx(n.code,{children:`this.naming.getStyle('sticky-fix')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCustomPropertyHeight(): string`}),` — Trả về tên biến CSS cho chiều cao phần tử qua `,c.jsx(n.code,{children:`this.naming.getStyle('sticky-height')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDatasetProperty(): string`}),` — Trả về khóa `,c.jsx(n.code,{children:`dataset`}),` `,c.jsx(n.code,{children:`'sticky'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDatasetScrollProperty(): string`}),` — Trả về khóa `,c.jsx(n.code,{children:`dataset`}),` `,c.jsx(n.code,{children:`'stickyScroll'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getProps(): Readonly<StickyPropsInclude>`}),` — Trả về đối tượng cấu hình hiện tại thông qua `,c.jsx(n.code,{children:`executeFunction(this.props)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getScrollContainer(): (HTMLElement | Window)[]`}),` — Phát hiện tất cả các phần tử tổ tiên cuộn được theo chiều dọc (`,c.jsx(n.code,{children:`overflow`}),` / `,c.jsx(n.code,{children:`overflowY`}),` là `,c.jsx(n.code,{children:`'auto'`}),` hoặc `,c.jsx(n.code,{children:`'scroll'`}),`) cùng `,c.jsx(n.code,{children:`window`}),` dưới điều kiện `,c.jsx(n.code,{children:`isDomRuntime()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getScrollTop(): number`}),` — Trả về vị trí cuộn dọc hiện tại của vùng chứa cuộn chính (`,c.jsx(n.code,{children:`window.scrollY || document.documentElement.scrollTop`}),` hoặc `,c.jsx(n.code,{children:`container.scrollTop`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected removeDatasetScroll(element?: HTMLElement): void`}),` — Xóa thuộc tính `,c.jsx(n.code,{children:`dataset`}),` trạng thái cuộn khỏi phần tử được chỉ định hoặc đang theo dõi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected reset(): void`}),` — Gọi `,c.jsx(n.code,{children:`stop()`}),` rồi `,c.jsx(n.code,{children:`start()`}),` để gắn lại trình lắng nghe và tính lại kiểu sạch sẽ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventResizeElement(): this`}),` — Khởi chạy trình theo dõi `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` trên `,c.jsx(n.code,{children:`this.element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventResizeParent(): this`}),` — Khởi chạy trình theo dõi `,c.jsx(n.code,{children:`EventItem`}),` `,c.jsx(n.code,{children:`'resize'`}),` trên `,c.jsx(n.code,{children:`this.parent.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initEventScroll(): this`}),` — Gắn các trình lắng nghe `,c.jsx(n.code,{children:`'scroll'`}),` thụ động qua `,c.jsx(n.code,{children:`EventItem`}),` cho mọi vùng chứa trong `,c.jsx(n.code,{children:`this.scrollContainer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initScrollContainer(): this`}),` — Xác định `,c.jsx(n.code,{children:`stickyScrollContainer`}),` qua `,c.jsx(n.code,{children:`getElementOrWindow`}),` hoặc quay về `,c.jsx(n.code,{children:`getScrollContainer()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected start(): void`}),` — Bắt đầu theo dõi cuộn/kích thước và định vị ban đầu khi đang bật và cả hai tham chiếu DOM đều tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stop(): void`}),` — Dừng toàn bộ trình lắng nghe cuộn/kích thước, xóa `,c.jsx(n.code,{children:`scrollTimeout`}),`, gỡ biến CSS nội tuyến cùng thuộc tính `,c.jsx(n.code,{children:`dataset`}),` và xóa `,c.jsx(n.code,{children:`activeElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stopWatchers(): void`}),` — Dừng và xóa toàn bộ các `,c.jsx(n.code,{children:`WatchStopHandle`}),` đã đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-định-vùng-cuộn`,children:`Xác định vùng cuộn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isPage(target?: HTMLElement | Window): boolean`}),` — Kiểm tra đối tượng có cuộn chính trang hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getScrollport(element?: HTMLElement): HTMLElement | Window`}),` — Trả về khối mà định vị CSS sticky của phần tử bám vào, bỏ qua các khối có `,c.jsx(n.code,{children:`overflow-y: clip`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`stickyscrollbottompropsinclude`,children:`StickyScrollBottomPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyScrollBottom?: boolean`}),` — Bật thanh cuộn bám dính phía dưới và chế độ theo dõi bám dính.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`stickypropsinclude`,children:`StickyPropsInclude`}),`
`,c.jsxs(n.p,{children:[`Mở rộng `,c.jsx(n.code,{children:`StickyScrollBottomPropsInclude`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyTop?: number | RefOrNormal<number>`}),` — Khoảng lệch trên tính bằng pixel từ mép trên hiển thị của vùng chứa cuộn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyScrollContainer?: string | HTMLElement | Window`}),` — Bộ chọn CSS, `,c.jsx(n.code,{children:`HTMLElement`}),` hoặc `,c.jsx(n.code,{children:`Window`}),` của vùng chứa cuộn tùy chỉnh. Mặc định sử dụng các phần tử tổ tiên có thể cuộn và `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stickyEnable?: boolean | RefOrNormal<boolean>`}),` — Bật hoặc tắt trạng thái theo dõi chủ động (mặc định là `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`stickyScrollBottom`}),` được bật).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};