import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Classes/DesignLifecycleAbstract`}),`
`,c.jsx(t.h1,{id:`lớp-designlifecycleabstract`,children:`Lớp DesignLifecycleAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp cơ sở trừu tượng cho phụ thuộc có callback vòng đời đồng bộ. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` chỉ gọi các callback này trên đối tượng kế thừa lớp này. Lớp cũng cung cấp cơ chế gắn phạm vi hiệu ứng Vue (`,c.jsx(t.code,{children:`public setScope`}),`), quản lý watcher lười (`,c.jsx(t.code,{children:`protected registerWatch`}),`, `,c.jsx(t.code,{children:`public stopWatch`}),`), quản lý khung hình hoạt ảnh an toàn cho SSR (`,c.jsx(t.code,{children:`protected registerAnimationFrame`}),`, `,c.jsx(t.code,{children:`protected startAnimationFrame`}),`, `,c.jsx(t.code,{children:`public stopAnimationFrame`}),`), quản lý sự kiện lười (`,c.jsx(t.code,{children:`protected hasEventItem`}),`, `,c.jsx(t.code,{children:`protected getEventItem`}),`, `,c.jsx(t.code,{children:`protected registerEventItem`}),`, `,c.jsx(t.code,{children:`protected startEventItem`}),`, `,c.jsx(t.code,{children:`protected resetEventItem`}),`, `,c.jsx(t.code,{children:`protected removeEventItem`}),`, `,c.jsx(t.code,{children:`public stopEventAll`}),`, `,c.jsx(t.code,{children:`public stopEventItem`}),`), và dọn dẹp thống nhất (`,c.jsx(t.code,{children:`public stopAll`}),`) mà không cấp phát bộ nhớ khi chưa sử dụng.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Callback tùy chọn`}),` — có thể bỏ qua một hoặc cả hai (`,c.jsx(t.code,{children:`onMounted`}),`, `,c.jsx(t.code,{children:`onUnmounted`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gắn phạm vi hiệu ứng`}),` — gắn `,c.jsx(t.code,{children:`EffectScope`}),` Vue qua `,c.jsx(t.code,{children:`setScope()`}),` (tự động thực hiện bởi `,c.jsx(t.code,{children:`DesignLogicAbstract`}),`) để các hàm tạo sự kiện lười chạy bên trong phạm vi đó ngay cả khi gọi từ callback bất đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trợ giúp watcher tích hợp`}),` — đăng ký `,c.jsx(t.code,{children:`WatchStopHandle`}),` qua `,c.jsx(t.code,{children:`registerWatch()`}),` và dừng chúng qua `,c.jsx(t.code,{children:`stopWatch()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trợ giúp khung hình hoạt ảnh tích hợp`}),` — lập lịch khung hình hợp nhất qua `,c.jsx(t.code,{children:`startAnimationFrame()`}),`, đăng ký ID thủ công qua `,c.jsx(t.code,{children:`registerAnimationFrame()`}),` và hủy qua `,c.jsx(t.code,{children:`stopAnimationFrame()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trợ giúp sự kiện lười tích hợp`}),` — đăng ký hàm tạo `,c.jsx(t.code,{children:`EventItem`}),` / `,c.jsx(t.code,{children:`EventRef`}),` theo định danh qua `,c.jsx(t.code,{children:`registerEventItem()`}),`, lấy và lưu đệm thực thể theo nhu cầu qua `,c.jsx(t.code,{children:`getEventItem()`}),`, bật/tắt qua `,c.jsx(t.code,{children:`startEventItem()`}),` / `,c.jsx(t.code,{children:`stopEventItem()`}),` (áp dụng cho toàn bộ mục khi không truyền tên), xóa `,c.jsx(t.code,{children:`item`}),` lưu đệm qua `,c.jsx(t.code,{children:`resetEventItem()`}),`, xóa mục qua `,c.jsx(t.code,{children:`removeEventItem()`}),` và dừng xóa toàn bộ qua `,c.jsx(t.code,{children:`stopEventAll()`}),` (tự động gọi khi hủy gắn kết).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp đồng đồng bộ`}),` — callback vòng đời trả về `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gọi tường minh`}),` — khởi tạo phụ thuộc không tự chạy callback.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:`Kế thừa lớp trừu tượng này; không khởi tạo trực tiếp.`}),`
`,c.jsx(t.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(t.p,{children:[`Lớp con cung cấp các thuộc tính readonly tùy chọn `,c.jsx(t.code,{children:`onMounted?: (scope?: EffectScope) => void`}),` và `,c.jsx(t.code,{children:`onUnmounted?: (scope?: EffectScope) => void`}),` nhận phạm vi hiệu ứng Vue `,c.jsx(t.code,{children:`EffectScope`}),`. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` tự động gắn phạm vi đã lưu qua `,c.jsx(t.code,{children:`setScope()`}),` khi khởi tạo phụ thuộc. Các lớp con quản lý watcher, khung hình hoạt ảnh hoặc sự kiện có thể đăng ký qua `,c.jsx(t.code,{children:`registerWatch(...)`}),`, `,c.jsx(t.code,{children:`registerAnimationFrame(...)`}),`, `,c.jsx(t.code,{children:`startAnimationFrame(...)`}),` hoặc `,c.jsx(t.code,{children:`registerEventItem(...)`}),`. Hàm tạo sự kiện đăng ký qua `,c.jsx(t.code,{children:`registerEventItem()`}),` được lưu mà chưa gọi cho đến lần đầu gọi `,c.jsx(t.code,{children:`getEventItem()`}),` hoặc `,c.jsx(t.code,{children:`startEventItem()`}),` (hoặc `,c.jsx(t.code,{children:`isStart = true`}),`), và khóa trùng lặp sẽ được bỏ qua mà không ghi đè mục hiện có. Khi phạm vi được gắn qua `,c.jsx(t.code,{children:`setScope()`}),`, `,c.jsx(t.code,{children:`getEventItem()`}),` thực thi hàm tạo trong `,c.jsx(t.code,{children:`scope.run(...)`}),` khi phạm vi còn hoạt động và bỏ qua khởi tạo (trả về `,c.jsx(t.code,{children:`undefined`}),`) nếu phạm vi đã dừng. Khi gọi `,c.jsx(t.code,{children:`startEventItem()`}),`, `,c.jsx(t.code,{children:`stopEventItem()`}),`, `,c.jsx(t.code,{children:`resetEventItem()`}),` hoặc `,c.jsx(t.code,{children:`removeEventItem()`}),` không truyền tham số, thao tác sẽ áp dụng cho toàn bộ mục sự kiện đã đăng ký. `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` tự động gọi `,c.jsx(t.code,{children:`stopAll()`}),` (`,c.jsx(t.code,{children:`stopWatch()`}),`, `,c.jsx(t.code,{children:`stopAnimationFrame()`}),` và `,c.jsx(t.code,{children:`stopEventAll()`}),`) trên mọi thực thể `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` khi hủy gắn kết (trước khi gọi `,c.jsx(t.code,{children:`onUnmounted`}),`, ngay cả khi `,c.jsx(t.code,{children:`onUnmounted`}),` không được triển khai).`]}),`
`,c.jsx(t.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref, watch } from 'vue'
import { DesignLifecycleAbstract, EventRef } from '@dxtmisha/functional'

