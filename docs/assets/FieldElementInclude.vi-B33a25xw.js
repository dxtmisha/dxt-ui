import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldElementInclude - Quản lý phần tử DOM của trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldelementinclude`,children:`Lớp FieldElementInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldElementInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` giải quyết và quản lý quyền truy cập vào phần tử DOM `,c.jsx(t.code,{children:`<input>`}),` / `,c.jsx(t.code,{children:`<textarea>`}),` gốc của thành phần trường. Lớp tự động mở gói các đối tượng expose của thành phần (`,c.jsx(t.code,{children:`input`}),` hoặc `,c.jsx(t.code,{children:`elementHtml`}),` dưới dạng nút gốc hoặc Vue `,c.jsx(t.code,{children:`Ref`}),`), ủy quyền gọi `,c.jsx(t.code,{children:`clear()`}),` an toàn và hỗ trợ tìm kiếm phần tử liên quan trong `,c.jsx(t.code,{children:`<form>`}),` cha hoặc toàn tài liệu an toàn cho SSR.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Mở gói phần tử thống nhất (`,c.jsx(t.code,{children:`get()`}),`)`]}),` — trích xuất `,c.jsx(t.code,{children:`HTMLInputElement`}),` gốc từ phần tử DOM trực tiếp hoặc từ đối tượng bao chứa thuộc tính `,c.jsx(t.code,{children:`input`}),` hoặc `,c.jsx(t.code,{children:`elementHtml`}),` (tự động mở gói Vue `,c.jsx(t.code,{children:`Ref`}),` qua `,c.jsx(t.code,{children:`unref`}),`, chuẩn hóa `,c.jsx(t.code,{children:`null`}),` thành `,c.jsx(t.code,{children:`undefined`}),` và kiểm tra đối tượng bằng `,c.jsx(t.code,{children:`isObject`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xóa giá trị an toàn trên lớp bao (`,c.jsx(t.code,{children:`clear()`}),`)`]}),` — kiểm tra `,c.jsx(t.code,{children:`isObject(element)`}),` và `,c.jsx(t.code,{children:`isFunction(element.clear)`}),` trước khi gọi `,c.jsx(t.code,{children:`clear()`}),` trên thành phần bao (như `,c.jsx(t.code,{children:`Mask`}),`), bỏ qua an toàn với phần tử gốc hoặc thuộc tính không phải hàm.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tìm kiếm ưu tiên trong biểu mẫu và toàn cục (`,c.jsx(t.code,{children:`findByName()`}),`)`]}),` — chấp nhận `,c.jsx(t.code,{children:`HTMLInputElement`}),` trực tiếp, thuộc tính `,c.jsx(t.code,{children:`name`}),` hoặc bộ chọn CSS; tự động thoát ký tự dấu ngoặc kép, dấu gạch chéo ngược và xuống dòng trong `,c.jsx(t.code,{children:`[name="..."]`}),` để tránh thoát khỏi bộ chọn CSS, và dự phòng tìm trên `,c.jsx(t.code,{children:`document`}),` khi `,c.jsx(t.code,{children:`isGlobal`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chống ngoại lệ và đẳng cấu SSR`}),` — bảo vệ mọi truy vấn DOM bằng `,c.jsx(t.code,{children:`isDomRuntime()`}),` cùng `,c.jsx(t.code,{children:`typeof Element !== 'undefined'`}),`, thoát sớm với bộ chọn rỗng và bắt an toàn lỗi `,c.jsx(t.code,{children:`DOMException`}),` khi bộ chọn CSS không hợp lệ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình quản lý phần tử với thuộc tính trường chỉ đọc và Vue `,c.jsx(t.code,{children:`Ref`}),` trỏ đến phần tử nhập liệu hoặc thực thể thành phần bao.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<FieldElementInput>`}),` — Template ref phản hồi trỏ đến `,c.jsx(t.code,{children:`HTMLInputElement`}),`, `,c.jsx(t.code,{children:`HTMLTextAreaElement`}),`, đối tượng expose của thành phần bao hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldElementInclude`}),` — Thực thể quản lý phần tử trường đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldElementInclude, type FieldElementInput } from '@dxtmisha/constructor'

const inputRef = ref<FieldElementInput>()
const elementItem = new FieldElementInclude({ name: 'password' }, inputRef)
`})}),`
`,c.jsx(t.h3,{id:`truy-cập-phần-tử-và-hành-động`,children:`Truy cập phần tử và hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLInputElement | undefined`}),` — Trả về `,c.jsx(t.code,{children:`HTMLInputElement`}),` gốc được mở gói từ `,c.jsx(t.code,{children:`element.input`}),`, `,c.jsx(t.code,{children:`element.elementHtml`}),` hoặc nút DOM trực tiếp, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi chưa gắn kết (`,c.jsx(t.code,{children:`null`}),` được chuẩn hóa thành `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): Ref<FieldElementInput>`}),` — Trả về Vue `,c.jsx(t.code,{children:`Ref<FieldElementInput>`}),` ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Gọi `,c.jsx(t.code,{children:`element.clear()`}),` khi ref được bao cung cấp hàm `,c.jsx(t.code,{children:`clear`}),` và trả về `,c.jsx(t.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus(selector?: string): void`}),` — Chuyển tiêu điểm bàn phím đến phần tử điều khiển của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static focusElement(target: FieldElementInput, selector?: string): void`}),` — Đặt tiêu điểm vào phần tử DOM tìm được hoặc phần tử con đầu tiên khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static resolveElement(target: FieldElementInput): HTMLInputElement | undefined`}),` — Lấy input gốc từ nút DOM hoặc expose của thành phần (`,c.jsx(t.code,{children:`input`}),` hoặc `,c.jsx(t.code,{children:`elementHtml`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tìm-kiếm-phần-tử`,children:`Tìm kiếm phần tử`}),`
`,c.jsx(t.h4,{id:`findbyname`,children:c.jsx(t.code,{children:`findByName`})}),`
`,c.jsxs(t.p,{children:[`Tìm `,c.jsx(t.code,{children:`HTMLInputElement`}),` đích bằng cách trả về trực tiếp `,c.jsx(t.code,{children:`Element`}),` được truyền vào, tìm theo bộ chọn đã thoát ký tự `,c.jsx(t.code,{children:`[name="..."]`}),` trong `,c.jsx(t.code,{children:`<form>`}),` cha của phần tử hiện tại và tùy chọn tìm dự phòng bằng `,c.jsx(t.code,{children:`document.querySelector`}),` toàn cục.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameSelectors?: string | HTMLInputElement`}),` — Tên trường (`,c.jsx(t.code,{children:`name`}),`), bộ chọn CSS hoặc thực thể `,c.jsx(t.code,{children:`HTMLInputElement`}),` trực tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGlobal: boolean = true`}),` — Có tìm kiếm toàn cục trên `,c.jsx(t.code,{children:`document`}),` khi không tìm thấy trong `,c.jsx(t.code,{children:`<form>`}),` cha hay không.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`HTMLInputElement | undefined`}),` — Phần tử nhập liệu khớp hoặc `,c.jsx(t.code,{children:`undefined`}),` (bao gồm trong SSR hoặc khi bộ chọn không hợp lệ).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const passwordField = elementItem.findByName('password')
const formOnlyMatch = elementItem.findByName('confirmPassword', false)
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldelementinput`,children:`FieldElementInput`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`HTMLInputElement | HTMLTextAreaElement | HTMLElement | Record<string, any> | undefined`}),` — Phần tử DOM hoặc đối tượng expose thành phần được lưu trong Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldElementInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),` và `,c.jsx(t.code,{children:`MenuChip`}),` qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và chia sẻ cho `,c.jsx(t.code,{children:`FieldValueInclude`}),` cùng `,c.jsx(t.code,{children:`FieldMatchInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldElementInclude,
  FieldMatchInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [
        this.props,
        this.element
      ]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem')
      ]
    },
    match: {
      item: FieldMatchInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        () => this.i('value')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};