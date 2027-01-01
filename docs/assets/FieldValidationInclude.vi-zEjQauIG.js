import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldValidationInclude - Trình điều phối xác thực trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldvalidationinclude`,children:`Lớp FieldValidationInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldValidationInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` điều phối trạng thái xác thực phản ứng cho các thành phần trường nhập liệu. Lớp kết hợp ghi đè `,c.jsx(n.code,{children:`props.validationMessage`}),`, cập nhật thủ công/gốc qua `,c.jsx(n.code,{children:`set()`}),` (như kiểm tra `,c.jsx(n.code,{children:`minlength`}),` trực tiếp), HTML5 Constraint Validation cho giá trị đơn hoặc nhiều giá trị qua `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),`, so khớp giữa các trường qua `,c.jsx(n.code,{children:`FieldMatchInclude`}),` và thông báo bản địa hóa qua `,c.jsx(n.code,{children:`FieldCodeInclude`}),`, đồng thời trì hoãn kiểm tra DOM đến khi gắn kết trên client để đảm bảo SSR không sai lệch hydration.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Chuỗi ưu tiên xác thực (`,c.jsx(n.code,{children:`item`}),`)`]}),` — đánh giá `,c.jsx(n.code,{children:`props.validationMessage`}),` / lỗi lưu đệm từ `,c.jsx(n.code,{children:`set()`}),` trước, tiếp theo là kiểm tra gốc từng phần tử (`,c.jsx(n.code,{children:`checkItem()`}),`, bao gồm kiểm tra mảng rỗng `,c.jsx(n.code,{children:`[]`}),` cho trường `,c.jsx(n.code,{children:`multiple`}),` bắt buộc), sau đó là `,c.jsx(n.code,{children:`match?.()?.check()`}),`, cuối cùng trả về trạng thái hợp lệ mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ẩn lỗi khi chưa chỉnh sửa (`,c.jsx(n.code,{children:`message`}),`)`]}),` — ẩn thông báo lỗi cho đến khi `,c.jsx(n.code,{children:`change?.()?.is()`}),` là `,c.jsx(n.code,{children:`true`}),` (trừ khi truyền trực tiếp `,c.jsx(n.code,{children:`props.validationMessage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Kiểm tra `,c.jsx(n.code,{children:`minLength`}),` không che khuất (`,c.jsx(n.code,{children:`set()`}),`)`]}),` — chỉ lưu đệm kết quả `,c.jsx(n.code,{children:`minlength`}),` thất bại để độ dài hợp lệ không chặn `,c.jsx(n.code,{children:`FieldMatchInclude`}),` hay các cập nhật phản ứng tiếp theo.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`An toàn hydration SSR (`,c.jsx(n.code,{children:`isMounted`}),`)`]}),` — trì hoãn tạo `,c.jsx(n.code,{children:`<input>`}),` ẩn và kiểm tra so khớp DOM cho đến khi `,c.jsx(n.code,{children:`isMounted.value === true`}),` (hoặc `,c.jsx(n.code,{children:`isDomRuntime()`}),` khi không truyền).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiến trúc dễ mở rộng`}),` — cung cấp các phương thức `,c.jsx(n.code,{children:`protected`}),` (`,c.jsx(n.code,{children:`isClient`}),`, `,c.jsx(n.code,{children:`getValidationItemNone`}),`, `,c.jsx(n.code,{children:`checkByInput`}),`, `,c.jsx(n.code,{children:`checkGlobal`}),`, `,c.jsx(n.code,{children:`checkItem`}),`) cho các lớp con như `,c.jsx(n.code,{children:`InputPhoneValidation`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trình điều phối xác thực với thuộc tính chỉ đọc của trường và các getter phụ thuộc lười.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (đọc `,c.jsx(n.code,{children:`validationMessage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attributes: () => FieldAttributesInclude`}),` — Getter lười cung cấp thuộc tính xác thực `,c.jsx(n.code,{children:`listForCheck`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Getter lười cung cấp giá trị hiện tại và `,c.jsx(n.code,{children:`getToArray()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`change?: () => FieldChangeInclude | undefined`}),` — Getter lười tùy chọn theo dõi trạng thái đã thay đổi của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Getter lười tùy chọn phân giải thông báo lỗi tùy chỉnh từ `,c.jsx(n.code,{children:`ValidityState`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`match?: () => FieldMatchInclude | undefined`}),` — Getter lười tùy chọn cho kiểm tra khớp giá trị giữa các trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMounted?: Ref<boolean>`}),` — Cờ gắn kết phản ứng tùy chọn giúp tránh sai lệch hydration SSR.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldValidationInclude`}),` — Thể hiện trình điều phối xác thực trường đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.h3,{id:`trạng-thái-phản-ứng--getter`,children:`Trạng thái phản ứng & Getter`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: ComputedRef<FieldValidationItem>`}),` — Kết quả xác thực tính toán kết hợp kiểm tra toàn cục, gốc và so khớp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get message(): string`}),` — Trả về `,c.jsx(n.code,{children:`props.validationMessage`}),`, hoặc `,c.jsx(n.code,{children:`validityMessage`}),` / `,c.jsx(n.code,{children:`validationMessage`}),` hiện tại khi `,c.jsx(n.code,{children:`change?.()?.is()`}),` là `,c.jsx(n.code,{children:`true`}),`, ngược lại là `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hành-động-xác-thực--expose`,children:`Hành động xác thực & Expose`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`!item.value.status`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(validation: Event | Record<string, unknown> | FieldValidationItem): this`}),` — Áp dụng `,c.jsx(n.code,{children:`FieldValidationItem`}),` thủ công, đánh giá `,c.jsx(n.code,{children:`HTMLInputElement`}),`/`,c.jsx(n.code,{children:`HTMLTextAreaElement`}),` có `,c.jsx(n.code,{children:`minLength`}),` (chỉ lưu đệm khi lỗi), hoặc xóa trạng thái lưu đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checkValidity(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`!isError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expose(): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'>`}),` — Trả về các phương thức xác thực tiêu chuẩn cho `,c.jsx(n.code,{children:`defineExpose`}),` và `,c.jsx(n.code,{children:`FieldFormInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mục-constructoritems`,children:`Mục constructorItems`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Trả về mục `,c.jsx(n.code,{children:`constructorItems`}),` tạo `,c.jsx(n.code,{children:`FieldValidationInclude`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldvalidationitem`,children:`FieldValidationItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string`}),` — Khóa nhóm xác thực (mặc định `,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: boolean`}),` — `,c.jsx(n.code,{children:`true`}),` khi hợp lệ, `,c.jsx(n.code,{children:`false`}),` khi không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Thông báo lỗi gốc hoặc tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validityMessage?: string`}),` — Thông báo lỗi bản địa hóa từ `,c.jsx(n.code,{children:`FieldCodeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validity?: ValidityState`}),` — Ảnh chụp `,c.jsx(n.code,{children:`ValidityState`}),` gốc của DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Giá trị được kiểm tra.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldValidationInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` trên `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectAbstract`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (qua `,c.jsx(n.code,{children:`InputPhoneValidation`}),`), `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),` và `,c.jsx(n.code,{children:`SliderField`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};