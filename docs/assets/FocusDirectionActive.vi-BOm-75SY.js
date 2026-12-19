import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FocusDirectionActive - Quản lý phần tử con đang hoạt động`}),`
`,c.jsx(n.h1,{id:`lớp-focusdirectionactive`,children:`Lớp FocusDirectionActive`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FocusDirectionActive`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích trạng thái`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, được sử dụng bởi `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` để quản lý phần tử con đang hoạt động, lớp CSS kích hoạt, kiểm tra tính hợp lệ của bộ nhớ đệm và mã định danh phản hồi `,c.jsx(n.code,{children:`aria-activedescendant`}),` bên trong vùng chứa điều hướng tiêu điểm.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đóng gói trạng thái hoạt động`}),` — tách biệt việc lưu đệm phần tử DOM `,c.jsx(n.code,{children:`current`}),` và đồng bộ `,c.jsx(n.code,{children:`activeId`}),` phản hồi khỏi logic tính toán hình học và sự kiện bàn phím.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp WAI-ARIA`}),` — cung cấp getter `,c.jsx(n.code,{children:`aria`}),` thông qua `,c.jsx(n.code,{children:`AriaStaticInclude.activedescendant`}),`, trả về `,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` khi có ID hoặc `,c.jsx(n.code,{children:`{}`}),` khi không có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hủy bộ nhớ đệm lỗi thời`}),` — phát hiện các phần tử đã tách khỏi DOM (`,c.jsx(n.code,{children:`!isConnected`}),`) hoặc bị di chuyển ra ngoài vùng chứa (`,c.jsx(n.code,{children:`!container?.contains(...)`}),`) trong `,c.jsx(n.code,{children:`get()`}),` và tự động đặt lại trạng thái.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đầu vào vùng chứa linh hoạt`}),` — chấp nhận Vue `,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`HTMLElement`}),` trực tiếp, hàm getter hoặc getter trả về `,c.jsx(n.code,{children:`Ref`}),` thông qua `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` và `,c.jsx(n.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chế độ không lớp CSS an toàn`}),` — bảo vệ khỏi lỗi `,c.jsx(n.code,{children:`DOMException`}),` khi `,c.jsx(n.code,{children:`activeClass`}),` hoặc `,c.jsx(n.code,{children:`selector`}),` rỗng, cho phép chỉ quản lý `,c.jsx(n.code,{children:`aria-activedescendant`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — không truy cập biến toàn cục trình duyệt khi khởi tạo và bỏ qua an toàn khi vùng chứa là `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trình quản lý trạng thái phần tử con đang hoạt động cho vùng chứa điều hướng tiêu điểm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Tham chiếu, phần tử trực tiếp hoặc hàm getter trả về phần tử vùng chứa cha (hoặc `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — Bộ chọn CSS cho các phần tử con tham gia điều hướng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — Bộ chọn CSS ưu tiên cho phần tử nhận trạng thái hoạt động mặc định khi mới tiêu điểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Tên lớp CSS được gán cho phần tử con đang hoạt động.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FocusDirectionActive<E>`}),` — Thực thể trình quản lý trạng thái hoạt động đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(
  container,
  '.menu__item',
  '.menu__item--selected',
  'menu__item--focus'
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get aria(): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`AriaStaticInclude.activedescendant(this.activeId.value)`}),` (`,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` khi có giá trị, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string | undefined`}),` — Trả về chuỗi ID phản hồi của phần tử đang hoạt động hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quản-lý-trạng-thái-và-lựa-chọn`,children:`Quản lý trạng thái và lựa chọn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu `,c.jsx(n.code,{children:`get()`}),` trả về một phần tử con đang hoạt động hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLElement | undefined`}),` — Kiểm tra tính hợp lệ của bộ nhớ đệm so với DOM vùng chứa và trả về phần tử đang hoạt động hiện tại, tìm lại theo `,c.jsx(n.code,{children:".${activeClass}"}),` nếu chưa lưu đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Phân giải và trả về phần tử vùng chứa cha từ `,c.jsx(n.code,{children:`Ref`}),`, phần tử trực tiếp hoặc hàm getter đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(targetElement: HTMLElement): this`}),` — Xóa các lớp hoạt động cũ, thêm `,c.jsx(n.code,{children:`activeClass`}),` vào `,c.jsx(n.code,{children:`targetElement`}),`, cập nhật `,c.jsx(n.code,{children:`current`}),` và đồng bộ `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại tham chiếu `,c.jsx(n.code,{children:`current`}),` và `,c.jsx(n.code,{children:`id`}),` mà không thay đổi lớp CSS trên DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Gọi `,c.jsx(n.code,{children:`reset()`}),` và xóa `,c.jsx(n.code,{children:`activeClass`}),` khỏi toàn bộ phần tử bên trong vùng chứa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDefault(): this`}),` — Khởi tạo phần tử mặc định khớp với `,c.jsx(n.code,{children:`activeSelector`}),` (hoặc phần tử đầu tiên khớp `,c.jsx(n.code,{children:`selector`}),`) khi chưa có phần tử nào đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionActive`}),` được khởi tạo bên trong `,c.jsx(n.code,{children:`FocusDirectionInclude`}),`, truy cập qua `,c.jsx(n.code,{children:`getActive()`}),` và cung cấp `,c.jsx(n.code,{children:`aria-activedescendant`}),` cho getter `,c.jsx(n.code,{children:`binds`}),` của vùng chứa:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.item',
  '.item--selected',
  'item--focus',
  true
)

// Truy cập trực tiếp trình quản lý trạng thái hoạt động:
focusDirection.getActive().id
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};