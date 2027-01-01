import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldFormInclude - Trình quản lý ngữ cảnh biểu mẫu trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldforminclude`,children:`Lớp FieldFormInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldFormInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` để kết nối trường nhập liệu có tên (`,c.jsx(n.code,{children:`name`}),`) với biểu mẫu cha `,c.jsx(n.code,{children:`Form`}),` thông qua Vue `,c.jsx(n.code,{children:`provide`}),`/`,c.jsx(n.code,{children:`inject`}),` (`,c.jsx(n.code,{children:`FORM_NAME_ELEMENT`}),`). Lớp tạo mã định danh duy nhất an toàn cho SSR, đăng ký các phương thức giá trị và xác thực khi khởi tạo, chuyển tiếp dữ liệu xác thực trực tiếp và tự động hủy đăng ký lũy đẳng (idempotent) khi hủy phạm vi hoặc gỡ bỏ thành phần.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kích hoạt lười (`,c.jsx(n.code,{children:`static is()`}),`)`]}),` — cho phép bộ điều phối (`,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`) chỉ khởi tạo `,c.jsx(n.code,{children:`FieldFormInclude`}),` khi `,c.jsx(n.code,{children:`props.name`}),` không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không tốn chi phí khi đứng độc lập`}),` — bảo vệ `,c.jsx(n.code,{children:`inject()`}),` bằng `,c.jsx(n.code,{children:`hasInjectionContext()`}),` và bỏ qua việc tạo `,c.jsx(n.code,{children:`getElement()`}),` cũng như đăng ký `,c.jsx(n.code,{children:`onScopeDispose`}),` khi không có ngữ cảnh `,c.jsx(n.code,{children:`Form`}),` cha (không phát cảnh báo Vue cả trong lẫn ngoài `,c.jsx(n.code,{children:`setup()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp vòng đời lũy đẳng`}),` — tự động hủy đăng ký khỏi `,c.jsx(n.code,{children:`Form`}),` cha qua cả `,c.jsx(n.code,{children:`onScopeDispose`}),` và `,c.jsx(n.code,{children:`onUnmounted`}),`, ngăn chặn gọi trùng `,c.jsx(n.code,{children:`unregister()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định danh duy nhất an toàn SSR`}),` — gán `,c.jsx(n.code,{children:`id`}),` qua `,c.jsx(n.code,{children:`getElementId()`}),` dựa trên `,c.jsx(n.code,{children:`ServerStorage`}),` / `,c.jsx(n.code,{children:`useId()`}),` để cách ly giữa các yêu cầu SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldFormInclude.is(props?: Readonly<FieldAllProps>): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`props?.name`}),` được khai báo và không rỗng.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Đọc ngữ cảnh `,c.jsx(n.code,{children:`FormElementRegistration`}),` từ biểu mẫu cha (`,c.jsx(n.code,{children:`FORM_NAME_ELEMENT`}),`) khi `,c.jsx(n.code,{children:`hasInjectionContext()`}),` đang hoạt động (`,c.jsx(n.code,{children:`setup()`}),` của component hoặc `,c.jsx(n.code,{children:`app.runWithContext()`}),`). Khi có cả ngữ cảnh lẫn `,c.jsx(n.code,{children:`props.name`}),`, đăng ký bản ghi phần tử và gắn `,c.jsx(n.code,{children:`onScopeDispose(this.unregister)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (sử dụng `,c.jsx(n.code,{children:`props.name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Getter lười trả về trình quản lý giá trị của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation: () => FieldValidationInclude`}),` — Getter lười trả về trình quản lý xác thực của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extra?: FunctionOr<Record<string, unknown>>`}),` — Đối tượng hoặc hàm tùy chọn cung cấp thêm trường dữ liệu cho `,c.jsx(n.code,{children:`FormElementItem`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldFormInclude`}),` — Thể hiện tích hợp biểu mẫu đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldFormInclude } from '@dxtmisha/constructor'

const formItem = new FieldFormInclude(
  props,
  () => valueItem,
  () => validationItem
)
`})}),`
`,c.jsx(n.h3,{id:`thao-tác-ngữ-cảnh-biểu-mẫu`,children:`Thao tác ngữ cảnh biểu mẫu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): FormElementItem | undefined`}),` — Tạo `,c.jsx(n.code,{children:`{ id, name, data, ...value().expose(), ...validation().expose(), ...executeFunction(extra) }`}),` hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` nếu thiếu `,c.jsx(n.code,{children:`props.name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue<Value = unknown>(name: string): Value | undefined`}),` — Truy vấn giá trị của một trường cùng cấp đã đăng ký trong `,c.jsx(n.code,{children:`Form`}),` cha theo `,c.jsx(n.code,{children:`name`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateData(data?: FieldValidationItem, event?: InputEvent | Event): void`}),` — Gửi dữ liệu xác thực và nhập liệu mới nhất lên `,c.jsx(n.code,{children:`Form`}),` cha theo `,c.jsx(n.code,{children:`id`}),` của phần tử hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unregister(): void`}),` — Hủy đăng ký phần tử khỏi `,c.jsx(n.code,{children:`Form`}),` cha một cách lũy đẳng nếu đang được đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted(): void`}),` — Ủy quyền cho `,c.jsx(n.code,{children:`unregister()`}),` khi thành phần chủ bị gỡ bỏ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(n.code,{children:`constructorItems`}),` chỉ tạo `,c.jsx(n.code,{children:`FieldFormInclude`}),` khi thành phần cần đến.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`formelementitem`,children:`FormElementItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Mã định danh đăng ký duy nhất (`,c.jsx(n.code,{children:`FieldFormInclude.id`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Thuộc tính `,c.jsx(n.code,{children:`name`}),` của trường dùng làm khóa dữ liệu biểu mẫu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: FieldValidationItem<T>`}),` — Dữ liệu xác thực và giá trị gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldBasicExpose<T>`}),` — Các phương thức expose giá trị và xác thực kế thừa (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`getValue`}),`, `,c.jsx(n.code,{children:`setValue`}),`, `,c.jsx(n.code,{children:`clear`}),`, `,c.jsx(n.code,{children:`isChanged`}),`, `,c.jsx(n.code,{children:`checkValidity`}),`, `,c.jsx(n.code,{children:`getValidationMessage`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`formelementregistration`,children:`FormElementRegistration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue: (name: string) => any`}),` — Đọc giá trị của trường con đã đăng ký theo tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`register: (element: FormElementItem<T>) => void`}),` — Đăng ký mô tả phần tử con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unregister?: (id: string) => void`}),` — Callback tùy chọn xóa phần tử con theo `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void`}),` — Cập nhật trạng thái xác thực của phần tử con và kích hoạt sự kiện nhập của biểu mẫu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldFormInclude`}),` được đăng ký lười qua `,c.jsx(n.code,{children:`canCreate: () => FieldFormInclude.is(this.props)`}),` trong `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` và `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldEventInclude,
  FieldFormInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits,
        () => this.callInstance('form', item => item)
      ]
    },
    form: {
      item: FieldFormInclude,
      canCreate: () => FieldFormInclude.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('validation')
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [/* ... */]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};