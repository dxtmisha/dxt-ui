import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldElementInclude - Quản lý phần tử DOM của trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldelementinclude`,children:`Lớp FieldElementInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldElementInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` giải quyết và quản lý quyền truy cập vào phần tử DOM `,c.jsx(n.code,{children:`<input>`}),` / `,c.jsx(n.code,{children:`<textarea>`}),` gốc của thành phần trường. Lớp tự động mở gói các đối tượng expose của thành phần (`,c.jsx(n.code,{children:`input`}),` hoặc `,c.jsx(n.code,{children:`elementHtml`}),` dưới dạng nút gốc hoặc Vue `,c.jsx(n.code,{children:`Ref`}),`), ủy quyền gọi `,c.jsx(n.code,{children:`clear()`}),` an toàn và hỗ trợ tìm kiếm phần tử liên quan trong `,c.jsx(n.code,{children:`<form>`}),` cha hoặc toàn tài liệu an toàn cho SSR.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Mở gói phần tử thống nhất (`,c.jsx(n.code,{children:`get()`}),`)`]}),` — trích xuất `,c.jsx(n.code,{children:`HTMLInputElement`}),` gốc từ phần tử DOM trực tiếp hoặc từ đối tượng bao chứa thuộc tính `,c.jsx(n.code,{children:`input`}),` hoặc `,c.jsx(n.code,{children:`elementHtml`}),` (tự động mở gói Vue `,c.jsx(n.code,{children:`Ref`}),` qua `,c.jsx(n.code,{children:`unref`}),`, chuẩn hóa `,c.jsx(n.code,{children:`null`}),` thành `,c.jsx(n.code,{children:`undefined`}),` và kiểm tra đối tượng bằng `,c.jsx(n.code,{children:`isObject`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Xóa giá trị an toàn trên lớp bao (`,c.jsx(n.code,{children:`clear()`}),`)`]}),` — kiểm tra `,c.jsx(n.code,{children:`isObject(element)`}),` và `,c.jsx(n.code,{children:`isFunction(element.clear)`}),` trước khi gọi `,c.jsx(n.code,{children:`clear()`}),` trên thành phần bao (như `,c.jsx(n.code,{children:`Mask`}),`), bỏ qua an toàn với phần tử gốc hoặc thuộc tính không phải hàm.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tìm kiếm ưu tiên trong biểu mẫu và toàn cục (`,c.jsx(n.code,{children:`findByName()`}),`)`]}),` — chấp nhận `,c.jsx(n.code,{children:`HTMLInputElement`}),` trực tiếp, thuộc tính `,c.jsx(n.code,{children:`name`}),` hoặc bộ chọn CSS; tự động thoát ký tự dấu ngoặc kép, dấu gạch chéo ngược và xuống dòng trong `,c.jsx(n.code,{children:`[name="..."]`}),` để tránh thoát khỏi bộ chọn CSS, và dự phòng tìm trên `,c.jsx(n.code,{children:`document`}),` khi `,c.jsx(n.code,{children:`isGlobal`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chống ngoại lệ và đẳng cấu SSR`}),` — bảo vệ mọi truy vấn DOM bằng `,c.jsx(n.code,{children:`isDomRuntime()`}),` cùng `,c.jsx(n.code,{children:`typeof Element !== 'undefined'`}),`, thoát sớm với bộ chọn rỗng và bắt an toàn lỗi `,c.jsx(n.code,{children:`DOMException`}),` khi bộ chọn CSS không hợp lệ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình quản lý phần tử với thuộc tính trường chỉ đọc và Vue `,c.jsx(n.code,{children:`Ref`}),` trỏ đến phần tử nhập liệu hoặc thực thể thành phần bao.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<FieldElementInput>`}),` — Template ref phản hồi trỏ đến `,c.jsx(n.code,{children:`HTMLInputElement`}),`, `,c.jsx(n.code,{children:`HTMLTextAreaElement`}),`, đối tượng expose của thành phần bao hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldElementInclude`}),` — Thực thể quản lý phần tử trường đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldElementInclude, type FieldElementInput } from '@dxtmisha/constructor'

const inputRef = ref<FieldElementInput>()
const elementItem = new FieldElementInclude({ name: 'password' }, inputRef)
`})}),`
`,c.jsx(n.h3,{id:`truy-cập-phần-tử-và-hành-động`,children:`Truy cập phần tử và hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLInputElement | undefined`}),` — Trả về `,c.jsx(n.code,{children:`HTMLInputElement`}),` gốc được mở gói từ `,c.jsx(n.code,{children:`element.input`}),`, `,c.jsx(n.code,{children:`element.elementHtml`}),` hoặc nút DOM trực tiếp, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi chưa gắn kết (`,c.jsx(n.code,{children:`null`}),` được chuẩn hóa thành `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): Ref<FieldElementInput>`}),` — Trả về Vue `,c.jsx(n.code,{children:`Ref<FieldElementInput>`}),` ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Gọi `,c.jsx(n.code,{children:`element.clear()`}),` khi ref được bao cung cấp hàm `,c.jsx(n.code,{children:`clear`}),` và trả về `,c.jsx(n.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus(selector?: string): void`}),` — Chuyển tiêu điểm bàn phím đến phần tử điều khiển của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static focusElement(target: FieldElementInput, selector?: string): void`}),` — Đặt tiêu điểm vào phần tử DOM tìm được hoặc phần tử con đầu tiên khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static resolveElement(target: FieldElementInput): HTMLInputElement | undefined`}),` — Lấy input gốc từ nút DOM hoặc expose của thành phần (`,c.jsx(n.code,{children:`input`}),` hoặc `,c.jsx(n.code,{children:`elementHtml`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tìm-kiếm-phần-tử`,children:`Tìm kiếm phần tử`}),`
`,c.jsx(n.h4,{id:`findbyname`,children:c.jsx(n.code,{children:`findByName`})}),`
`,c.jsxs(n.p,{children:[`Tìm `,c.jsx(n.code,{children:`HTMLInputElement`}),` đích bằng cách trả về trực tiếp `,c.jsx(n.code,{children:`Element`}),` được truyền vào, tìm theo bộ chọn đã thoát ký tự `,c.jsx(n.code,{children:`[name="..."]`}),` trong `,c.jsx(n.code,{children:`<form>`}),` cha của phần tử hiện tại và tùy chọn tìm dự phòng bằng `,c.jsx(n.code,{children:`document.querySelector`}),` toàn cục.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameSelectors?: string | HTMLInputElement`}),` — Tên trường (`,c.jsx(n.code,{children:`name`}),`), bộ chọn CSS hoặc thực thể `,c.jsx(n.code,{children:`HTMLInputElement`}),` trực tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGlobal: boolean = true`}),` — Có tìm kiếm toàn cục trên `,c.jsx(n.code,{children:`document`}),` khi không tìm thấy trong `,c.jsx(n.code,{children:`<form>`}),` cha hay không.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`HTMLInputElement | undefined`}),` — Phần tử nhập liệu khớp hoặc `,c.jsx(n.code,{children:`undefined`}),` (bao gồm trong SSR hoặc khi bộ chọn không hợp lệ).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const passwordField = elementItem.findByName('password')
const formOnlyMatch = elementItem.findByName('confirmPassword', false)
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldelementinput`,children:`FieldElementInput`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`HTMLInputElement | HTMLTextAreaElement | HTMLElement | Record<string, any> | undefined`}),` — Phần tử DOM hoặc đối tượng expose thành phần được lưu trong Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldElementInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),` và `,c.jsx(n.code,{children:`MenuChip`}),` qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và chia sẻ cho `,c.jsx(n.code,{children:`FieldValueInclude`}),` cùng `,c.jsx(n.code,{children:`FieldMatchInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};