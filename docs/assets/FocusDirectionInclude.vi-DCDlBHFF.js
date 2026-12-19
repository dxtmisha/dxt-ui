import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FocusDirectionInclude - Bộ điều khiển điều hướng tiêu điểm bằng bàn phím`}),`
`,c.jsx(n.h1,{id:`lớp-focusdirectioninclude`,children:`Lớp FocusDirectionInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` là `,c.jsx(n.strong,{children:`lớp tích hợp điều phối`}),` kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, dùng để quản lý điều hướng tiêu điểm 2D qua các phần tử con bằng phím mũi tên (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowRight`}),`), kích hoạt bằng `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` và đồng bộ `,c.jsx(n.code,{children:`aria-activedescendant`}),` trong khi giữ tiêu điểm trình duyệt trên vùng chứa cha.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiến trúc phân tách mô-đun`}),` — kết hợp `,c.jsx(n.code,{children:`FocusDirectionActive`}),` (trạng thái phần tử đang hoạt động, lớp CSS và `,c.jsx(n.code,{children:`aria-activedescendant`}),`) cùng `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` (tìm kiếm không gian 2D) trong một lớp điều phối thống nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ràng buộc cho vùng chứa và phần tử con`}),` — cung cấp `,c.jsx(n.code,{children:`binds`}),` (`,c.jsx(n.code,{children:`tabindex="0"`}),`, `,c.jsx(n.code,{children:`aria-activedescendant`}),`, `,c.jsx(n.code,{children:`onFocus`}),`, `,c.jsx(n.code,{children:`onBlur`}),`) cho vùng chứa và `,c.jsx(n.code,{children:`bindsItem()`}),` (`,c.jsx(n.code,{children:`tabindex="-1"`}),`) cho phần tử con mà không làm biến đổi đối tượng đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm soát bật/tắt động`}),` — hỗ trợ giá trị boolean hoặc hàm getter phản hồi qua `,c.jsx(n.code,{children:`control`}),` (`,c.jsx(n.code,{children:`FunctionOr<boolean | undefined>`}),`), theo dõi đồng bộ (`,c.jsx(n.code,{children:`flush: 'sync'`}),`) để gỡ bộ lắng nghe và xóa trạng thái hoạt động ngay lập tức khi bị tắt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ bộ gõ IME và phím tắt hệ thống`}),` — bỏ qua phím mũi tên và `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` khi đang trong phiên nhập IME (`,c.jsx(n.code,{children:`event.isComposing`}),`) hoặc khi nhấn phím bổ trợ `,c.jsx(n.code,{children:`Ctrl`}),`/`,c.jsx(n.code,{children:`Alt`}),`/`,c.jsx(n.code,{children:`Meta`}),` (`,c.jsx(n.code,{children:`isMetaKey`}),`), bảo vệ bộ gõ tiếng Việt Telex/VNI, CJK và phím tắt trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động dọn dẹp vòng đời`}),` — kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` để dừng bộ lắng nghe `,c.jsx(n.code,{children:`keydown`}),`, dừng trình theo dõi `,c.jsx(n.code,{children:`control`}),` và giải phóng tham chiếu DOM trong `,c.jsx(n.code,{children:`onUnmounted()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — tạo thuộc tính `,c.jsx(n.code,{children:`binds`}),` và `,c.jsx(n.code,{children:`bindsItem()`}),` nhất quán khi kết xuất phía máy chủ mà không truy cập biến toàn cục trình duyệt cho tới `,c.jsx(n.code,{children:`onFocus()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bộ điều khiển điều hướng tiêu điểm cùng các thực thể con `,c.jsx(n.code,{children:`FocusDirectionActive`}),` và `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Tham chiếu, phần tử trực tiếp hoặc hàm getter trả về phần tử vùng chứa cha (hoặc `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — Bộ chọn CSS cho các phần tử con tham gia điều hướng tiêu điểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — Bộ chọn CSS ưu tiên cho phần tử nhận tiêu điểm mặc định ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Tên lớp CSS được gán cho phần tử con đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`control: FunctionOr<boolean | undefined> = true`}),` — Cờ boolean hoặc hàm getter điều khiển việc bật/tắt điều hướng tiêu điểm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FocusDirectionInclude<E>`}),` — Thực thể bộ điều khiển điều hướng tiêu điểm đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — Trả về `,c.jsx(n.code,{children:`{ tabindex: 0, ...active.aria, onFocus, onBlur }`}),` khi `,c.jsx(n.code,{children:`is()`}),` bật, hoặc `,c.jsx(n.code,{children:`{}`}),` khi bị tắt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`truy-cập-và-trạng-thái`,children:`Truy cập và trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Đánh giá `,c.jsx(n.code,{children:`control`}),` và trả về `,c.jsx(n.code,{children:`true`}),` khi điều hướng tiêu điểm bằng bàn phím được bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getActive(): FocusDirectionActive<E>`}),` — Trả về thực thể quản lý trạng thái `,c.jsx(n.code,{children:`FocusDirectionActive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCoordinates(): FocusDirectionCoordinates<E>`}),` — Trả về thực thể tính toán hình học `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bindsItem(extra?: ConstrBind): ConstrBind`}),` — Gộp `,c.jsx(n.code,{children:`extra`}),` với `,c.jsx(n.code,{children:`tabindex: extra?.tabindex ?? -1`}),` khi đang bật, hoặc trả về bản sao nông của `,c.jsx(n.code,{children:`extra`}),` khi bị tắt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xử-lý-sự-kiện-và-vòng-đời`,children:`Xử lý sự kiện và vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFocus = (): void`}),` — Khởi tạo phần tử hoạt động mặc định qua `,c.jsx(n.code,{children:`active.initDefault()`}),` và bắt đầu lắng nghe `,c.jsx(n.code,{children:`keydown`}),` cùng trình theo dõi `,c.jsx(n.code,{children:`control`}),` trên vùng chứa khi được bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBlur = (): void`}),` — Dừng lắng nghe `,c.jsx(n.code,{children:`keydown`}),`, dừng trình theo dõi `,c.jsx(n.code,{children:`control`}),` và xóa trạng thái hoạt động cùng các lớp CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted = (): void`}),` — Dừng lắng nghe `,c.jsx(n.code,{children:`keydown`}),`, dừng trình theo dõi `,c.jsx(n.code,{children:`control`}),` và đặt lại các tham chiếu đang lưu đệm khi gỡ thành phần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`constructorItems`}),` của các lớp con `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (như `,c.jsx(n.code,{children:`Collage`}),` và `,c.jsx(n.code,{children:`Pagination`}),`) và gắn trực tiếp vào VNode gốc và VNode phần tử con:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};