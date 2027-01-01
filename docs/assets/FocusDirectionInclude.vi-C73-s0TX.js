import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FocusDirectionInclude - Bộ điều khiển điều hướng tiêu điểm bằng bàn phím`}),`
`,c.jsx(t.h1,{id:`lớp-focusdirectioninclude`,children:`Lớp FocusDirectionInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` là `,c.jsx(t.strong,{children:`lớp tích hợp điều phối`}),` kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, dùng để quản lý điều hướng tiêu điểm 2D qua các phần tử con bằng phím mũi tên (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowRight`}),`), kích hoạt bằng `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` và đồng bộ `,c.jsx(t.code,{children:`aria-activedescendant`}),` trong khi giữ tiêu điểm trình duyệt trên vùng chứa cha.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiến trúc phân tách mô-đun`}),` — kết hợp `,c.jsx(t.code,{children:`FocusDirectionActive`}),` (trạng thái phần tử đang hoạt động, lớp CSS và `,c.jsx(t.code,{children:`aria-activedescendant`}),`) cùng `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` (tìm kiếm không gian 2D) trong một lớp điều phối thống nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ràng buộc cho vùng chứa và phần tử con`}),` — cung cấp `,c.jsx(t.code,{children:`binds`}),` (`,c.jsx(t.code,{children:`tabindex="0"`}),`, `,c.jsx(t.code,{children:`aria-activedescendant`}),`, `,c.jsx(t.code,{children:`onFocus`}),`, `,c.jsx(t.code,{children:`onBlur`}),`) cho vùng chứa và `,c.jsx(t.code,{children:`bindsItem()`}),` (`,c.jsx(t.code,{children:`tabindex="-1"`}),`) cho phần tử con mà không làm biến đổi đối tượng đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm soát bật/tắt động`}),` — hỗ trợ giá trị boolean hoặc hàm getter phản hồi qua `,c.jsx(t.code,{children:`control`}),` (`,c.jsx(t.code,{children:`FunctionOr<boolean | undefined>`}),`), theo dõi đồng bộ (`,c.jsx(t.code,{children:`flush: 'sync'`}),`) để gỡ bộ lắng nghe và xóa trạng thái hoạt động ngay lập tức khi bị tắt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ bộ gõ IME và phím tắt hệ thống`}),` — bỏ qua phím mũi tên và `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` khi đang trong phiên nhập IME (`,c.jsx(t.code,{children:`event.isComposing`}),`) hoặc khi nhấn phím bổ trợ `,c.jsx(t.code,{children:`Ctrl`}),`/`,c.jsx(t.code,{children:`Alt`}),`/`,c.jsx(t.code,{children:`Meta`}),` (`,c.jsx(t.code,{children:`isMetaKey`}),`), bảo vệ bộ gõ tiếng Việt Telex/VNI, CJK và phím tắt trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động dọn dẹp vòng đời`}),` — kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` để dừng bộ lắng nghe `,c.jsx(t.code,{children:`keydown`}),`, dừng trình theo dõi `,c.jsx(t.code,{children:`control`}),` và giải phóng tham chiếu DOM trong `,c.jsx(t.code,{children:`onUnmounted()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — tạo thuộc tính `,c.jsx(t.code,{children:`binds`}),` và `,c.jsx(t.code,{children:`bindsItem()`}),` nhất quán khi kết xuất phía máy chủ mà không truy cập biến toàn cục trình duyệt cho tới `,c.jsx(t.code,{children:`onFocus()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bộ điều khiển điều hướng tiêu điểm cùng các thực thể con `,c.jsx(t.code,{children:`FocusDirectionActive`}),` và `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Tham chiếu, phần tử trực tiếp hoặc hàm getter trả về phần tử vùng chứa cha (hoặc `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — Bộ chọn CSS cho các phần tử con tham gia điều hướng tiêu điểm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — Bộ chọn CSS ưu tiên cho phần tử nhận tiêu điểm mặc định ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Tên lớp CSS được gán cho phần tử con đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`control: FunctionOr<boolean | undefined> = true`}),` — Cờ boolean hoặc hàm getter điều khiển việc bật/tắt điều hướng tiêu điểm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FocusDirectionInclude<E>`}),` — Thực thể bộ điều khiển điều hướng tiêu điểm đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const focusDirection = new FocusDirectionInclude(
  container,
  '.grid__item',
  '.grid__item--selected',
  'grid__item--focus',
  () => !props.disabled
)
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — Trả về `,c.jsx(t.code,{children:`{ tabindex: 0, ...active.aria, onFocus, onBlur }`}),` khi `,c.jsx(t.code,{children:`is()`}),` bật, hoặc `,c.jsx(t.code,{children:`{}`}),` khi bị tắt.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`truy-cập-và-trạng-thái`,children:`Truy cập và trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Đánh giá `,c.jsx(t.code,{children:`control`}),` và trả về `,c.jsx(t.code,{children:`true`}),` khi điều hướng tiêu điểm bằng bàn phím được bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getActive(): FocusDirectionActive<E>`}),` — Trả về thực thể quản lý trạng thái `,c.jsx(t.code,{children:`FocusDirectionActive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCoordinates(): FocusDirectionCoordinates<E>`}),` — Trả về thực thể tính toán hình học `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bindsItem(extra?: ConstrBind): ConstrBind`}),` — Gộp `,c.jsx(t.code,{children:`extra`}),` với `,c.jsx(t.code,{children:`tabindex: extra?.tabindex ?? -1`}),` khi đang bật, hoặc trả về bản sao nông của `,c.jsx(t.code,{children:`extra`}),` khi bị tắt.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xử-lý-sự-kiện-và-vòng-đời`,children:`Xử lý sự kiện và vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFocus = (): void`}),` — Khởi tạo phần tử hoạt động mặc định qua `,c.jsx(t.code,{children:`active.initDefault()`}),` và bắt đầu lắng nghe `,c.jsx(t.code,{children:`keydown`}),` cùng trình theo dõi `,c.jsx(t.code,{children:`control`}),` trên vùng chứa khi được bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBlur = (): void`}),` — Dừng lắng nghe `,c.jsx(t.code,{children:`keydown`}),`, dừng trình theo dõi `,c.jsx(t.code,{children:`control`}),` và xóa trạng thái hoạt động cùng các lớp CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted = (): void`}),` — Dừng lắng nghe `,c.jsx(t.code,{children:`keydown`}),`, dừng trình theo dõi `,c.jsx(t.code,{children:`control`}),` và đặt lại các tham chiếu đang lưu đệm khi gỡ thành phần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`constructorItems`}),` của các lớp con `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (như `,c.jsx(t.code,{children:`Collage`}),` và `,c.jsx(t.code,{children:`Pagination`}),`) và gắn trực tiếp vào VNode gốc và VNode phần tử con:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { FocusDirectionInclude } from '@dxtmisha/constructor'

export class CustomGrid extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    focusDirection: {
      item: FocusDirectionInclude,
      parameters: () => [
        this.element,
        '.grid__item',
        '.grid__item--selected',
        'grid__item--focus',
        () => this.props.control
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};