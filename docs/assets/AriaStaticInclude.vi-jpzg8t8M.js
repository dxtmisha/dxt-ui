import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/AriaStaticInclude - Trình tạo thuộc tính ARIA tĩnh`}),`
`,c.jsx(t.h1,{id:`lớp-ariastaticinclude`,children:`Lớp AriaStaticInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AriaStaticInclude`}),` là `,c.jsx(t.strong,{children:`lớp tiện ích tĩnh (Static Utility Class)`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, dùng để tạo các đối tượng thuộc tính WAI-ARIA chuẩn hóa và an toàn kiểu (`,c.jsx(t.code,{children:`AriaList`}),`) cho việc gắn kết thuộc tính và trạng thái khả năng truy cập của thành phần.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không tốn chi phí khởi tạo`}),` — toàn bộ phương thức đều là `,c.jsx(t.code,{children:`static`}),`, trả về đối tượng `,c.jsx(t.code,{children:`AriaList`}),` thuần túy để trải trực tiếp vào `,c.jsx(t.code,{children:`get aria()`}),` hoặc thuộc tính VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa boolean nhất quán`}),` — chuyển đổi trạng thái boolean của widget thành chuỗi `,c.jsx(t.code,{children:`'true'`}),` / `,c.jsx(t.code,{children:`'false'`}),` đúng chuẩn ARIA hoặc bỏ qua có điều kiện các thuộc tính không kích hoạt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hàm hỗ trợ tổng hợp cho widget`}),` — cung cấp các bộ tạo gộp (`,c.jsx(t.code,{children:`control`}),`, `,c.jsx(t.code,{children:`modal`}),`) cho nút kích hoạt tương tác, cửa sổ bật lên và hộp thoại modal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bỏ qua không phá hủy`}),` — các phương thức xử lý chuỗi và token tùy chọn trả về `,c.jsx(t.code,{children:`{}`}),` khi giá trị rỗng hoặc `,c.jsx(t.code,{children:`undefined`}),`, giúp không ghi đè thuộc tính sẵn có khi trải đối tượng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR (SSR Isomorphism)`}),` — các phương thức thuần túy, không lưu trạng thái và không phụ thuộc DOM hay biến toàn cục trình duyệt, an toàn cho kết xuất phía máy chủ và quá trình hydrate của Vue.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`hỗ-trợ-boolean--giá-trị`,children:`Hỗ trợ boolean & giá trị`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTrueOrFalse(value?: boolean): 'true' | 'false'`}),` — Chuyển đổi giá trị boolean hoặc `,c.jsx(t.code,{children:`undefined`}),` sang chuỗi chuẩn ARIA `,c.jsx(t.code,{children:`'true'`}),` hoặc `,c.jsx(t.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueMinMax(value?: string | number | null, min?: string | number | null, max?: string | number | null): AriaList`}),` — Trả về các thuộc tính `,c.jsx(t.code,{children:`'aria-valuenow'`}),`, `,c.jsx(t.code,{children:`'aria-valuemin'`}),` và `,c.jsx(t.code,{children:`'aria-valuemax'`}),` cho giá trị dải khác rỗng và xác định (giữ nguyên số `,c.jsx(t.code,{children:`0`}),`), bỏ qua `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`''`}),` và `,c.jsx(t.code,{children:`NaN`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vai-trò--đặt-tên`,children:`Vai trò & đặt tên`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role(role?: RoleType): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ role }`}),` khi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roledescription(roledescription?: string): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-roledescription': roledescription }`}),` khi chuỗi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label(label?: string | number): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-label': label }`}),` cho chuỗi khác rỗng hoặc số khác 0 (chuỗi rỗng và số `,c.jsx(t.code,{children:`0`}),` trả về `,c.jsx(t.code,{children:`{}`}),`; truyền chuỗi `,c.jsx(t.code,{children:`'0'`}),` để giữ nhãn số không).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelledby(id?: string): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-labelledby': id }`}),` khi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`describedby(id?: string): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-describedby': id }`}),` khi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trạng-thái-widget`,children:`Trạng thái widget`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`atomic(isAtomic?: boolean): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-atomic': 'true' | 'false' }`}),` để điều khiển mức độ đọc lại toàn bộ vùng cập nhật động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`busy(isBusy?: boolean): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-busy': 'true' | 'false' }`}),` báo hiệu phần tử đang được cập nhật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checked(isChecked?: AriaList['aria-checked']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-checked': 'true' | 'false' | 'mixed' }`}),` cho hộp kiểm, nút chọn đơn và công tắc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disabled(isDisabled: boolean = true): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-disabled': 'true' }`}),` khi `,c.jsx(t.code,{children:`isDisabled`}),` là `,c.jsx(t.code,{children:`true`}),`, hoặc `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expanded(isExpanded?: boolean): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-expanded': 'true' | 'false' }`}),` cho nút kích hoạt và vùng chứa có thể mở rộng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hidden(isHidden: boolean = true): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-hidden': 'true' | 'false' }`}),` (mặc định `,c.jsx(t.code,{children:`true`}),` cho phần tử trang trí).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`invalid(isInvalid: AriaList['aria-invalid'] = true): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-invalid': 'true' | 'grammar' | 'spelling' }`}),` khi hợp lệ bị lỗi, hoặc `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`false`}),` / `,c.jsx(t.code,{children:`'false'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiselectable(isMultiselectable?: boolean): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-multiselectable': 'true' | 'false' }`}),` cho danh sách chọn nhiều mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pressed(isPressed?: AriaList['aria-pressed']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-pressed': 'true' | 'false' | 'mixed' }`}),` cho nút bật/tắt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly(isReadonly: boolean = true): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-readonly': 'true' }`}),` khi `,c.jsx(t.code,{children:`isReadonly`}),` là `,c.jsx(t.code,{children:`true`}),`, hoặc `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected(isSelected?: boolean | null): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-selected': 'true' | 'false' }`}),` khi `,c.jsx(t.code,{children:`isSelected`}),` khác `,c.jsx(t.code,{children:`undefined`}),` và `,c.jsx(t.code,{children:`null`}),`, hoặc `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`quan-hệ-vùng-động--hướng-bố-cục`,children:`Quan hệ, vùng động & hướng bố cục`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activedescendant(id?: string): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` khi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controls(controls?: string): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-controls': controls }`}),` khi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`current(value?: AriaList['aria-current']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-current': value }`}),` cho token chuỗi không rỗng (`,c.jsx(t.code,{children:`'page'`}),`, `,c.jsx(t.code,{children:`'step'`}),`, v.v.) hoặc `,c.jsx(t.code,{children:`'true'`}),`/`,c.jsx(t.code,{children:`'false'`}),` cho giá trị boolean và `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`haspopup(haspopup?: AriaList['aria-haspopup']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-haspopup': 'true' | popupType }`}),` khi kích hoạt, hoặc `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`'false'`}),` hay `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`autocomplete(value?: AriaList['aria-autocomplete']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-autocomplete': value }`}),` — việc nhập liệu có hiển thị gợi ý hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`live(live?: AriaList['aria-live']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-live': live }`}),` (`,c.jsx(t.code,{children:`'off' | 'polite' | 'assertive'`}),`) khi có giá trị, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orientation(orientation?: AriaList['aria-orientation']): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-orientation': orientation }`}),` (`,c.jsx(t.code,{children:`'horizontal' | 'vertical' | 'undefined'`}),`) khi có giá trị, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort(sortDir?: AriaList['aria-sort'] | (string & {})): AriaList`}),` — Trả về `,c.jsx(t.code,{children:`{ 'aria-sort': sortDir }`}),` khi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-tổng-hợp`,children:`Phương thức tổng hợp`}),`
`,c.jsx(t.h4,{id:`control`,children:c.jsx(t.code,{children:`control`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng thuộc tính ARIA tổng hợp (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`aria-controls`}),`, `,c.jsx(t.code,{children:`aria-haspopup`}),`, `,c.jsx(t.code,{children:`aria-expanded`}),`) cho các phần tử điều khiển tương tác và nút kích hoạt.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Định danh phần tử kích hoạt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controls?: string`}),` — Định danh phần tử bật lên hoặc bảng điều khiển được quản lý.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`haspopup?: AriaList['aria-haspopup']`}),` — Loại cửa sổ bật lên (`,c.jsx(t.code,{children:`'menu'`}),`, `,c.jsx(t.code,{children:`'dialog'`}),`, `,c.jsx(t.code,{children:`'listbox'`}),`, v.v.) hoặc giá trị boolean.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expanded?: boolean`}),` — Trạng thái mở rộng của phần tử được điều khiển.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Đối tượng thuộc tính ARIA tổng hợp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AriaStaticInclude } from '@dxtmisha/constructor'

const triggerAria = AriaStaticInclude.control(
  'menu-trigger',
  'menu-panel',
  'menu',
  true
)
// { id: 'menu-trigger', 'aria-controls': 'menu-panel', 'aria-haspopup': 'menu', 'aria-expanded': 'true' }
`})}),`
`,c.jsx(t.h4,{id:`ariamodal`,children:c.jsx(t.code,{children:`ariaModal`})}),`
`,c.jsxs(t.p,{children:[`Trả về `,c.jsx(t.code,{children:`{ 'aria-modal': 'true' }`}),` khi `,c.jsx(t.code,{children:`isModal`}),` là `,c.jsx(t.code,{children:`true`}),`, hoặc `,c.jsx(t.code,{children:`{}`}),` khi `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModal: boolean = true`}),` — Hộp thoại có giới hạn tương tác trong nội dung của nó hay không.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Đối tượng chứa thuộc tính `,c.jsx(t.code,{children:`aria-modal`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const modalAttr = AriaStaticInclude.ariaModal(true)
// { 'aria-modal': 'true' }
`})}),`
`,c.jsx(t.h4,{id:`modal`,children:c.jsx(t.code,{children:`modal`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng thuộc tính ARIA tổng hợp (`,c.jsx(t.code,{children:`aria-modal`}),`, `,c.jsx(t.code,{children:`aria-labelledby`}),`, `,c.jsx(t.code,{children:`aria-describedby`}),`) cho cửa sổ modal và vùng hộp thoại.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModal: boolean = true`}),` — Cửa sổ có phải là modal hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ariaLabelledby?: string`}),` — Định danh phần tử tiêu đề.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ariaDescribedby?: string`}),` — Định danh phần tử mô tả.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AriaList`}),` — Đối tượng thuộc tính ARIA tổng hợp cho modal.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dialogAria = AriaStaticInclude.modal(
  true,
  'dialog-title',
  'dialog-description'
)
// { 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', 'aria-describedby': 'dialog-description' }
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`arialist`,children:`AriaList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-label'?: string`}),` — Chuỗi tên truy cập cho phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-labelledby'?: string`}),` — Định danh phần tử đóng vai trò nhãn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-describedby'?: string`}),` — Định danh phần tử mô tả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-controls'?: string`}),` — Định danh phần tử được điều khiển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-expanded'?: AriaTrueOrFalse`}),` — Trạng thái mở rộng/thu gọn của phần tử được điều khiển.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-haspopup'?: AriaTrueOrFalse | 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid'`}),` — Loại cửa sổ bật lên được kích hoạt bởi phần tử.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'aria-modal'?: AriaTrueOrFalse`}),` — Chỉ báo hộp thoại modal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'role'?: RoleType`}),` — Vai trò ARIA ngữ nghĩa của phần tử.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-sử-dụng`,children:`Kiến trúc sử dụng`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`AriaStaticInclude`}),` được thiết kế để kết hợp bên trong getter `,c.jsx(t.code,{children:`get aria(): AriaList`}),` của lớp điều phối cùng với các lớp `,c.jsx(t.code,{children:`Include`}),` động:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AriaStaticInclude, type AriaList } from '@dxtmisha/constructor'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};