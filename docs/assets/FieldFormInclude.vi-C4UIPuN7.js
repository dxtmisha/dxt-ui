import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldFormInclude - Trình quản lý ngữ cảnh biểu mẫu trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldforminclude`,children:`Lớp FieldFormInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldFormInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` để kết nối trường nhập liệu có tên (`,c.jsx(t.code,{children:`name`}),`) với biểu mẫu cha `,c.jsx(t.code,{children:`Form`}),` thông qua Vue `,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),` (`,c.jsx(t.code,{children:`FORM_NAME_ELEMENT`}),`). Lớp tạo mã định danh duy nhất an toàn cho SSR, đăng ký các phương thức giá trị và xác thực khi khởi tạo, chuyển tiếp dữ liệu xác thực trực tiếp và tự động hủy đăng ký lũy đẳng (idempotent) khi hủy phạm vi hoặc gỡ bỏ thành phần.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kích hoạt lười (`,c.jsx(t.code,{children:`static is()`}),`)`]}),` — cho phép bộ điều phối (`,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`) chỉ khởi tạo `,c.jsx(t.code,{children:`FieldFormInclude`}),` khi `,c.jsx(t.code,{children:`props.name`}),` không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không tốn chi phí khi đứng độc lập`}),` — bảo vệ `,c.jsx(t.code,{children:`inject()`}),` bằng `,c.jsx(t.code,{children:`hasInjectionContext()`}),` và bỏ qua việc tạo `,c.jsx(t.code,{children:`getElement()`}),` cũng như đăng ký `,c.jsx(t.code,{children:`onScopeDispose`}),` khi không có ngữ cảnh `,c.jsx(t.code,{children:`Form`}),` cha (không phát cảnh báo Vue cả trong lẫn ngoài `,c.jsx(t.code,{children:`setup()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp vòng đời lũy đẳng`}),` — tự động hủy đăng ký khỏi `,c.jsx(t.code,{children:`Form`}),` cha qua cả `,c.jsx(t.code,{children:`onScopeDispose`}),` và `,c.jsx(t.code,{children:`onUnmounted`}),`, ngăn chặn gọi trùng `,c.jsx(t.code,{children:`unregister()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định danh duy nhất an toàn SSR`}),` — gán `,c.jsx(t.code,{children:`id`}),` qua `,c.jsx(t.code,{children:`getElementId()`}),` dựa trên `,c.jsx(t.code,{children:`ServerStorage`}),` / `,c.jsx(t.code,{children:`useId()`}),` để cách ly giữa các yêu cầu SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`vị-từ-tĩnh`,children:`Vị từ tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldFormInclude.is(props?: Readonly<FieldAllProps>): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`props?.name`}),` được khai báo và không rỗng.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Đọc ngữ cảnh `,c.jsx(t.code,{children:`FormElementRegistration`}),` từ biểu mẫu cha (`,c.jsx(t.code,{children:`FORM_NAME_ELEMENT`}),`) khi `,c.jsx(t.code,{children:`hasInjectionContext()`}),` đang hoạt động (`,c.jsx(t.code,{children:`setup()`}),` của component hoặc `,c.jsx(t.code,{children:`app.runWithContext()`}),`). Khi có cả ngữ cảnh lẫn `,c.jsx(t.code,{children:`props.name`}),`, đăng ký bản ghi phần tử và gắn `,c.jsx(t.code,{children:`onScopeDispose(this.unregister)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (sử dụng `,c.jsx(t.code,{children:`props.name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Getter lười trả về trình quản lý giá trị của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation: () => FieldValidationInclude`}),` — Getter lười trả về trình quản lý xác thực của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extra?: FunctionOr<Record<string, unknown>>`}),` — Đối tượng hoặc hàm tùy chọn cung cấp thêm trường dữ liệu cho `,c.jsx(t.code,{children:`FormElementItem`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldFormInclude`}),` — Thể hiện tích hợp biểu mẫu đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldFormInclude } from '@dxtmisha/constructor'

const formItem = new FieldFormInclude(
  props,
  () => valueItem,
  () => validationItem
)
`})}),`
`,c.jsx(t.h3,{id:`thao-tác-ngữ-cảnh-biểu-mẫu`,children:`Thao tác ngữ cảnh biểu mẫu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): FormElementItem | undefined`}),` — Tạo `,c.jsx(t.code,{children:`{ id, name, data, ...value().expose(), ...validation().expose(), ...executeFunction(extra) }`}),` hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` nếu thiếu `,c.jsx(t.code,{children:`props.name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue<Value = unknown>(name: string): Value | undefined`}),` — Truy vấn giá trị của một trường cùng cấp đã đăng ký trong `,c.jsx(t.code,{children:`Form`}),` cha theo `,c.jsx(t.code,{children:`name`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateData(data?: FieldValidationItem, event?: InputEvent | Event): void`}),` — Gửi dữ liệu xác thực và nhập liệu mới nhất lên `,c.jsx(t.code,{children:`Form`}),` cha theo `,c.jsx(t.code,{children:`id`}),` của phần tử hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unregister(): void`}),` — Hủy đăng ký phần tử khỏi `,c.jsx(t.code,{children:`Form`}),` cha một cách lũy đẳng nếu đang được đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted(): void`}),` — Ủy quyền cho `,c.jsx(t.code,{children:`unregister()`}),` khi thành phần chủ bị gỡ bỏ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(t.code,{children:`constructorItems`}),` chỉ tạo `,c.jsx(t.code,{children:`FieldFormInclude`}),` khi thành phần cần đến.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`formelementitem`,children:`FormElementItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Mã định danh đăng ký duy nhất (`,c.jsx(t.code,{children:`FieldFormInclude.id`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Thuộc tính `,c.jsx(t.code,{children:`name`}),` của trường dùng làm khóa dữ liệu biểu mẫu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: FieldValidationItem<T>`}),` — Dữ liệu xác thực và giá trị gần nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldBasicExpose<T>`}),` — Các phương thức expose giá trị và xác thực kế thừa (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`getValue`}),`, `,c.jsx(t.code,{children:`setValue`}),`, `,c.jsx(t.code,{children:`clear`}),`, `,c.jsx(t.code,{children:`isChanged`}),`, `,c.jsx(t.code,{children:`checkValidity`}),`, `,c.jsx(t.code,{children:`getValidationMessage`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`formelementregistration`,children:`FormElementRegistration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue: (name: string) => any`}),` — Đọc giá trị của trường con đã đăng ký theo tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`register: (element: FormElementItem<T>) => void`}),` — Đăng ký mô tả phần tử con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unregister?: (id: string) => void`}),` — Callback tùy chọn xóa phần tử con theo `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateData: (id: string, data?: FieldValidationItem<T>, event?: InputEvent) => void`}),` — Cập nhật trạng thái xác thực của phần tử con và kích hoạt sự kiện nhập của biểu mẫu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldFormInclude`}),` được đăng ký lười qua `,c.jsx(t.code,{children:`canCreate: () => FieldFormInclude.is(this.props)`}),` trong `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` và `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};