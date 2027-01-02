import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldEventInclude - Trình quản lý sự kiện trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldeventinclude`,children:`Lớp FieldEventInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldEventInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` để điều phối toàn bộ sự kiện tương tác người dùng cho các thành phần trường nhập liệu. Lớp kiểm tra trạng thái `,c.jsx(t.code,{children:`disabled`}),`/`,c.jsx(t.code,{children:`readonly`}),`, ủy quyền cập nhật giá trị cho `,c.jsx(t.code,{children:`FieldValueInclude`}),`, đồng bộ xác thực qua `,c.jsx(t.code,{children:`FieldValidationInclude`}),`, phát cả sự kiện đầy đủ lẫn rút gọn (`,c.jsx(t.code,{children:`*Lite`}),`) cùng cập nhật `,c.jsx(t.code,{children:`v-model`}),` thông qua `,c.jsx(t.code,{children:`ModelInclude`}),`, và chuyển tiếp dữ liệu tới biểu mẫu cha `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Luồng sự kiện và mô hình thống nhất`}),` — phát `,c.jsx(t.code,{children:`update:value`}),` / `,c.jsx(t.code,{children:`update:modelValue`}),`, sự kiện đầy đủ kèm DOM event (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`change`}),`), sự kiện rút gọn (`,c.jsx(t.code,{children:`inputLite`}),`, `,c.jsx(t.code,{children:`changeLite`}),`) và cập nhật biểu mẫu (`,c.jsx(t.code,{children:`form.updateData`}),`) từ một bộ điều phối `,c.jsx(t.code,{children:`on()`}),` duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kiểm tra trạng thái chặt chẽ (`,c.jsx(t.code,{children:`isEnabled()`}),`)`]}),` — chặn các trình xử lý thay đổi giá trị (`,c.jsx(t.code,{children:`onInput`}),`, `,c.jsx(t.code,{children:`onChange`}),`, `,c.jsx(t.code,{children:`onSelect`}),`, `,c.jsx(t.code,{children:`onChecked`}),`, `,c.jsx(t.code,{children:`onRadio`}),`, `,c.jsx(t.code,{children:`onClear`}),`, `,c.jsx(t.code,{children:`onValue`}),`) khi `,c.jsx(t.code,{children:`disabled`}),` hoặc `,c.jsx(t.code,{children:`readonly`}),` là `,c.jsx(t.code,{children:`true`}),`, đồng thời vẫn giữ hành vi `,c.jsx(t.code,{children:`focus`}),`/`,c.jsx(t.code,{children:`blur`}),` chuẩn HTML cho trường `,c.jsx(t.code,{children:`readonly`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp xác thực và biểu mẫu an toàn`}),` — xử lý an toàn các getter `,c.jsx(t.code,{children:`validation`}),` và `,c.jsx(t.code,{children:`form`}),` tùy chọn hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` mà không gây lỗi runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Quản lý vòng đời Watcher (`,c.jsx(t.code,{children:`onMounted`}),` / `,c.jsx(t.code,{children:`stopWatch`}),`)`]}),` — đăng ký theo dõi `,c.jsx(t.code,{children:`value().itemByFull`}),` khi gắn kết qua `,c.jsx(t.code,{children:`DesignLifecycleAbstract.registerWatch()`}),` có chống trùng lặp và tự động dọn dẹp qua `,c.jsx(t.code,{children:`stopWatch()`}),` trong `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` khi gỡ bỏ, đảm bảo không rò rỉ bộ nhớ và tương thích hoàn toàn với SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điểm mở rộng cho lớp con`}),` — cung cấp các phương thức `,c.jsx(t.code,{children:`protected`}),` (`,c.jsx(t.code,{children:`isValue()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getValidation()`}),`, `,c.jsx(t.code,{children:`emitModel()`}),`) để các lớp chuyên biệt (như `,c.jsx(t.code,{children:`InputPhoneEvent`}),`) bổ sung dữ liệu sự kiện và đồng bộ thêm model.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình quản lý sự kiện trường với các getter phụ thuộc lười (lazy) và một thể hiện `,c.jsx(t.code,{children:`ModelInclude<unknown>`}),` nội bộ gắn với `,c.jsx(t.code,{children:`'value'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (`,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`detail`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change: () => FieldChangeInclude`}),` — Getter trả về đối tượng theo dõi trạng thái thay đổi của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Getter trả về trình quản lý giá trị của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validation?: () => FieldValidationInclude | undefined`}),` — Getter tùy chọn trả về trình quản lý xác thực của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: ConstrEmit<FieldBasicEmits>`}),` — Hàm phát sự kiện Vue cho trường và model.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`form?: () => FieldFormInclude | undefined`}),` — Getter tùy chọn trả về trình đăng ký với biểu mẫu cha.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldEventInclude`}),` — Thể hiện trình quản lý sự kiện trường đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldEventInclude } from '@dxtmisha/constructor'

const eventItem = new FieldEventInclude(
  props,
  () => changeItem,
  () => valueItem,
  () => validationItem,
  emits,
  () => formItem
)
`})}),`
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEnabled(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi cả `,c.jsx(t.code,{children:`props.disabled`}),` và `,c.jsx(t.code,{children:`props.readonly`}),` đều không bằng `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trình-xử-lý-tiêu-điểm-và-nhập-liệu`,children:`Trình xử lý tiêu điểm và nhập liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFocus(event?: FocusEvent): void`}),` — Phát `,c.jsx(t.code,{children:`'focus'`}),` trừ khi `,c.jsx(t.code,{children:`props.disabled === true`}),` (vẫn phát ở chế độ `,c.jsx(t.code,{children:`readonly`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBlur(event?: FocusEvent): void`}),` — Đánh dấu trường đã thay đổi (`,c.jsx(t.code,{children:`change().to()`}),`) khi `,c.jsx(t.code,{children:`isEnabled()`}),` và phát `,c.jsx(t.code,{children:`'blur'`}),` trừ khi `,c.jsx(t.code,{children:`props.disabled === true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onInput(event: InputEvent | Event, data?: Record<string, unknown>): void`}),` — Khi được phép chỉnh sửa, cập nhật xác thực (nếu trường đã thay đổi hoặc có truyền `,c.jsx(t.code,{children:`data`}),` tùy chỉnh), cập nhật giá trị qua `,c.jsx(t.code,{children:`value().setByEvent(data ?? event)`}),` và gọi `,c.jsx(t.code,{children:`on(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onChange(event?: InputEvent | Event): void`}),` — Khi được phép chỉnh sửa, cập nhật xác thực khi có `,c.jsx(t.code,{children:`event`}),`, gọi `,c.jsx(t.code,{children:`change().to()`}),` và `,c.jsx(t.code,{children:`on(event, 'change')`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onSelect(event: Event, data?: Record<string, unknown>): void`}),` — Khi được phép chỉnh sửa, cập nhật giá trị qua `,c.jsx(t.code,{children:`value().setByEvent(data ?? event)`}),` và gọi `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onChecked(event: Event): void`}),` — Khi được phép chỉnh sửa, ủy quyền cho `,c.jsx(t.code,{children:`value().setByChecked(event)`}),` và gọi `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onRadio(event: Event): void`}),` — Khi được phép chỉnh sửa, ủy quyền cho `,c.jsx(t.code,{children:`value().setByRadio(event)`}),` và gọi `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onClear(event?: MouseEvent): void`}),` — Khi được phép chỉnh sửa, xóa giá trị qua `,c.jsx(t.code,{children:`value().clear()`}),` và gọi `,c.jsx(t.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onValue(value?: unknown): void`}),` — Khi được phép chỉnh sửa, gọi `,c.jsx(t.code,{children:`value().set(value)`}),` cho mọi giá trị khác `,c.jsx(t.code,{children:`undefined`}),` (bao gồm `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`null`}),`) và gọi `,c.jsx(t.code,{children:`onAndChange()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phát-sự-kiện-cốt-lõi`,children:`Phát sự kiện cốt lõi`}),`
`,c.jsx(t.h4,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Phát cập nhật model (với `,c.jsx(t.code,{children:`'input'`}),`), gộp dữ liệu xác thực và giá trị, phát `,c.jsx(t.code,{children:`<type>`}),` cùng `,c.jsx(t.code,{children:`<type>Lite`}),`, và gọi `,c.jsx(t.code,{children:`form().updateData()`}),` khi `,c.jsx(t.code,{children:`props.name`}),` được thiết lập.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: E`}),` — Đối tượng sự kiện DOM tùy chọn truyền cho sự kiện đầy đủ và biểu mẫu cha.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string & keyof FieldBasicEmits = 'input'`}),` — Tên sự kiện cần phát (ví dụ: `,c.jsx(t.code,{children:`'input'`}),`, `,c.jsx(t.code,{children:`'change'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thể hiện `,c.jsx(t.code,{children:`FieldEventInclude`}),` hiện tại để hỗ trợ gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventItem.on(inputEvent, 'input')
`})}),`
`,c.jsx(t.h4,{id:`onandchange`,children:c.jsx(t.code,{children:`onAndChange`})}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`isEnabled()`}),` là `,c.jsx(t.code,{children:`true`}),`, lần lượt phát cả `,c.jsx(t.code,{children:`'input'`}),` (qua `,c.jsx(t.code,{children:`on(event)`}),`) và `,c.jsx(t.code,{children:`'change'`}),` (qua `,c.jsx(t.code,{children:`onChange(event)`}),`). Bị bỏ qua khi `,c.jsx(t.code,{children:`disabled`}),` hoặc `,c.jsx(t.code,{children:`readonly`}),` là `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: InputEvent | Event`}),` — Đối tượng sự kiện DOM tùy chọn truyền cho cả hai lần phát.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thể hiện `,c.jsx(t.code,{children:`FieldEventInclude`}),` hiện tại để hỗ trợ gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`eventItem.onAndChange(changeEvent)
`})}),`
`,c.jsx(t.h3,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted(): void`}),` — Dừng watcher trước đó (nếu có) và đăng ký theo dõi `,c.jsx(t.code,{children:`value().itemByFull`}),` qua `,c.jsx(t.code,{children:`registerWatch()`}),` để phát cập nhật model theo phản ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Kế thừa từ `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`; dừng và giải phóng watcher `,c.jsx(t.code,{children:`itemByFull`}),` đang hoạt động (tự động được gọi bởi `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(t.code,{children:`constructorItems`}),` tạo `,c.jsx(t.code,{children:`FieldEventInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldbasicemits`,children:`FieldBasicEmits`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update:value: [value: T]`}),` — Phát cho liên kết hai chiều `,c.jsx(t.code,{children:`:value`}),` tường minh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update:modelValue: [value: T]`}),` — Phát để đồng bộ Vue `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Phát mỗi khi nhập liệu kèm sự kiện DOM và payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputLite: [value: FieldValidationItem<T>]`}),` — Sự kiện nhập liệu rút gọn chỉ mang `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Phát khi xác nhận thay đổi giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`changeLite: [value: FieldValidationItem<T>]`}),` — Sự kiện xác nhận rút gọn chỉ mang `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus: [event: FocusEvent]`}),` — Phát khi điều khiển nhận tiêu điểm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blur: [event: FocusEvent]`}),` — Phát khi điều khiển mất tiêu điểm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Giá trị đầy đủ hiện tại (`,c.jsx(t.code,{children:`value().itemByFull.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueInput?: Value`}),` — Giá trị nhập thô hiện tại (`,c.jsx(t.code,{children:`value().item.value`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`detail?: Record<string, any>`}),` — Siêu dữ liệu bổ sung từ `,c.jsx(t.code,{children:`props.detail`}),` (hoặc lớp con mở rộng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string`}),` — Khóa nhóm xác thực (mặc định `,c.jsx(t.code,{children:`'check'`}),` khi không có `,c.jsx(t.code,{children:`FieldValidationInclude`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: boolean`}),` — Trạng thái hợp lệ từ `,c.jsx(t.code,{children:`FieldValidationInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Thông báo lỗi xác thực hiện tại nếu có.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldEventInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` trên `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (qua lớp con `,c.jsx(t.code,{children:`InputPhoneEvent`}),`), `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` và `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldChangeInclude,
  FieldEventInclude,
  FieldFormInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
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