class Dependency extends DesignLifecycleAbstract {
  readonly element = ref<HTMLElement>()

  override readonly onMounted = (): void => {
    this.stopWatch()
    this
      .registerEventItem('resize', () => new EventRef(this.element, undefined, 'resize', () => {
        this.startAnimationFrame(() => {})
      }))
      .startEventItem()
    this.registerWatch(watch(this.element, () => this.startEventItem()))
  }
}
`})}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted: ((scope?: EffectScope) => void) | undefined`}),` — Callback gắn đồng bộ tùy chọn nhận phạm vi hiệu ứng Vue đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted: ((scope?: EffectScope) => void) | undefined`}),` — Callback dọn dẹp đồng bộ tùy chọn nhận phạm vi hiệu ứng Vue.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-công-khai`,children:`Phương thức công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setScope(scope?: EffectScope): this`}),` — Thiết lập phạm vi hiệu ứng Vue `,c.jsx(t.code,{children:`EffectScope`}),` gắn với thực thể để các hàm tạo sự kiện lười chạy bên trong phạm vi đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAll(): this`}),` — Dừng và xóa toàn bộ watcher, khung hình hoạt ảnh và thực thể sự kiện đã đăng ký ngay lập tức (tự động được gọi bởi `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopAnimationFrame(): this`}),` — Hủy và xóa toàn bộ khung hình hoạt ảnh đã đăng ký ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopEventAll(): this`}),` — Dừng tất cả thực thể sự kiện đã khởi tạo và xóa toàn bộ bản đồ sự kiện ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopEventItem(...names: string[]): this`}),` — Dừng thực thể sự kiện đã khởi tạo theo một hoặc nhiều định danh mà không xóa khỏi bản đồ; dừng toàn bộ sự kiện đã khởi tạo nếu không truyền định danh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Dừng và xóa toàn bộ watcher đã đăng ký ngay lập tức.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`phương-thức-được-bảo-vệ-protected`,children:[`Phương thức được bảo vệ (`,c.jsx(t.code,{children:`protected`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEventItem(name: string): boolean`}),` — Kiểm tra xem mục sự kiện với định danh đã cho được đăng ký hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string): EventItem<E, O, D> | undefined`}),` — Trả về thực thể sự kiện cho `,c.jsx(t.code,{children:`name`}),`, gọi lười hàm tạo và lưu đệm ở lần truy cập đầu tiên (bên trong `,c.jsx(t.code,{children:`EffectScope`}),` đang hoạt động đã gắn nếu có; bỏ qua khởi tạo và trả về `,c.jsx(t.code,{children:`undefined`}),` nếu phạm vi đã ngừng hoạt động hoặc chưa đăng ký).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeAnimationFrame(frame?: number): void`}),` — Xóa một ID khung hình đã thực thi khỏi danh sách theo dõi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeEventItem(...names: string[]): this`}),` — Dừng (nếu đã khởi tạo) và xóa mục sự kiện khỏi bản đồ theo một hoặc nhiều định danh; xóa toàn bộ mục nếu không truyền định danh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetEventItem(...names: string[]): this`}),` — Dừng và xóa các thực thể sự kiện đã lưu đệm (`,c.jsx(t.code,{children:`item`}),`) trong khi giữ nguyên hàm tạo để khởi tạo lười lại sau này; đặt lại toàn bộ mục nếu không truyền định danh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerAnimationFrame(...frames: (number | undefined)[]): this`}),` — Đăng ký một hoặc nhiều ID khung hình hoạt ảnh dạng số để hủy có kiểm soát.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>(name: string, callback: () => EventItem<E, O, D>, isStart?: boolean): this`}),` — Đăng ký hàm tạo `,c.jsx(t.code,{children:`EventItem`}),` (hoặc `,c.jsx(t.code,{children:`EventRef`}),`) lười theo `,c.jsx(t.code,{children:`name`}),` nếu khóa chưa tồn tại, khởi tạo và chạy ngay khi `,c.jsx(t.code,{children:`isStart`}),` là `,c.jsx(t.code,{children:`true`}),`, và trả về `,c.jsx(t.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerWatch(...stops: (WatchStopHandle | undefined)[]): this`}),` — Đăng ký một hoặc nhiều hàm dừng watcher để dọn dẹp có quản lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startAnimationFrame(callback: FrameRequestCallback, isSsr?: boolean): this`}),` — Hủy các khung hình đang chờ đã đăng ký trước đó và lên lịch callback `,c.jsx(t.code,{children:`requestAnimationFrame`}),` an toàn cho SSR; khi `,c.jsx(t.code,{children:`isSsr`}),` là `,c.jsx(t.code,{children:`true`}),`, gọi ngay `,c.jsx(t.code,{children:`callback(0)`}),` trong môi trường SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`startEventItem(...names: string[]): this`}),` — Bắt đầu thực thể sự kiện đã đăng ký theo một hoặc nhiều định danh, tự động khởi tạo lười nếu cần; bắt đầu toàn bộ mục đã đăng ký nếu không truyền định danh.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`designlifecycleeventitem`,children:`DesignLifecycleEventItem`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`DesignLifecycleEventItem<E extends ElementOrWindow = ElementOrWindow, O extends Event = Event, D extends Record<string, unknown> = Record<string, unknown>>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => EventItem<E, O, D>`}),` — Hàm tạo khởi tạo thực thể sự kiện.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: EventItem<E, O, D>`}),` — Thực thể sự kiện được khởi tạo lười và lưu đệm.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};