import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldAttributesInclude - Trình tổng hợp thuộc tính HTML của trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldattributesinclude`,children:`Lớp FieldAttributesInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` tổng hợp các bản đồ thuộc tính HTML chuẩn hóa cho `,c.jsx(n.code,{children:`<input>`}),`, `,c.jsx(n.code,{children:`<textarea>`}),`, điều khiển checkbox/radio và phần tử kiểm tra hợp lệ HTML5 gốc. Lớp này phối hợp thuộc tính trường với các lớp trợ giúp tùy chọn `,c.jsx(n.code,{children:`FieldTypeInclude`}),`, `,c.jsx(n.code,{children:`FieldPatternInclude`}),`, `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` và gộp `,c.jsx(n.code,{children:`inputAttrs`}),` tùy chỉnh một cách an toàn.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ thuộc tính chuyên biệt`}),` — cung cấp các getter riêng (`,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`listForCheck`}),`, `,c.jsx(n.code,{children:`listForCheckbox`}),`, `,c.jsx(n.code,{children:`listForInput`}),`, `,c.jsx(n.code,{children:`listForTextarea`}),`) phù hợp cho xác thực, checkbox/switch, ô nhập liệu và textarea (loại bỏ `,c.jsx(n.code,{children:`type`}),` trên `,c.jsx(n.code,{children:`<textarea>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Chuẩn hóa kiểm tra ràng buộc an toàn (`,c.jsx(n.code,{children:`listForCheck`}),`)`]}),` — chuyển đổi `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'number-format'`}),` và `,c.jsx(n.code,{children:`'currency'`}),` sang `,c.jsx(n.code,{children:`type: 'number'`}),` (đồng thời giữ nguyên `,c.jsx(n.code,{children:`'number'`}),` không sao chép thừa) khi `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),` hoặc `,c.jsx(n.code,{children:`step`}),` sau phân giải (từ `,c.jsx(n.code,{children:`props`}),` hoặc `,c.jsx(n.code,{children:`inputAttrs`}),`) có giá trị (bao gồm `,c.jsx(n.code,{children:`0`}),`), giữ nguyên kiểu ngày/giờ (`,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'year-month'`}),`, `,c.jsx(n.code,{children:`'hour-minute'`}),`), `,c.jsx(n.code,{children:`'email'`}),`, `,c.jsx(n.code,{children:`'file'`}),`, `,c.jsx(n.code,{children:`'checkbox'`}),` và bỏ qua biên rỗng hoặc `,c.jsx(n.code,{children:`NaN`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Gộp `,c.jsx(n.code,{children:`inputAttrs`}),` không ghi đè phá hủy`]}),` — loại bỏ khóa `,c.jsx(n.code,{children:`undefined`}),` và khóa prototype pollution bằng `,c.jsx(n.code,{children:`getObjectNoUndefined`}),` trước khi gọi `,c.jsx(n.code,{children:`mergeProps`}),`, tránh ghi đè ngoài ý muốn lên các thuộc tính đã tính toán.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` và trợ giúp tùy chọn`]}),` — chấp nhận đối tượng thường/phản hồi, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter cho `,c.jsx(n.code,{children:`props`}),`, đồng thời xử lý an toàn khi callback (`,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`pattern`}),`, `,c.jsx(n.code,{children:`inputMode`}),`) bị bỏ qua hoặc trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR và dễ mở rộng`}),` — không phụ thuộc DOM trình duyệt và cung cấp các phương thức `,c.jsx(n.code,{children:`protected`}),` (`,c.jsx(n.code,{children:`getAttributes`}),`, `,c.jsx(n.code,{children:`getInputAttributes`}),`, `,c.jsx(n.code,{children:`getTextareaAttributes`}),`, `,c.jsx(n.code,{children:`getData`}),`) để lớp con ghi đè.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình tổng hợp thuộc tính với thuộc tính trường, các hàm getter lười tùy chọn và kiểu `,c.jsx(n.code,{children:`type`}),` mặc định.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<FieldAllProps>>`}),` — Thuộc tính trường (đối tượng thường/phản hồi, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Callback getter tùy chọn trả về trợ giúp `,c.jsx(n.code,{children:`FieldTypeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: () => FieldPatternInclude | undefined`}),` — Callback getter tùy chọn trả về trợ giúp `,c.jsx(n.code,{children:`FieldPatternInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputMode?: () => FieldInputModeInclude | undefined`}),` — Callback getter tùy chọn trả về trợ giúp `,c.jsx(n.code,{children:`FieldInputModeInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`typeDefault: string = 'text'`}),` — Giá trị `,c.jsx(n.code,{children:`type`}),` dự phòng khi không có trợ giúp `,c.jsx(n.code,{children:`type`}),` và không có `,c.jsx(n.code,{children:`props.type`}),` hợp lệ.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` — Thực thể trình tổng hợp thuộc tính đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

const props = { type: 'email', name: 'contact', required: true } as const
const type = new FieldTypeInclude(props)
const pattern = new FieldPatternInclude(props)
const inputMode = new FieldInputModeInclude(props)

const attributes = new FieldAttributesInclude(
  props,
  () => type,
  () => pattern,
  () => inputMode
)
`})}),`
`,c.jsx(n.h3,{id:`getter-bộ-thuộc-tính`,children:`Getter bộ thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get list(): Record<string, any>`}),` — Trả về bộ thuộc tính xác thực cốt lõi (`,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`multiple`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, `,c.jsx(n.code,{children:`accept`}),`, `,c.jsx(n.code,{children:`pattern`}),`) đã gộp với `,c.jsx(n.code,{children:`inputAttrs`}),` đã lọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForCheck(): Record<string, any>`}),` — Trả về `,c.jsx(n.code,{children:`list`}),` cho kiểm tra ràng buộc HTML5 gốc, chuyển `,c.jsx(n.code,{children:`type`}),` sang `,c.jsx(n.code,{children:`'number'`}),` với `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'number-format'`}),` và `,c.jsx(n.code,{children:`'currency'`}),` khi `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),` hoặc `,c.jsx(n.code,{children:`step`}),` sau phân giải được điền (`,c.jsx(n.code,{children:`isFilledOrNumber`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForCheckbox(): Record<string, any>`}),` — Trả về `,c.jsx(n.code,{children:`listForInput`}),` có bổ sung `,c.jsx(n.code,{children:`value: props.valueVariant`}),` khi `,c.jsx(n.code,{children:`valueVariant`}),` được định nghĩa (giữ nguyên `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),` và `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForInput(): Record<string, any>`}),` — Trả về bộ thuộc tính `,c.jsx(n.code,{children:`<input>`}),` đầy đủ (cốt lõi cộng thêm `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`capture`}),`, `,c.jsx(n.code,{children:`placeholder`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`autofocus`}),`, `,c.jsx(n.code,{children:`tabindex`}),`, `,c.jsx(n.code,{children:`form`}),`, `,c.jsx(n.code,{children:`autocomplete`}),`, `,c.jsx(n.code,{children:`autocapitalize`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, `,c.jsx(n.code,{children:`enterKeyHint`}),`, `,c.jsx(n.code,{children:`spellcheck`}),`, `,c.jsx(n.code,{children:`autocorrect`}),`) đã gộp với `,c.jsx(n.code,{children:`inputAttrs`}),` đã lọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get listForTextarea(): Record<string, any>`}),` — Trả về `,c.jsx(n.code,{children:`listForInput`}),` không có thuộc tính `,c.jsx(n.code,{children:`type`}),`, dành cho phần tử `,c.jsx(n.code,{children:`<textarea>`}),` gốc.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldallprops-các-nhóm-thuộc-tính-liên-quan`,children:`FieldAllProps (Các nhóm thuộc tính liên quan)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cốt lõi và xác thực`}),` — `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`multiple`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),`, `,c.jsx(n.code,{children:`accept`}),`, `,c.jsx(n.code,{children:`pattern`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhập liệu và UX`}),` — `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`capture`}),`, `,c.jsx(n.code,{children:`placeholder`}),`, `,c.jsx(n.code,{children:`readonly`}),`, `,c.jsx(n.code,{children:`disabled`}),`, `,c.jsx(n.code,{children:`autofocus`}),`, `,c.jsx(n.code,{children:`tabindex`}),`, `,c.jsx(n.code,{children:`form`}),`, `,c.jsx(n.code,{children:`autocomplete`}),`, `,c.jsx(n.code,{children:`autocapitalize`}),`, `,c.jsx(n.code,{children:`inputMode`}),`, `,c.jsx(n.code,{children:`enterKeyHint`}),`, `,c.jsx(n.code,{children:`spellcheck`}),`, `,c.jsx(n.code,{children:`autocorrect`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Checkbox và ghi đè`}),` — `,c.jsx(n.code,{children:`valueVariant`}),`, `,c.jsx(n.code,{children:`inputAttrs`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldAttributesInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SliderField`}),` và `,c.jsx(n.code,{children:`InputImage`}),` qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và chia sẻ cho `,c.jsx(n.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};