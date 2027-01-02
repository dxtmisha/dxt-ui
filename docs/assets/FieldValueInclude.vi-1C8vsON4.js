import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldValueInclude - Trình quản lý giá trị trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldvalueinclude`,children:`Lớp FieldValueInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldValueInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` để quản lý trạng thái giá trị phản ứng cho mọi điều khiển trường nhập liệu. Lớp đồng bộ `,c.jsx(t.code,{children:`props.value`}),` và `,c.jsx(t.code,{children:`props.modelValue`}),`, theo dõi độ đầy đủ (`,c.jsx(t.code,{children:`isFull`}),`) và trạng thái chỉnh sửa tạm thời (`,c.jsx(t.code,{children:`hasEdit`}),`), hỗ trợ chọn đơn/đa qua `,c.jsx(t.code,{children:`setValues`}),`, ánh xạ `,c.jsx(t.code,{children:`valueVariant`}),` cho checkbox/radio và dọn dẹp watcher theo vòng đời khi gỡ bỏ thành phần.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái giá trị & độ đầy đủ phản ứng`}),` — duy trì `,c.jsx(t.code,{children:`item`}),` (`,c.jsx(t.code,{children:`Ref<Value | undefined>`}),`), `,c.jsx(t.code,{children:`isFull`}),` (`,c.jsx(t.code,{children:`Ref<boolean>`}),`) và `,c.jsx(t.code,{children:`itemByFull`}),` tính toán (hỗ trợ `,c.jsx(t.code,{children:`isValueVariant`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`So sánh không mất dữ liệu & chuyển đổi `,c.jsx(t.code,{children:`multiple`})]}),` — giữ nguyên khoảng trắng đầu/cuối, phân biệt `,c.jsx(t.code,{children:`0`}),`/`,c.jsx(t.code,{children:`false`}),` và `,c.jsx(t.code,{children:`1`}),`/`,c.jsx(t.code,{children:`true`}),`, cho phép bỏ chọn phần tử cuối cùng trong chế độ `,c.jsx(t.code,{children:`multiple`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đồng bộ props bên ngoài đầy đủ (`,c.jsx(t.code,{children:`onMounted`}),` / `,c.jsx(t.code,{children:`stopWatch`}),`)`]}),` — đồng bộ thay đổi từ `,c.jsx(t.code,{children:`props.value`}),` và `,c.jsx(t.code,{children:`props.modelValue`}),` (bao gồm xóa về `,c.jsx(t.code,{children:`''`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`), chống trùng lặp khi gắn lại qua `,c.jsx(t.code,{children:`registerWatch()`}),` và tự động dọn dẹp qua `,c.jsx(t.code,{children:`stopWatch()`}),` được `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` gọi khi hủy gắn kết.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chuyển đổi kiểu & xử lý số 0 (`,c.jsx(t.code,{children:`isZeroTrue`}),`)`]}),` — cung cấp `,c.jsx(t.code,{children:`number`}),`, `,c.jsx(t.code,{children:`string`}),`, `,c.jsx(t.code,{children:`boolean`}),`, `,c.jsx(t.code,{children:`length`}),`, `,c.jsx(t.code,{children:`is()`}),`, `,c.jsx(t.code,{children:`isValue()`}),` và `,c.jsx(t.code,{children:`getToArray()`}),`, hỗ trợ cấu hình coi `,c.jsx(t.code,{children:`0`}),` và `,c.jsx(t.code,{children:`'0'`}),` là có dữ liệu.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`API Expose tiêu chuẩn (`,c.jsx(t.code,{children:`expose()`}),`)`]}),` — trả về `,c.jsx(t.code,{children:`{ value, getValue, setValue, clear }`}),` sẵn sàng cho `,c.jsx(t.code,{children:`defineExpose`}),` và `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình quản lý giá trị phản ứng từ `,c.jsx(t.code,{children:`props.value`}),`, `,c.jsx(t.code,{children:`props.modelValue`}),` hoặc `,c.jsx(t.code,{children:`original`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>`}),` — Thuộc tính giá trị đầu vào chỉ đọc của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: () => FieldElementInclude | undefined`}),` — Getter lười tùy chọn để đồng bộ `,c.jsx(t.code,{children:`setValue()`}),` / `,c.jsx(t.code,{children:`clear()`}),` tới thành phần con bọc bên trong.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`original?: RefOrNormal<Value>`}),` — Giá trị mặc định dự phòng khi cả `,c.jsx(t.code,{children:`value`}),` và `,c.jsx(t.code,{children:`modelValue`}),` là `,c.jsx(t.code,{children:`undefined`}),`, hoặc sau khi gọi `,c.jsx(t.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMultiple: RefOrNormalOrFunction<boolean | undefined> = true`}),` — Bật chế độ mảng `,c.jsx(t.code,{children:`props.multiple`}),` trong `,c.jsx(t.code,{children:`setValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Chuyển đổi giá trị boolean đúng thành `,c.jsx(t.code,{children:`props.valueVariant`}),` trong `,c.jsx(t.code,{children:`itemByFull`}),` và ủy quyền `,c.jsx(t.code,{children:`expose().setValue()`}),` cho `,c.jsx(t.code,{children:`setValueByRadio()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Coi số `,c.jsx(t.code,{children:`0`}),` và chuỗi `,c.jsx(t.code,{children:`'0'`}),` là giá trị đã điền trong `,c.jsx(t.code,{children:`boolean`}),`, `,c.jsx(t.code,{children:`is()`}),` và `,c.jsx(t.code,{children:`isValue()`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldValueInclude<Value>`}),` — Thể hiện trình quản lý giá trị trường đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldValueInclude } from '@dxtmisha/constructor'

const valueItem = new FieldValueInclude<string>(
  props,
  () => elementItem,
  undefined,
  true,
  false,
  true
)
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-phản-ứng--getter`,children:`Thuộc tính phản ứng & Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<Value | undefined>`}),` — Giá trị phản ứng thô hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly isFull: Ref<boolean>`}),` — Cho biết giá trị hiện tại đã hoàn chỉnh hay chưa (dùng cho mặt nạ và số điện thoại).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly itemByFull: ComputedRef<Value | undefined>`}),` — Giá trị hiện tại (hoặc `,c.jsx(t.code,{children:`props.valueVariant`}),` khi bật `,c.jsx(t.code,{children:`isValueVariant`}),`) nếu `,c.jsx(t.code,{children:`isFull`}),` là `,c.jsx(t.code,{children:`true`}),`, ngược lại là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get boolean(): boolean`}),` — Trạng thái có dữ liệu có xét `,c.jsx(t.code,{children:`isZeroTrue`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get length(): number`}),` — Độ dài chuỗi/mảng/tập hợp qua `,c.jsx(t.code,{children:`getLength(item.value)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get number(): number`}),` — Giá trị chuyển đổi sang số, hoặc `,c.jsx(t.code,{children:`0`}),` khi rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get string(): string`}),` — Biểu diễn chuỗi qua `,c.jsx(t.code,{children:`anyToString(item.value)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`trạng-thái--truy-xuất`,children:`Trạng thái & Truy xuất`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`hasEdit`}),`, `,c.jsx(t.code,{children:`boolean`}),` hoặc `,c.jsx(t.code,{children:`props.placeholder`}),` có hiệu lực.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`hasEdit`}),` hoặc `,c.jsx(t.code,{children:`boolean`}),` có hiệu lực.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Value | undefined`}),` — Trả về `,c.jsx(t.code,{children:`item.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToArray(): Value[]`}),` — Trả về `,c.jsx(t.code,{children:`item.value`}),` dưới dạng mảng qua `,c.jsx(t.code,{children:`toArray()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`thay-đổi-giá-trị--hành-động`,children:`Thay đổi giá trị & Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value: unknown): this`}),` — Cập nhật `,c.jsx(t.code,{children:`item.value`}),` qua `,c.jsx(t.code,{children:`setValues()`}),` (tuân thủ `,c.jsx(t.code,{children:`multiple`}),` và `,c.jsx(t.code,{children:`maxlength`}),`) và chuyển tiếp `,c.jsx(t.code,{children:`setValue()`}),` cho thành phần bọc ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByChecked(event: Event): this`}),` — Gán `,c.jsx(t.code,{children:`input.checked`}),` từ `,c.jsx(t.code,{children:`event.target`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByEvent(eventValue: unknown): this`}),` — Áp dụng giá trị, `,c.jsx(t.code,{children:`hasEdit`}),` và `,c.jsx(t.code,{children:`isFull`}),` từ đối tượng sự kiện, payload dữ liệu hoặc giá trị nguyên thủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByRadio(event: Event): this`}),` — Gán `,c.jsx(t.code,{children:`input.value`}),` khi được chọn hoặc `,c.jsx(t.code,{children:`''`}),` khi bỏ chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this`}),` — Gán `,c.jsx(t.code,{children:`target.checked`}),` cho checkbox hoặc `,c.jsx(t.code,{children:`target.value`}),` cho các phần tử input, textarea và select khác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setFull(isFull: boolean): void`}),` — Cập nhật `,c.jsx(t.code,{children:`isFull.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHasEdit(hasEdit: boolean): void`}),` — Cập nhật `,c.jsx(t.code,{children:`hasEdit.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToOriginal(): this`}),` — Khôi phục `,c.jsx(t.code,{children:`item.value`}),` về `,c.jsx(t.code,{children:`getOriginal()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValueByRadio(value: unknown): this`}),` — Gán giá trị boolean `,c.jsx(t.code,{children:`value === props.valueVariant`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Đặt lại `,c.jsx(t.code,{children:`item.value`}),` về `,c.jsx(t.code,{children:`unref(original)`}),`, gọi `,c.jsx(t.code,{children:`element?.()?.clear()`}),`, đặt `,c.jsx(t.code,{children:`hasEdit = false`}),` và `,c.jsx(t.code,{children:`isFull = true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expose(): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'>`}),` — Trả về giao diện expose giá trị tiêu chuẩn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onMounted(): void`}),` — Chống trùng lặp và bắt đầu theo dõi `,c.jsx(t.code,{children:`props.value`}),` cùng `,c.jsx(t.code,{children:`props.modelValue`}),` qua `,c.jsx(t.code,{children:`registerWatch()`}),` để đồng bộ cập nhật từ bên ngoài.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWatch(): this`}),` — Kế thừa từ `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`; dừng và giải phóng watcher props đang hoạt động (tự động được gọi bởi `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldvalueprops`,children:`FieldValueProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Value`}),` — Giá trị được kiểm soát không dùng `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelValue?: Value`}),` — Giá trị liên kết `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`placeholder?: string`}),` — Văn bản gợi ý ảnh hưởng đến `,c.jsx(t.code,{children:`is()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: boolean`}),` — Bật chế độ chọn nhiều phần tử mảng khi `,c.jsx(t.code,{children:`isMultiple`}),` được kích hoạt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxlength?: NumberOrString`}),` — Số lượng phần tử tối đa trong chế độ `,c.jsx(t.code,{children:`multiple`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldValueInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` trên tất cả thành phần trường (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` qua `,c.jsx(t.code,{children:`InputPhoneValue`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` và `,c.jsx(t.code,{children:`SliderField`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, type NumberOrString } from '@dxtmisha/functional'
import { FieldElementInclude, FieldValueInclude } from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [this.props, this.element]
    },
    value: {
      item: FieldValueInclude<NumberOrString>,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        undefined,
        true,
        false,
        true
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};