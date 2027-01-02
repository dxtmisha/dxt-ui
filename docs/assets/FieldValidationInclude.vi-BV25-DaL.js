import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldValidationInclude - Trình điều phối xác thực trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldvalidationinclude`,children:`Lớp FieldValidationInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldValidationInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` điều phối trạng thái xác thực phản ứng cho các thành phần trường nhập liệu. Lớp kết hợp ghi đè `,c.jsx(t.code,{children:`props.validationMessage`}),`, cập nhật thủ công/gốc qua `,c.jsx(t.code,{children:`set()`}),` (như kiểm tra `,c.jsx(t.code,{children:`minlength`}),` trực tiếp), HTML5 Constraint Validation cho giá trị đơn hoặc nhiều giá trị qua `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),`, so khớp giữa các trường qua `,c.jsx(t.code,{children:`FieldMatchInclude`}),` và thông báo bản địa hóa qua `,c.jsx(t.code,{children:`FieldCodeInclude`}),`, đồng thời trì hoãn kiểm tra DOM đến khi gắn kết trên client để đảm bảo SSR không sai lệch hydration.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chuỗi ưu tiên xác thực (`,c.jsx(t.code,{children:`item`}),`)`]}),` — đánh giá `,c.jsx(t.code,{children:`props.validationMessage`}),` / lỗi lưu đệm từ `,c.jsx(t.code,{children:`set()`}),` trước, tiếp theo là kiểm tra gốc từng phần tử (`,c.jsx(t.code,{children:`checkItem()`}),`, bao gồm kiểm tra mảng rỗng `,c.jsx(t.code,{children:`[]`}),` cho trường `,c.jsx(t.code,{children:`multiple`}),` bắt buộc), sau đó là `,c.jsx(t.code,{children:`match?.()?.check()`}),`, cuối cùng trả về trạng thái hợp lệ mặc định.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ẩn lỗi khi chưa chỉnh sửa (`,c.jsx(t.code,{children:`message`}),`)`]}),` — ẩn thông báo lỗi cho đến khi `,c.jsx(t.code,{children:`change?.()?.is()`}),` là `,c.jsx(t.code,{children:`true`}),` (trừ khi truyền trực tiếp `,c.jsx(t.code,{children:`props.validationMessage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Kiểm tra `,c.jsx(t.code,{children:`minLength`}),` không che khuất (`,c.jsx(t.code,{children:`set()`}),`)`]}),` — chỉ lưu đệm kết quả `,c.jsx(t.code,{children:`minlength`}),` thất bại để độ dài hợp lệ không chặn `,c.jsx(t.code,{children:`FieldMatchInclude`}),` hay các cập nhật phản ứng tiếp theo.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`An toàn hydration SSR (`,c.jsx(t.code,{children:`isMounted`}),`)`]}),` — trì hoãn tạo `,c.jsx(t.code,{children:`<input>`}),` ẩn và kiểm tra so khớp DOM cho đến khi `,c.jsx(t.code,{children:`isMounted.value === true`}),` (hoặc `,c.jsx(t.code,{children:`isDomRuntime()`}),` khi không truyền).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiến trúc dễ mở rộng`}),` — cung cấp các phương thức `,c.jsx(t.code,{children:`protected`}),` (`,c.jsx(t.code,{children:`isClient`}),`, `,c.jsx(t.code,{children:`getValidationItemNone`}),`, `,c.jsx(t.code,{children:`checkByInput`}),`, `,c.jsx(t.code,{children:`checkGlobal`}),`, `,c.jsx(t.code,{children:`checkItem`}),`) cho các lớp con như `,c.jsx(t.code,{children:`InputPhoneValidation`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình điều phối xác thực với thuộc tính chỉ đọc của trường và các getter phụ thuộc lười.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (đọc `,c.jsx(t.code,{children:`validationMessage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attributes: () => FieldAttributesInclude`}),` — Getter lười cung cấp thuộc tính xác thực `,c.jsx(t.code,{children:`listForCheck`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Getter lười cung cấp giá trị hiện tại và `,c.jsx(t.code,{children:`getToArray()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`change?: () => FieldChangeInclude | undefined`}),` — Getter lười tùy chọn theo dõi trạng thái đã thay đổi của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Getter lười tùy chọn phân giải thông báo lỗi tùy chỉnh từ `,c.jsx(t.code,{children:`ValidityState`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`match?: () => FieldMatchInclude | undefined`}),` — Getter lười tùy chọn cho kiểm tra khớp giá trị giữa các trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMounted?: Ref<boolean>`}),` — Cờ gắn kết phản ứng tùy chọn giúp tránh sai lệch hydration SSR.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldValidationInclude`}),` — Thể hiện trình điều phối xác thực trường đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldValidationInclude } from '@dxtmisha/constructor'

const validation = new FieldValidationInclude(
  props,
  () => attributesItem,
  () => valueItem,
  () => changeItem,
  () => codeItem,
  () => matchItem,
  ref(true)
)
`})}),`
`,c.jsx(t.h3,{id:`trạng-thái-phản-ứng--getter`,children:`Trạng thái phản ứng & Getter`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: ComputedRef<FieldValidationItem>`}),` — Kết quả xác thực tính toán kết hợp kiểm tra toàn cục, gốc và so khớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get message(): string`}),` — Trả về `,c.jsx(t.code,{children:`props.validationMessage`}),`, hoặc `,c.jsx(t.code,{children:`validityMessage`}),` / `,c.jsx(t.code,{children:`validationMessage`}),` hiện tại khi `,c.jsx(t.code,{children:`change?.()?.is()`}),` là `,c.jsx(t.code,{children:`true`}),`, ngược lại là `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hành-động-xác-thực--expose`,children:`Hành động xác thực & Expose`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`!item.value.status`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(validation: Event | Record<string, unknown> | FieldValidationItem): this`}),` — Áp dụng `,c.jsx(t.code,{children:`FieldValidationItem`}),` thủ công, đánh giá `,c.jsx(t.code,{children:`HTMLInputElement`}),`/`,c.jsx(t.code,{children:`HTMLTextAreaElement`}),` có `,c.jsx(t.code,{children:`minLength`}),` (chỉ lưu đệm khi lỗi), hoặc xóa trạng thái lưu đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checkValidity(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`!isError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expose(): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>`}),` — Trả về các phương thức xác thực tiêu chuẩn cho `,c.jsx(t.code,{children:`defineExpose`}),` và `,c.jsx(t.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(t.code,{children:`constructorItems`}),` tạo `,c.jsx(t.code,{children:`FieldValidationInclude`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string`}),` — Khóa nhóm xác thực (mặc định `,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: boolean`}),` — `,c.jsx(t.code,{children:`true`}),` khi hợp lệ, `,c.jsx(t.code,{children:`false`}),` khi không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Thông báo lỗi gốc hoặc tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validityMessage?: string`}),` — Thông báo lỗi bản địa hóa từ `,c.jsx(t.code,{children:`FieldCodeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validity?: ValidityState`}),` — Ảnh chụp `,c.jsx(t.code,{children:`ValidityState`}),` gốc của DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Giá trị được kiểm tra.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldValidationInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` trên `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectAbstract`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (qua `,c.jsx(t.code,{children:`InputPhoneValidation`}),`), `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),` và `,c.jsx(t.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldChangeInclude,
  FieldCodeInclude,
  FieldMatchInclude,
  FieldValidationInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code'),
        () => this.i('match'),
        this.isMounted
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};