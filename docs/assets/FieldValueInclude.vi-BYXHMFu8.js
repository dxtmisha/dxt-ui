import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldValueInclude - Trình quản lý giá trị trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldvalueinclude`,children:`Lớp FieldValueInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldValueInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` kế thừa `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` để quản lý trạng thái giá trị phản ứng cho mọi điều khiển trường nhập liệu. Lớp đồng bộ `,c.jsx(n.code,{children:`props.value`}),` và `,c.jsx(n.code,{children:`props.modelValue`}),`, theo dõi độ đầy đủ (`,c.jsx(n.code,{children:`isFull`}),`) và trạng thái chỉnh sửa tạm thời (`,c.jsx(n.code,{children:`hasEdit`}),`), hỗ trợ chọn đơn/đa qua `,c.jsx(n.code,{children:`setValues`}),`, ánh xạ `,c.jsx(n.code,{children:`valueVariant`}),` cho checkbox/radio và dọn dẹp watcher theo vòng đời khi gỡ bỏ thành phần.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái giá trị & độ đầy đủ phản ứng`}),` — duy trì `,c.jsx(n.code,{children:`item`}),` (`,c.jsx(n.code,{children:`Ref<Value | undefined>`}),`), `,c.jsx(n.code,{children:`isFull`}),` (`,c.jsx(n.code,{children:`Ref<boolean>`}),`) và `,c.jsx(n.code,{children:`itemByFull`}),` tính toán (hỗ trợ `,c.jsx(n.code,{children:`isValueVariant`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`So sánh không mất dữ liệu & chuyển đổi `,c.jsx(n.code,{children:`multiple`})]}),` — giữ nguyên khoảng trắng đầu/cuối, phân biệt `,c.jsx(n.code,{children:`0`}),`/`,c.jsx(n.code,{children:`false`}),` và `,c.jsx(n.code,{children:`1`}),`/`,c.jsx(n.code,{children:`true`}),`, cho phép bỏ chọn phần tử cuối cùng trong chế độ `,c.jsx(n.code,{children:`multiple`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đồng bộ props bên ngoài đầy đủ (`,c.jsx(n.code,{children:`onMounted`}),` / `,c.jsx(n.code,{children:`stopWatch`}),`)`]}),` — đồng bộ thay đổi từ `,c.jsx(n.code,{children:`props.value`}),` và `,c.jsx(n.code,{children:`props.modelValue`}),` (bao gồm xóa về `,c.jsx(n.code,{children:`''`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`), chống trùng lặp khi gắn lại qua `,c.jsx(n.code,{children:`registerWatch()`}),` và tự động dọn dẹp qua `,c.jsx(n.code,{children:`stopWatch()`}),` được `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` gọi khi hủy gắn kết.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Chuyển đổi kiểu & xử lý số 0 (`,c.jsx(n.code,{children:`isZeroTrue`}),`)`]}),` — cung cấp `,c.jsx(n.code,{children:`number`}),`, `,c.jsx(n.code,{children:`string`}),`, `,c.jsx(n.code,{children:`boolean`}),`, `,c.jsx(n.code,{children:`length`}),`, `,c.jsx(n.code,{children:`is()`}),`, `,c.jsx(n.code,{children:`isValue()`}),` và `,c.jsx(n.code,{children:`getToArray()`}),`, hỗ trợ cấu hình coi `,c.jsx(n.code,{children:`0`}),` và `,c.jsx(n.code,{children:`'0'`}),` là có dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`API Expose tiêu chuẩn (`,c.jsx(n.code,{children:`expose()`}),`)`]}),` — trả về `,c.jsx(n.code,{children:`{ value, getValue, setValue, clear }`}),` sẵn sàng cho `,c.jsx(n.code,{children:`defineExpose`}),` và `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình quản lý giá trị phản ứng từ `,c.jsx(n.code,{children:`props.value`}),`, `,c.jsx(n.code,{children:`props.modelValue`}),` hoặc `,c.jsx(n.code,{children:`original`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>`}),` — Thuộc tính giá trị đầu vào chỉ đọc của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: () => FieldElementInclude | undefined`}),` — Getter lười tùy chọn để đồng bộ `,c.jsx(n.code,{children:`setValue()`}),` / `,c.jsx(n.code,{children:`clear()`}),` tới thành phần con bọc bên trong.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`original?: RefOrNormal<Value>`}),` — Giá trị mặc định dự phòng khi cả `,c.jsx(n.code,{children:`value`}),` và `,c.jsx(n.code,{children:`modelValue`}),` là `,c.jsx(n.code,{children:`undefined`}),`, hoặc sau khi gọi `,c.jsx(n.code,{children:`clear()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMultiple: RefOrNormalOrFunction<boolean | undefined> = true`}),` — Bật chế độ mảng `,c.jsx(n.code,{children:`props.multiple`}),` trong `,c.jsx(n.code,{children:`setValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Chuyển đổi giá trị boolean đúng thành `,c.jsx(n.code,{children:`props.valueVariant`}),` trong `,c.jsx(n.code,{children:`itemByFull`}),` và ủy quyền `,c.jsx(n.code,{children:`expose().setValue()`}),` cho `,c.jsx(n.code,{children:`setValueByRadio()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false`}),` — Coi số `,c.jsx(n.code,{children:`0`}),` và chuỗi `,c.jsx(n.code,{children:`'0'`}),` là giá trị đã điền trong `,c.jsx(n.code,{children:`boolean`}),`, `,c.jsx(n.code,{children:`is()`}),` và `,c.jsx(n.code,{children:`isValue()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldValueInclude<Value>`}),` — Thể hiện trình quản lý giá trị trường đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldValueInclude } from '@dxtmisha/constructor'

