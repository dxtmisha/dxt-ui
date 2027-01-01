import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/AriaStaticInclude - Trình tạo thuộc tính ARIA tĩnh`}),`
`,c.jsx(n.h1,{id:`lớp-ariastaticinclude`,children:`Lớp AriaStaticInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AriaStaticInclude`}),` là `,c.jsx(n.strong,{children:`lớp tiện ích tĩnh (Static Utility Class)`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, dùng để tạo các đối tượng thuộc tính WAI-ARIA chuẩn hóa và an toàn kiểu (`,c.jsx(n.code,{children:`AriaList`}),`) cho việc gắn kết thuộc tính và trạng thái khả năng truy cập của thành phần.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không tốn chi phí khởi tạo`}),` — toàn bộ phương thức đều là `,c.jsx(n.code,{children:`static`}),`, trả về đối tượng `,c.jsx(n.code,{children:`AriaList`}),` thuần túy để trải trực tiếp vào `,c.jsx(n.code,{children:`get aria()`}),` hoặc thuộc tính VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa boolean nhất quán`}),` — chuyển đổi trạng thái boolean của widget thành chuỗi `,c.jsx(n.code,{children:`'true'`}),` / `,c.jsx(n.code,{children:`'false'`}),` đúng chuẩn ARIA hoặc bỏ qua có điều kiện các thuộc tính không kích hoạt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hàm hỗ trợ tổng hợp cho widget`}),` — cung cấp các bộ tạo gộp (`,c.jsx(n.code,{children:`control`}),`, `,c.jsx(n.code,{children:`modal`}),`) cho nút kích hoạt tương tác, cửa sổ bật lên và hộp thoại modal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bỏ qua không phá hủy`}),` — các phương thức xử lý chuỗi và token tùy chọn trả về `,c.jsx(n.code,{children:`{}`}),` khi giá trị rỗng hoặc `,c.jsx(n.code,{children:`undefined`}),`, giúp không ghi đè thuộc tính sẵn có khi trải đối tượng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR (SSR Isomorphism)`}),` — các phương thức thuần túy, không lưu trạng thái và không phụ thuộc DOM hay biến toàn cục trình duyệt, an toàn cho kết xuất phía máy chủ và quá trình hydrate của Vue.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`hỗ-trợ-boolean--giá-trị`,children:`Hỗ trợ boolean & giá trị`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTrueOrFalse(value?: boolean): 'true' | 'false'`}),` — Chuyển đổi giá trị boolean hoặc `,c.jsx(n.code,{children:`undefined`}),` sang chuỗi chuẩn ARIA `,c.jsx(n.code,{children:`'true'`}),` hoặc `,c.jsx(n.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueMinMax(value?: string | number | null, min?: string | number | null, max?: string | number | null): AriaList`}),` — Trả về các thuộc tính `,c.jsx(n.code,{children:`'aria-valuenow'`}),`, `,c.jsx(n.code,{children:`'aria-valuemin'`}),` và `,c.jsx(n.code,{children:`'aria-valuemax'`}),` cho giá trị dải khác rỗng và xác định (giữ nguyên số `,c.jsx(n.code,{children:`0`}),`), bỏ qua `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`''`}),` và `,c.jsx(n.code,{children:`NaN`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vai-trò--đặt-tên`,children:`Vai trò & đặt tên`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role(role?: RoleType): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ role }`}),` khi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roledescription(roledescription?: string): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-roledescription': roledescription }`}),` khi chuỗi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label(label?: string | number): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-label': label }`}),` cho chuỗi khác rỗng hoặc số khác 0 (chuỗi rỗng và số `,c.jsx(n.code,{children:`0`}),` trả về `,c.jsx(n.code,{children:`{}`}),`; truyền chuỗi `,c.jsx(n.code,{children:`'0'`}),` để giữ nhãn số không).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelledby(id?: string): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-labelledby': id }`}),` khi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`describedby(id?: string): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-describedby': id }`}),` khi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trạng-thái-widget`,children:`Trạng thái widget`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`atomic(isAtomic?: boolean): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-atomic': 'true' | 'false' }`}),` để điều khiển mức độ đọc lại toàn bộ vùng cập nhật động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`busy(isBusy?: boolean): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-busy': 'true' | 'false' }`}),` báo hiệu phần tử đang được cập nhật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checked(isChecked?: AriaList['aria-checked']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-checked': 'true' | 'false' | 'mixed' }`}),` cho hộp kiểm, nút chọn đơn và công tắc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disabled(isDisabled: boolean = true): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-disabled': 'true' }`}),` khi `,c.jsx(n.code,{children:`isDisabled`}),` là `,c.jsx(n.code,{children:`true`}),`, hoặc `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expanded(isExpanded?: boolean): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-expanded': 'true' | 'false' }`}),` cho nút kích hoạt và vùng chứa có thể mở rộng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hidden(isHidden: boolean = true): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-hidden': 'true' | 'false' }`}),` (mặc định `,c.jsx(n.code,{children:`true`}),` cho phần tử trang trí).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`invalid(isInvalid: AriaList['aria-invalid'] = true): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-invalid': 'true' | 'grammar' | 'spelling' }`}),` khi hợp lệ bị lỗi, hoặc `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`false`}),` / `,c.jsx(n.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiselectable(isMultiselectable?: boolean): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-multiselectable': 'true' | 'false' }`}),` cho danh sách chọn nhiều mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pressed(isPressed?: AriaList['aria-pressed']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-pressed': 'true' | 'false' | 'mixed' }`}),` cho nút bật/tắt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly(isReadonly: boolean = true): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-readonly': 'true' }`}),` khi `,c.jsx(n.code,{children:`isReadonly`}),` là `,c.jsx(n.code,{children:`true`}),`, hoặc `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected(isSelected?: boolean | null): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-selected': 'true' | 'false' }`}),` khi `,c.jsx(n.code,{children:`isSelected`}),` khác `,c.jsx(n.code,{children:`undefined`}),` và `,c.jsx(n.code,{children:`null`}),`, hoặc `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`quan-hệ-vùng-động--hướng-bố-cục`,children:`Quan hệ, vùng động & hướng bố cục`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activedescendant(id?: string): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` khi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controls(controls?: string): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-controls': controls }`}),` khi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`current(value?: AriaList['aria-current']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-current': value }`}),` cho token chuỗi không rỗng (`,c.jsx(n.code,{children:`'page'`}),`, `,c.jsx(n.code,{children:`'step'`}),`, v.v.) hoặc `,c.jsx(n.code,{children:`'true'`}),`/`,c.jsx(n.code,{children:`'false'`}),` cho giá trị boolean và `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`haspopup(haspopup?: AriaList['aria-haspopup']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-haspopup': 'true' | popupType }`}),` khi kích hoạt, hoặc `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`'false'`}),` hay `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`autocomplete(value?: AriaList['aria-autocomplete']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-autocomplete': value }`}),` — việc nhập liệu có hiển thị gợi ý hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`live(live?: AriaList['aria-live']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-live': live }`}),` (`,c.jsx(n.code,{children:`'off' | 'polite' | 'assertive'`}),`) khi có giá trị, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orientation(orientation?: AriaList['aria-orientation']): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-orientation': orientation }`}),` (`,c.jsx(n.code,{children:`'horizontal' | 'vertical' | 'undefined'`}),`) khi có giá trị, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort(sortDir?: AriaList['aria-sort'] | (string & {})): AriaList`}),` — Trả về `,c.jsx(n.code,{children:`{ 'aria-sort': sortDir }`}),` khi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-tổng-hợp`,children:`Phương thức tổng hợp`}),`
`,c.jsx(n.h4,{id:`control`,children:c.jsx(n.code,{children:`control`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng thuộc tính ARIA tổng hợp (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`aria-controls`}),`, `,c.jsx(n.code,{children:`aria-haspopup`}),`, `,c.jsx(n.code,{children:`aria-expanded`}),`) cho các phần tử điều khiển tương tác và nút kích hoạt.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Định danh phần tử kích hoạt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controls?: string`}),` — Định danh phần tử bật lên hoặc bảng điều khiển được quản lý.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`haspopup?: AriaList['aria-haspopup']`}),` — Loại cửa sổ bật lên (`,c.jsx(n.code,{children:`'menu'`}),`, `,c.jsx(n.code,{children:`'dialog'`}),`, `,c.jsx(n.code,{children:`'listbox'`}),`, v.v.) hoặc giá trị boolean.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expanded?: boolean`}),` — Trạng thái mở rộng của phần tử được điều khiển.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Đối tượng thuộc tính ARIA tổng hợp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AriaStaticInclude } from '@dxtmisha/constructor'

const triggerAria = AriaStaticInclude.control(
  'menu-trigger',
  'menu-panel',
  'menu',
  true
)
// { id: 'menu-trigger', 'aria-controls': 'menu-panel', 'aria-haspopup': 'menu', 'aria-expanded': 'true' }
`})}),`
`,c.jsx(n.h4,{id:`ariamodal`,children:c.jsx(n.code,{children:`ariaModal`})}),`
`,c.jsxs(n.p,{children:[`Trả về `,c.jsx(n.code,{children:`{ 'aria-modal': 'true' }`}),` khi `,c.jsx(n.code,{children:`isModal`}),` là `,c.jsx(n.code,{children:`true`}),`, hoặc `,c.jsx(n.code,{children:`{}`}),` khi `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModal: boolean = true`}),` — Hộp thoại có giới hạn tương tác trong nội dung của nó hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Đối tượng chứa thuộc tính `,c.jsx(n.code,{children:`aria-modal`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const modalAttr = AriaStaticInclude.ariaModal(true)
// { 'aria-modal': 'true' }
`})}),`
`,c.jsx(n.h4,{id:`modal`,children:c.jsx(n.code,{children:`modal`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng thuộc tính ARIA tổng hợp (`,c.jsx(n.code,{children:`aria-modal`}),`, `,c.jsx(n.code,{children:`aria-labelledby`}),`, `,c.jsx(n.code,{children:`aria-describedby`}),`) cho cửa sổ modal và vùng hộp thoại.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModal: boolean = true`}),` — Cửa sổ có phải là modal hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ariaLabelledby?: string`}),` — Định danh phần tử tiêu đề.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ariaDescribedby?: string`}),` — Định danh phần tử mô tả.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AriaList`}),` — Đối tượng thuộc tính ARIA tổng hợp cho modal.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dialogAria = AriaStaticInclude.modal(
  true,
  'dialog-title',
  'dialog-description'
)
// { 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', 'aria-describedby': 'dialog-description' }
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`arialist`,children:`AriaList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-label'?: string`}),` — Chuỗi tên truy cập cho phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-labelledby'?: string`}),` — Định danh phần tử đóng vai trò nhãn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-describedby'?: string`}),` — Định danh phần tử mô tả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-controls'?: string`}),` — Định danh phần tử được điều khiển.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-expanded'?: AriaTrueOrFalse`}),` — Trạng thái mở rộng/thu gọn của phần tử được điều khiển.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-haspopup'?: AriaTrueOrFalse | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid'`}),` — Loại cửa sổ bật lên được kích hoạt bởi phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'aria-modal'?: AriaTrueOrFalse`}),` — Chỉ báo hộp thoại modal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'role'?: RoleType`}),` — Vai trò ARIA ngữ nghĩa của phần tử.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-sử-dụng`,children:`Kiến trúc sử dụng`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`AriaStaticInclude`}),` được thiết kế để kết hợp bên trong getter `,c.jsx(n.code,{children:`get aria(): AriaList`}),` của lớp điều phối cùng với các lớp `,c.jsx(n.code,{children:`Include`}),` động:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AriaStaticInclude, type AriaList } from '@dxtmisha/constructor'

export class CustomButton {
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('button'),
      ...AriaStaticInclude.label(this.props.ariaLabel),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled)),
      ...AriaStaticInclude.pressed(this.isPressed)
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};