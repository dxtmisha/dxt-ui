import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FocusDirectionActive - Quản lý phần tử con đang hoạt động`}),`
`,c.jsx(t.h1,{id:`lớp-focusdirectionactive`,children:`Lớp FocusDirectionActive`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FocusDirectionActive`}),` là `,c.jsx(t.strong,{children:`lớp tiện ích trạng thái`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, được sử dụng bởi `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` để quản lý phần tử con đang hoạt động, lớp CSS kích hoạt, kiểm tra tính hợp lệ của bộ nhớ đệm và mã định danh phản hồi `,c.jsx(t.code,{children:`aria-activedescendant`}),` bên trong vùng chứa điều hướng tiêu điểm.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đóng gói trạng thái hoạt động`}),` — tách biệt việc lưu đệm phần tử DOM `,c.jsx(t.code,{children:`current`}),` và đồng bộ `,c.jsx(t.code,{children:`activeId`}),` phản hồi khỏi logic tính toán hình học và sự kiện bàn phím.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp WAI-ARIA`}),` — cung cấp getter `,c.jsx(t.code,{children:`aria`}),` thông qua `,c.jsx(t.code,{children:`AriaStaticInclude.activedescendant`}),`, trả về `,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` khi có ID hoặc `,c.jsx(t.code,{children:`{}`}),` khi không có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động hủy bộ nhớ đệm lỗi thời`}),` — phát hiện các phần tử đã tách khỏi DOM (`,c.jsx(t.code,{children:`!isConnected`}),`) hoặc bị di chuyển ra ngoài vùng chứa (`,c.jsx(t.code,{children:`!container?.contains(...)`}),`) trong `,c.jsx(t.code,{children:`get()`}),` và tự động đặt lại trạng thái.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đầu vào vùng chứa linh hoạt`}),` — chấp nhận Vue `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`HTMLElement`}),` trực tiếp, hàm getter hoặc getter trả về `,c.jsx(t.code,{children:`Ref`}),` thông qua `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` và `,c.jsx(t.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chế độ không lớp CSS an toàn`}),` — bảo vệ khỏi lỗi `,c.jsx(t.code,{children:`DOMException`}),` khi `,c.jsx(t.code,{children:`activeClass`}),` hoặc `,c.jsx(t.code,{children:`selector`}),` rỗng, cho phép chỉ quản lý `,c.jsx(t.code,{children:`aria-activedescendant`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — không truy cập biến toàn cục trình duyệt khi khởi tạo và bỏ qua an toàn khi vùng chứa là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình quản lý trạng thái phần tử con đang hoạt động cho vùng chứa điều hướng tiêu điểm.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Tham chiếu, phần tử trực tiếp hoặc hàm getter trả về phần tử vùng chứa cha (hoặc `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — Bộ chọn CSS cho các phần tử con tham gia điều hướng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — Bộ chọn CSS ưu tiên cho phần tử nhận trạng thái hoạt động mặc định khi mới tiêu điểm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Tên lớp CSS được gán cho phần tử con đang hoạt động.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FocusDirectionActive<E>`}),` — Thực thể trình quản lý trạng thái hoạt động đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(
  container,
  '.menu__item',
  '.menu__item--selected',
  'menu__item--focus'
)
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get aria(): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`AriaStaticInclude.activedescendant(this.activeId.value)`}),` (`,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` khi có giá trị, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string | undefined`}),` — Trả về chuỗi ID phản hồi của phần tử đang hoạt động hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quản-lý-trạng-thái-và-lựa-chọn`,children:`Quản lý trạng thái và lựa chọn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu `,c.jsx(t.code,{children:`get()`}),` trả về một phần tử con đang hoạt động hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLElement | undefined`}),` — Kiểm tra tính hợp lệ của bộ nhớ đệm so với DOM vùng chứa và trả về phần tử đang hoạt động hiện tại, tìm lại theo `,c.jsx(t.code,{children:".${activeClass}"}),` nếu chưa lưu đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Phân giải và trả về phần tử vùng chứa cha từ `,c.jsx(t.code,{children:`Ref`}),`, phần tử trực tiếp hoặc hàm getter đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(targetElement: HTMLElement): this`}),` — Xóa các lớp hoạt động cũ, thêm `,c.jsx(t.code,{children:`activeClass`}),` vào `,c.jsx(t.code,{children:`targetElement`}),`, cập nhật `,c.jsx(t.code,{children:`current`}),` và đồng bộ `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại tham chiếu `,c.jsx(t.code,{children:`current`}),` và `,c.jsx(t.code,{children:`id`}),` mà không thay đổi lớp CSS trên DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Gọi `,c.jsx(t.code,{children:`reset()`}),` và xóa `,c.jsx(t.code,{children:`activeClass`}),` khỏi toàn bộ phần tử bên trong vùng chứa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDefault(): this`}),` — Khởi tạo phần tử mặc định khớp với `,c.jsx(t.code,{children:`activeSelector`}),` (hoặc phần tử đầu tiên khớp `,c.jsx(t.code,{children:`selector`}),`) khi chưa có phần tử nào đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionActive`}),` được khởi tạo bên trong `,c.jsx(t.code,{children:`FocusDirectionInclude`}),`, truy cập qua `,c.jsx(t.code,{children:`getActive()`}),` và cung cấp `,c.jsx(t.code,{children:`aria-activedescendant`}),` cho getter `,c.jsx(t.code,{children:`binds`}),` của vùng chứa:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.item',
  '.item--selected',
  'item--focus',
  true
)

// Truy cập trực tiếp trình quản lý trạng thái hoạt động:
focusDirection.getActive().id
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};