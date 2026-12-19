import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/HeadroomInclude - Trình điều phối vòng đời và cuộn Headroom`}),`
`,c.jsx(n.h1,{id:`lớp-headroominclude`,children:`Lớp HeadroomInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`HeadroomInclude`}),` là `,c.jsx(n.strong,{children:`lớp logic vòng đời`}),` (kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`) trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, được bộ khởi tạo thành phần `,c.jsx(n.code,{children:`Headroom`}),` sử dụng để điều phối lắng nghe sự kiện cuộn qua `,c.jsx(n.code,{children:`EventItem`}),`, tính toán cuộn và độ lệch phản hồi qua `,c.jsx(n.code,{children:`HeadroomCalculation`}),`, đồng bộ thuộc tính DOM và biến CSS tùy chỉnh qua `,c.jsx(n.code,{children:`HeadroomElement`}),`, cũng như phát sự kiện `,c.jsx(n.code,{children:`headroomScroll`}),` và `,c.jsx(n.code,{children:`headroomSticky`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vị từ kích hoạt lười`}),` — `,c.jsx(n.code,{children:`HeadroomInclude.is(props)`}),` xác định xem có cần theo dõi cuộn hay không (bật `,c.jsx(n.code,{children:`disappears`}),` hoặc có `,c.jsx(n.code,{children:`transformThreshold`}),` dương hữu hạn), cho phép `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` bỏ qua hoàn toàn việc khởi tạo đối với thanh tiêu đề bám dính tĩnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý vòng đời sạch`}),` — hàm khởi tạo không tạo tác dụng phụ; `,c.jsx(n.code,{children:`onMounted()`}),` đăng ký các Vue watcher phản hồi và bắt đầu lắng nghe cuộn thụ động, còn `,c.jsx(n.code,{children:`onUnmounted()`}),` dừng toàn bộ watcher và gỡ bỏ trình lắng nghe cuộn sạch sẽ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình lắng nghe cuộn thụ động được quản lý`}),` — gắn trình lắng nghe `,c.jsx(n.code,{children:`{ passive: true }`}),` thông qua `,c.jsx(n.code,{children:`EventItem`}),`, tái sử dụng trình lắng nghe đang hoạt động khi chỉ đổi `,c.jsx(n.code,{children:`disappears`}),` hoặc `,c.jsx(n.code,{children:`transformThreshold`}),` trên cùng đích cuộn và chuyển đổi gọn gàng khi thay đổi `,c.jsx(n.code,{children:`scrollElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đồng bộ trang đã cuộn sẵn`}),` — đồng bộ trạng thái ban đầu bằng `,c.jsx(n.code,{children:`calculation.updateValue()`}),` theo sau bởi `,c.jsx(n.code,{children:`update()`}),`, giúp thanh tiêu đề gắn kết trên trang đã cuộn sẵn nhận trạng thái `,c.jsx(n.code,{children:`sticky`}),` mà không bị ẩn nhầm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp hoàn toàn trạng thái DOM`}),` — khi tắt chế độ headroom, lớp dừng lắng nghe, đặt lại `,c.jsx(n.code,{children:`HeadroomCalculation`}),` và đồng bộ lại các thuộc tính `,c.jsx(n.code,{children:`data-headroom*`}),` cùng biến CSS tùy chỉnh về trạng thái mặc định qua `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`API `,c.jsx(n.code,{children:`expose`}),` và sự kiện`]}),` — cung cấp `,c.jsx(n.code,{children:`{ isSticky, getValues, update }`}),` qua getter `,c.jsx(n.code,{children:`expose`}),`, phát `,c.jsx(n.code,{children:`headroomScroll`}),` theo từng sự kiện cuộn và `,c.jsx(n.code,{children:`headroomSticky`}),` mỗi khi trạng thái bám dính thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — an toàn khi khởi tạo và gọi trong môi trường máy chủ không có DOM mà không truy cập `,c.jsx(n.code,{children:`window`}),` hay gắn trình lắng nghe.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo-và-kiểm-tra-tĩnh`,children:`Khởi tạo và kiểm tra tĩnh`}),`
`,c.jsx(n.h4,{id:`headroomincludeis`,children:c.jsx(n.code,{children:`HeadroomInclude.is`})}),`
`,c.jsxs(n.p,{children:[`Vị từ tĩnh kiểm tra xem việc theo dõi cuộn headroom có nên được kích hoạt với các thuộc tính đã truyền hay không (`,c.jsx(n.code,{children:`disappears`}),` là truthy hoặc `,c.jsx(n.code,{children:`transformThreshold`}),` là số dương hữu hạn).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<HeadroomPropsInclude>`}),` — Thuộc tính cấu hình headroom tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu việc theo dõi headroom được bật.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { HeadroomInclude } from '@dxtmisha/constructor'

HeadroomInclude.is({ disappears: true }) // true
HeadroomInclude.is({ transformThreshold: 100 }) // true
HeadroomInclude.is({ disappears: false, transformThreshold: 0 }) // false
`})}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình điều phối `,c.jsx(n.code,{children:`HeadroomInclude`}),` cùng các trình trợ giúp nội bộ `,c.jsx(n.code,{children:`HeadroomElement`}),` và `,c.jsx(n.code,{children:`HeadroomCalculation`}),` mà không khởi chạy trình lắng nghe DOM hay watcher.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Thuộc tính cấu hình headroom đầu vào (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Tham chiếu phản hồi Vue tới phần tử HTML headroom đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Trình trợ giúp đặt tên BEM và biến CSS của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<HeadroomEmitsInclude>`}),` — Hàm phát sự kiện tùy chọn cho `,c.jsx(n.code,{children:`headroomScroll`}),` và `,c.jsx(n.code,{children:`headroomSticky`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`HeadroomInclude`}),` — Thực thể logic headroom đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomInclude } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const headroom = new HeadroomInclude(
  { disappears: true, transformThreshold: 100 },
  element,
  new DesignName('d1.headroom')
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai-và-phương-thức-truy-cập`,children:`Thuộc tính công khai và phương thức truy cập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get expose(): HeadroomExposeInclude`}),` — Trả về đối tượng `,c.jsx(n.code,{children:`expose`}),` của thành phần: `,c.jsx(n.code,{children:`{ isSticky: () => boolean, getValues: () => HeadroomEventItem, update: () => void }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCalculation(): HeadroomCalculation`}),` — Trả về thực thể trình tính toán phản hồi nội bộ `,c.jsx(n.code,{children:`HeadroomCalculation`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): HeadroomElement`}),` — Trả về thực thể trình trợ giúp DOM nội bộ `,c.jsx(n.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vòng-đời-và-đồng-bộ-thủ-công`,children:`Vòng đời và đồng bộ thủ công`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Tính lại các chỉ số cuộn qua `,c.jsx(n.code,{children:`calculation.update()`}),` và đồng bộ các thuộc tính `,c.jsx(n.code,{children:`data-headroom*`}),` cùng biến CSS tùy chỉnh của phần tử đích qua `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.update()
`})}),`
`,c.jsx(n.h4,{id:`onmounted`,children:c.jsx(n.code,{children:`onMounted`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onMounted`}),`. Dừng mọi watcher trước đó, đăng ký watcher phản hồi cho `,c.jsx(n.code,{children:`calculation.isSticky`}),` (phát `,c.jsx(n.code,{children:`headroomSticky`}),`) và `,c.jsx(n.code,{children:`[props.disappears, props.transformThreshold, props.scrollElement]`}),` (gọi `,c.jsx(n.code,{children:`toggle()`}),` ngay lập tức).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.onMounted()
`})}),`
`,c.jsx(n.h4,{id:`onunmounted`,children:c.jsx(n.code,{children:`onUnmounted`})}),`
`,c.jsxs(n.p,{children:[`Ghi đè `,c.jsx(n.code,{children:`DesignLifecycleAbstract.onUnmounted`}),`. Dừng toàn bộ Vue watcher đã đăng ký (`,c.jsx(n.code,{children:`stopWatchers()`}),`) và gỡ trình lắng nghe cuộn đang hoạt động (`,c.jsx(n.code,{children:`stop()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroom.onUnmounted()
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-vòng-đời-được-bảo-vệ-và-mở-rộng`,children:`Phương thức vòng đời được bảo vệ và mở rộng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateElement(): this`}),` — Đọc `,c.jsx(n.code,{children:`calculation.eventItem`}),` và áp dụng `,c.jsx(n.code,{children:`updateData()`}),`, `,c.jsx(n.code,{children:`updateTransform()`}),` cùng `,c.jsx(n.code,{children:`updateDisappears()`}),` lên `,c.jsx(n.code,{children:`headroomElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly onScroll = (): this`}),` — Gọi `,c.jsx(n.code,{children:`update()`}),` và phát sự kiện `,c.jsx(n.code,{children:`'headroomScroll'`}),` kèm `,c.jsx(n.code,{children:`calculation.eventItem`}),` mới nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected start(): this`}),` — Khởi chạy `,c.jsx(n.code,{children:`EventItem`}),` cho sự kiện `,c.jsx(n.code,{children:`'scroll'`}),` thụ động trên `,c.jsx(n.code,{children:`headroomElement.eventElement`}),`, tái sử dụng trình lắng nghe đang hoạt động nếu phần tử đích không đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stop(): this`}),` — Dừng và xóa thực thể `,c.jsx(n.code,{children:`EventItem`}),` đang lắng nghe cuộn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected stopWatchers(): this`}),` — Dừng và xóa toàn bộ các `,c.jsx(n.code,{children:`WatchStopHandle`}),` đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toggle(): this`}),` — Kích hoạt theo dõi (`,c.jsx(n.code,{children:`calculation.updateValue()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`start()`}),`) khi `,c.jsx(n.code,{children:`HeadroomInclude.is(this.props)`}),` là `,c.jsx(n.code,{children:`true`}),`; ngược lại dừng lắng nghe, đặt lại trạng thái tính toán và đồng bộ DOM qua `,c.jsx(n.code,{children:`updateElement()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`headroompropsinclude`,children:`HeadroomPropsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scrollElement?: ElementOrWindow | string`}),` — Vùng chứa cuộn đích, `,c.jsx(n.code,{children:`window`}),` hoặc bộ chọn CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappears?: boolean`}),` — Bật chế độ ẩn phần tử khi cuộn xuống và hiện lại khi cuộn lên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformThreshold?: number`}),` — Ngưỡng biến đổi theo pixel.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`headroomemitsinclude`,children:`HeadroomEmitsInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headroomScroll: [event: HeadroomEventItem]`}),` — Phát ra trên mỗi sự kiện cuộn được theo dõi kèm chỉ số hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headroomSticky: [event: HeadroomEventItem]`}),` — Phát ra mỗi khi trạng thái `,c.jsx(n.code,{children:`isSticky`}),` thay đổi.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`headroomexposeinclude`,children:`HeadroomExposeInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSticky: () => boolean`}),` — Trả về trạng thái bám dính hiện tại của phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValues: () => HeadroomEventItem`}),` — Trả về bản chụp các chỉ số headroom hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update: () => void`}),` — Thực thi tính toán lại và đồng bộ DOM ngay lập tức.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};