const valueItem = new FieldValueInclude<string>(
  props,
  () => elementItem,
  undefined,
  true,
  false,
  true
)
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-phản-ứng--getter`,children:`Thuộc tính phản ứng & Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<Value | undefined>`}),` — Giá trị phản ứng thô hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly isFull: Ref<boolean>`}),` — Cho biết giá trị hiện tại đã hoàn chỉnh hay chưa (dùng cho mặt nạ và số điện thoại).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly itemByFull: ComputedRef<Value | undefined>`}),` — Giá trị hiện tại (hoặc `,c.jsx(n.code,{children:`props.valueVariant`}),` khi bật `,c.jsx(n.code,{children:`isValueVariant`}),`) nếu `,c.jsx(n.code,{children:`isFull`}),` là `,c.jsx(n.code,{children:`true`}),`, ngược lại là `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get boolean(): boolean`}),` — Trạng thái có dữ liệu có xét `,c.jsx(n.code,{children:`isZeroTrue`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get length(): number`}),` — Độ dài chuỗi/mảng/tập hợp qua `,c.jsx(n.code,{children:`getLength(item.value)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get number(): number`}),` — Giá trị chuyển đổi sang số, hoặc `,c.jsx(n.code,{children:`0`}),` khi rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get string(): string`}),` — Biểu diễn chuỗi qua `,c.jsx(n.code,{children:`anyToString(item.value)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`trạng-thái--truy-xuất`,children:`Trạng thái & Truy xuất`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`hasEdit`}),`, `,c.jsx(n.code,{children:`boolean`}),` hoặc `,c.jsx(n.code,{children:`props.placeholder`}),` có hiệu lực.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`hasEdit`}),` hoặc `,c.jsx(n.code,{children:`boolean`}),` có hiệu lực.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Value | undefined`}),` — Trả về `,c.jsx(n.code,{children:`item.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToArray(): Value[]`}),` — Trả về `,c.jsx(n.code,{children:`item.value`}),` dưới dạng mảng qua `,c.jsx(n.code,{children:`toArray()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`thay-đổi-giá-trị--hành-động`,children:`Thay đổi giá trị & Hành động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value: unknown): this`}),` — Cập nhật `,c.jsx(n.code,{children:`item.value`}),` qua `,c.jsx(n.code,{children:`setValues()`}),` (tuân thủ `,c.jsx(n.code,{children:`multiple`}),` và `,c.jsx(n.code,{children:`maxlength`}),`) và chuyển tiếp `,c.jsx(n.code,{children:`setValue()`}),` cho thành phần bọc ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByChecked(event: Event): this`}),` — Gán `,c.jsx(n.code,{children:`input.checked`}),` từ `,c.jsx(n.code,{children:`event.target`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByEvent(eventValue: unknown): this`}),` — Áp dụng giá trị, `,c.jsx(n.code,{children:`hasEdit`}),` và `,c.jsx(n.code,{children:`isFull`}),` từ đối tượng sự kiện, payload dữ liệu hoặc giá trị nguyên thủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByRadio(event: Event): this`}),` — Gán `,c.jsx(n.code,{children:`input.value`}),` khi được chọn hoặc `,c.jsx(n.code,{children:`''`}),` khi bỏ chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this`}),` — Gán `,c.jsx(n.code,{children:`target.checked`}),` cho checkbox hoặc `,c.jsx(n.code,{children:`target.value`}),` cho các phần tử input, textarea và select khác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setFull(isFull: boolean): void`}),` — Cập nhật `,c.jsx(n.code,{children:`isFull.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHasEdit(hasEdit: boolean): void`}),` — Cập nhật `,c.jsx(n.code,{children:`hasEdit.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToOriginal(): this`}),` — Khôi phục `,c.jsx(n.code,{children:`item.value`}),` về `,c.jsx(n.code,{children:`getOriginal()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValueByRadio(value: unknown): this`}),` — Gán giá trị boolean `,c.jsx(n.code,{children:`value === props.valueVariant`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Đặt lại `,c.jsx(n.code,{children:`item.value`}),` về `,c.jsx(n.code,{children:`unref(original)`}),`, gọi `,c.jsx(n.code,{children:`element?.()?.clear()`}),`, đặt `,c.jsx(n.code,{children:`hasEdit = false`}),` và `,c.jsx(n.code,{children:`isFull = true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expose(): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'>`}),` — Trả về giao diện expose giá trị tiêu chuẩn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hook-vòng-đời`,children:`Hook vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onMounted(): void`}),` — Chống trùng lặp và bắt đầu theo dõi `,c.jsx(n.code,{children:`props.value`}),` cùng `,c.jsx(n.code,{children:`props.modelValue`}),` qua `,c.jsx(n.code,{children:`registerWatch()`}),` để đồng bộ cập nhật từ bên ngoài.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWatch(): this`}),` — Kế thừa từ `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`; dừng và giải phóng watcher props đang hoạt động (tự động được gọi bởi `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` khi hủy gắn kết).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldvalueprops`,children:`FieldValueProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Value`}),` — Giá trị được kiểm soát không dùng `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelValue?: Value`}),` — Giá trị liên kết `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`placeholder?: string`}),` — Văn bản gợi ý ảnh hưởng đến `,c.jsx(n.code,{children:`is()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: boolean`}),` — Bật chế độ chọn nhiều phần tử mảng khi `,c.jsx(n.code,{children:`isMultiple`}),` được kích hoạt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxlength?: NumberOrString`}),` — Số lượng phần tử tối đa trong chế độ `,c.jsx(n.code,{children:`multiple`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldValueInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` trên tất cả thành phần trường (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` qua `,c.jsx(n.code,{children:`InputPhoneValue`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` và `,c.jsx(n.code,{children:`SliderField`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, type NumberOrString } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};