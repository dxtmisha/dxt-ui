import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldEventInclude - Trình quản lý sự kiện trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldeventinclude`,children:`Lớp FieldEventInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldEventInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` để điều phối toàn bộ sự kiện tương tác người dùng cho các thành phần trường nhập liệu. Lớp kiểm tra trạng thái `,c.jsx(n.code,{children:`disabled`}),`/`,c.jsx(n.code,{children:`readonly`}),`, ủy quyền cập nhật giá trị cho `,c.jsx(n.code,{children:`FieldValueInclude`}),`, đồng bộ xác thực qua `,c.jsx(n.code,{children:`FieldValidationInclude`}),`, phát cả sự kiện đầy đủ lẫn rút gọn (`,c.jsx(n.code,{children:`*Lite`}),`) cùng cập nhật `,c.jsx(n.code,{children:`v-model`}),` thông qua `,c.jsx(n.code,{children:`ModelInclude`}),`, và chuyển tiếp dữ liệu tới biểu mẫu cha `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Luồng sự kiện và mô hình thống nhất`}),` — phát `,c.jsx(n.code,{children:`update:value`}),` / `,c.jsx(n.code,{children:`update:modelValue`}),`, sự kiện đầy đủ kèm DOM event (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`change`}),`), sự kiện rút gọn (`,c.jsx(n.code,{children:`inputLite`}),`, `,c.jsx(n.code,{children:`changeLite`}),`) và cập nhật biểu mẫu (`,c.jsx(n.code,{children:`form.updateData`}),`) từ một bộ điều phối `,c.jsx(n.code,{children:`on()`}),` duy nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kiểm tra trạng thái chặt chẽ (`,c.jsx(n.code,{children:`isEnabled()`}),`)`]}),` — chặn các trình xử lý thay đổi giá trị (`,c.jsx(n.code,{children:`onInput`}),`, `,c.jsx(n.code,{children:`onChange`}),`, `,c.jsx(n.code,{children:`onSelect`}),`, `,c.jsx(n.code,{children:`onChecked`}),`, `,c.jsx(n.code,{children:`onRadio`}),`, `,c.jsx(n.code,{children:`onClear`}),`, `,c.jsx(n.code,{children:`onValue`}),`) khi `,c.jsx(n.code,{children:`disabled`}),` hoặc `,c.jsx(n.code,{children:`readonly`}),` là `,c.jsx(n.code,{children:`true`}),`, đồng thời vẫn giữ hành vi `,c.jsx(n.code,{children:`focus`}),`/`,c.jsx(n.code,{children:`blur`}),` chuẩn HTML cho trường `,c.jsx(n.code,{children:`readonly`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp xác thực và biểu mẫu an toàn`}),` — xử lý an toàn các getter `,c.jsx(n.code,{children:`validation`}),` và `,c.jsx(n.code,{children:`form`}),` tùy chọn hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` mà không gây lỗi runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Quản lý vòng đời Watcher (`,c.jsx(n.code,{children:`onMounted`}),` / `,c.jsx(n.code,{children:`stopWatch`}),`)`]}),` — đăng ký theo dõi `,c.jsx(n.code,{children:`value().itemByFull`}),` khi gắn kết qua `,c.jsx(n.code,{children:`DesignLifecycleAbstract.registerWatch()`}),` có chống trùng lặp và tự động dọn dẹp qua `,c.jsx(n.code,{children:`stopWatch()`}),` trong `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` khi gỡ bỏ, đảm bảo không rò rỉ bộ nhớ và tương thích hoàn toàn với SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điểm mở rộng cho lớp con`}),` — cung cấp các phương thức `,c.jsx(n.code,{children:`protected`}),` (`,c.jsx(n.code,{children:`isValue()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getValidation()`}),`, `,c.jsx(n.code,{children:`emitModel()`}),`) để các lớp chuyên biệt (như `,c.jsx(n.code,{children:`InputPhoneEvent`}),`) bổ sung dữ liệu sự kiện và đồng bộ thêm model.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình quản lý sự kiện trường với các getter phụ thuộc lười (lazy) và một thể hiện `,c.jsx(n.code,{children:`ModelInclude<unknown>`}),` nội bộ gắn với `,c.jsx(n.code,{children:`'value'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (`,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`detail`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change: () => FieldChangeInclude`}),` — Getter trả về đối tượng theo dõi trạng thái thay đổi của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Getter trả về trình quản lý giá trị của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validation?: () => FieldValidationInclude | undefined`}),` — Getter tùy chọn trả về trình quản lý xác thực của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: ConstrEmit<FieldBasicEmits>`}),` — Hàm phát sự kiện Vue cho trường và model.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`form?: () => FieldFormInclude | undefined`}),` — Getter tùy chọn trả về trình đăng ký với biểu mẫu cha.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldEventInclude`}),` — Thể hiện trình quản lý sự kiện trường đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldEventInclude } from '@dxtmisha/constructor'

const eventItem = new FieldEventInclude(
  props,
  () => changeItem,
  () => valueItem,
  () => validationItem,
  emits,
  () => formItem
)
`})}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEnabled(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi cả `,c.jsx(n.code,{children:`props.disabled`}),` và `,c.jsx(n.code,{children:`props.readonly`}),` đều không bằng `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trình-xử-lý-tiêu-điểm-và-nhập-liệu`,children:`Trình xử lý tiêu điểm và nhập liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFocus(event?: FocusEvent): void`}),` — Phát `,c.jsx(n.code,{children:`'focus'`}),` trừ khi `,c.jsx(n.code,{children:`props.disabled === true`}),` (vẫn phát ở chế độ `,c.jsx(n.code,{children:`readonly`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBlur(event?: FocusEvent): void`}),` — Đánh dấu trường đã thay đổi (`,c.jsx(n.code,{children:`change().to()`}),`) khi `,c.jsx(n.code,{children:`isEnabled()`}),` và phát `,c.jsx(n.code,{children:`'blur'`}),` trừ khi `,c.jsx(n.code,{children:`props.disabled === true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onInput(event: InputEvent | Event, data?: Record<string, unknown>): void`}),` — Khi được phép chỉnh sửa, cập nhật xác thực (nếu trường đã thay đổi hoặc có truyền `,c.jsx(n.code,{children:`data`}),` tùy chỉnh), cập nhật giá trị qua `,c.jsx(n.code,{children:`value().setByEvent(data ?? event)`}),` và gọi `,c.jsx(n.code,{children:`on(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onChange(event?: InputEvent | Event): void`}),` — Khi được phép chỉnh sửa, cập nhật xác thực khi có `,c.jsx(n.code,{children:`event`}),`, gọi `,c.jsx(n.code,{children:`change().to()`}),` và `,c.jsx(n.code,{children:`on(event, 'change')`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onSelect(event: Event, data?: Record<string, unknown>): void`}),` — Khi được phép chỉnh sửa, cập nhật giá trị qua `,c.jsx(n.code,{children:`value().setByEvent(data ?? event)`}),` và gọi `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onChecked(event: Event): void`}),` — Khi được phép chỉnh sửa, ủy quyền cho `,c.jsx(n.code,{children:`value().setByChecked(event)`}),` và gọi `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onRadio(event: Event): void`}),` — Khi được phép chỉnh sửa, ủy quyền cho `,c.jsx(n.code,{children:`value().setByRadio(event)`}),` và gọi `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onClear(event?: MouseEvent): void`}),` — Khi được phép chỉnh sửa, xóa giá trị qua `,c.jsx(n.code,{children:`value().clear()`}),` và gọi `,c.jsx(n.code,{children:`onAndChange(event)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onValue(value?: unknown): void`}),` — Khi được phép chỉnh sửa, gọi `,c.jsx(n.code,{children:`value().set(value)`}),` cho mọi giá trị khác `,c.jsx(n.code,{children:`undefined`}),` (bao gồm `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`null`}),`) và gọi `,c.jsx(n.code,{children:`onAndChange()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phát-sự-kiện-cốt-lõi`,children:`Phát sự kiện cốt lõi`}),`
`,c.jsx(n.h4,{id:`on`,children:c.jsx(n.code,{children:`on`})}),`
`,c.jsxs(n.p,{children:[`Phát cập nhật model (với `,c.jsx(n.code,{children:`'input'`}),`), gộp dữ liệu xác thực và giá trị, phát `,c.jsx(n.code,{children:`<type>`}),` cùng `,c.jsx(n.code,{children:`<type>Lite`}),`, và gọi `,c.jsx(n.code,{children:`form().updateData()`}),` khi `,c.jsx(n.code,{children:`props.name`}),` được thiết lập.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: E`}),` — Đối tượng sự kiện DOM tùy chọn truyền cho sự kiện đầy đủ và biểu mẫu cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string & keyof FieldBasicEmits = 'input'`}),` — Tên sự kiện cần phát (ví dụ: `,c.jsx(n.code,{children:`'input'`}),`, `,c.jsx(n.code,{children:`'change'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thể hiện `,c.jsx(n.code,{children:`FieldEventInclude`}),` hiện tại để hỗ trợ gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventItem.on(inputEvent, 'input')
`})}),`
`,c.jsx(n.h4,{id:`onandchange`,children:c.jsx(n.code,{children:`onAndChange`})}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`isEnabled()`}),` là `,c.jsx(n.code,{children:`true`}),`, lần lượt phát cả `,c.jsx(n.code,{children:`'input'`}),` (qua `,c.jsx(n.code,{children:`on(event)`}),`) và `,c.jsx(n.code,{children:`'change'`}),` (qua `,c.jsx(n.code,{children:`onChange(event)`}),`). Bị bỏ qua khi `,c.jsx(n.code,{children:`disabled`}),` hoặc `,c.jsx(n.code,{children:`readonly`}),` là `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: InputEvent | Event`}),` — Đối tượng sự kiện DOM tùy chọn truyền cho cả hai lần phát.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thể hiện `,c.jsx(n.code,{children:`FieldEventInclude`}),` hiện tại để hỗ trợ gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`eventItem.onAndChange(changeEvent)
`})}),`
`,c.jsx(n.h3,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted(): void`}),` — Dừng watcher trước đó (nếu có) và đăng ký theo dõi `,c.jsx(n.code,{children:`value().itemByFull`}),` qua `,c.jsx(n.code,{children:`registerWatch()`}),` để phát cập nhật model theo phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Kế thừa từ `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`; dừng và giải phóng watcher `,c.jsx(n.code,{children:`itemByFull`}),` đang hoạt động (tự động được gọi bởi `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(n.code,{children:`constructorItems`}),` tạo `,c.jsx(n.code,{children:`FieldEventInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldbasicemits`,children:`FieldBasicEmits`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update:value: [value: T]`}),` — Phát cho liên kết hai chiều `,c.jsx(n.code,{children:`:value`}),` tường minh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update:modelValue: [value: T]`}),` — Phát để đồng bộ Vue `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Phát mỗi khi nhập liệu kèm sự kiện DOM và payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputLite: [value: FieldValidationItem<T>]`}),` — Sự kiện nhập liệu rút gọn chỉ mang `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change: [event: InputEvent | Event, value: FieldValidationItem<T>]`}),` — Phát khi xác nhận thay đổi giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`changeLite: [value: FieldValidationItem<T>]`}),` — Sự kiện xác nhận rút gọn chỉ mang `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus: [event: FocusEvent]`}),` — Phát khi điều khiển nhận tiêu điểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blur: [event: FocusEvent]`}),` — Phát khi điều khiển mất tiêu điểm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Giá trị đầy đủ hiện tại (`,c.jsx(n.code,{children:`value().itemByFull.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueInput?: Value`}),` — Giá trị nhập thô hiện tại (`,c.jsx(n.code,{children:`value().item.value`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`detail?: Record<string, any>`}),` — Siêu dữ liệu bổ sung từ `,c.jsx(n.code,{children:`props.detail`}),` (hoặc lớp con mở rộng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string`}),` — Khóa nhóm xác thực (mặc định `,c.jsx(n.code,{children:`'check'`}),` khi không có `,c.jsx(n.code,{children:`FieldValidationInclude`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: boolean`}),` — Trạng thái hợp lệ từ `,c.jsx(n.code,{children:`FieldValidationInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Thông báo lỗi xác thực hiện tại nếu có.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldEventInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` trên `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (qua lớp con `,c.jsx(n.code,{children:`InputPhoneEvent`}),`), `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` và `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};