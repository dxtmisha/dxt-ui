import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldAttributesInclude - Trình tổng hợp thuộc tính HTML của trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldattributesinclude`,children:`Lớp FieldAttributesInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` tổng hợp các bản đồ thuộc tính HTML chuẩn hóa cho `,c.jsx(t.code,{children:`<input>`}),`, `,c.jsx(t.code,{children:`<textarea>`}),`, điều khiển checkbox/radio và phần tử kiểm tra hợp lệ HTML5 gốc. Lớp này phối hợp thuộc tính trường với các lớp trợ giúp tùy chọn `,c.jsx(t.code,{children:`FieldTypeInclude`}),`, `,c.jsx(t.code,{children:`FieldPatternInclude`}),`, `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` và gộp `,c.jsx(t.code,{children:`inputAttrs`}),` tùy chỉnh một cách an toàn.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ thuộc tính chuyên biệt`}),` — cung cấp các getter riêng (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`listForCheck`}),`, `,c.jsx(t.code,{children:`listForCheckbox`}),`, `,c.jsx(t.code,{children:`listForInput`}),`, `,c.jsx(t.code,{children:`listForTextarea`}),`) phù hợp cho xác thực, checkbox/switch, ô nhập liệu và textarea (loại bỏ `,c.jsx(t.code,{children:`type`}),` trên `,c.jsx(t.code,{children:`<textarea>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chuẩn hóa kiểm tra ràng buộc an toàn (`,c.jsx(t.code,{children:`listForCheck`}),`)`]}),` — chuyển đổi `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'number-format'`}),` và `,c.jsx(t.code,{children:`'currency'`}),` sang `,c.jsx(t.code,{children:`type: 'number'`}),` (đồng thời giữ nguyên `,c.jsx(t.code,{children:`'number'`}),` không sao chép thừa) khi `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),` hoặc `,c.jsx(t.code,{children:`step`}),` sau phân giải (từ `,c.jsx(t.code,{children:`props`}),` hoặc `,c.jsx(t.code,{children:`inputAttrs`}),`) có giá trị (bao gồm `,c.jsx(t.code,{children:`0`}),`), giữ nguyên kiểu ngày/giờ (`,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'year-month'`}),`, `,c.jsx(t.code,{children:`'hour-minute'`}),`), `,c.jsx(t.code,{children:`'email'`}),`, `,c.jsx(t.code,{children:`'file'`}),`, `,c.jsx(t.code,{children:`'checkbox'`}),` và bỏ qua biên rỗng hoặc `,c.jsx(t.code,{children:`NaN`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Gộp `,c.jsx(t.code,{children:`inputAttrs`}),` không ghi đè phá hủy`]}),` — loại bỏ khóa `,c.jsx(t.code,{children:`undefined`}),` và khóa prototype pollution bằng `,c.jsx(t.code,{children:`getObjectNoUndefined`}),` trước khi gọi `,c.jsx(t.code,{children:`mergeProps`}),`, tránh ghi đè ngoài ý muốn lên các thuộc tính đã tính toán.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` và trợ giúp tùy chọn`]}),` — chấp nhận đối tượng thường/phản hồi, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter cho `,c.jsx(t.code,{children:`props`}),`, đồng thời xử lý an toàn khi callback (`,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`pattern`}),`, `,c.jsx(t.code,{children:`inputMode`}),`) bị bỏ qua hoặc trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR và dễ mở rộng`}),` — không phụ thuộc DOM trình duyệt và cung cấp các phương thức `,c.jsx(t.code,{children:`protected`}),` (`,c.jsx(t.code,{children:`getAttributes`}),`, `,c.jsx(t.code,{children:`getInputAttributes`}),`, `,c.jsx(t.code,{children:`getTextareaAttributes`}),`, `,c.jsx(t.code,{children:`getData`}),`) để lớp con ghi đè.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình tổng hợp thuộc tính với thuộc tính trường, các hàm getter lười tùy chọn và kiểu `,c.jsx(t.code,{children:`type`}),` mặc định.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<FieldAllProps>>`}),` — Thuộc tính trường (đối tượng thường/phản hồi, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Callback getter tùy chọn trả về trợ giúp `,c.jsx(t.code,{children:`FieldTypeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: () => FieldPatternInclude | undefined`}),` — Callback getter tùy chọn trả về trợ giúp `,c.jsx(t.code,{children:`FieldPatternInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputMode?: () => FieldInputModeInclude | undefined`}),` — Callback getter tùy chọn trả về trợ giúp `,c.jsx(t.code,{children:`FieldInputModeInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`typeDefault: string = 'text'`}),` — Giá trị `,c.jsx(t.code,{children:`type`}),` dự phòng khi không có trợ giúp `,c.jsx(t.code,{children:`type`}),` và không có `,c.jsx(t.code,{children:`props.type`}),` hợp lệ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` — Thực thể trình tổng hợp thuộc tính đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(t.h3,{id:`getter-bộ-thuộc-tính`,children:`Getter bộ thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): Record<string, any>`}),` — Trả về bộ thuộc tính xác thực cốt lõi (`,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`multiple`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, `,c.jsx(t.code,{children:`accept`}),`, `,c.jsx(t.code,{children:`pattern`}),`) đã gộp với `,c.jsx(t.code,{children:`inputAttrs`}),` đã lọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForCheck(): Record<string, any>`}),` — Trả về `,c.jsx(t.code,{children:`list`}),` cho kiểm tra ràng buộc HTML5 gốc, chuyển `,c.jsx(t.code,{children:`type`}),` sang `,c.jsx(t.code,{children:`'number'`}),` với `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'number-format'`}),` và `,c.jsx(t.code,{children:`'currency'`}),` khi `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),` hoặc `,c.jsx(t.code,{children:`step`}),` sau phân giải được điền (`,c.jsx(t.code,{children:`isFilledOrNumber`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForCheckbox(): Record<string, any>`}),` — Trả về `,c.jsx(t.code,{children:`listForInput`}),` có bổ sung `,c.jsx(t.code,{children:`value: props.valueVariant`}),` khi `,c.jsx(t.code,{children:`valueVariant`}),` được định nghĩa (giữ nguyên `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),` và `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForInput(): Record<string, any>`}),` — Trả về bộ thuộc tính `,c.jsx(t.code,{children:`<input>`}),` đầy đủ (cốt lõi cộng thêm `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`capture`}),`, `,c.jsx(t.code,{children:`placeholder`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`autofocus`}),`, `,c.jsx(t.code,{children:`tabindex`}),`, `,c.jsx(t.code,{children:`form`}),`, `,c.jsx(t.code,{children:`autocomplete`}),`, `,c.jsx(t.code,{children:`autocapitalize`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, `,c.jsx(t.code,{children:`enterKeyHint`}),`, `,c.jsx(t.code,{children:`spellcheck`}),`, `,c.jsx(t.code,{children:`autocorrect`}),`) đã gộp với `,c.jsx(t.code,{children:`inputAttrs`}),` đã lọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get listForTextarea(): Record<string, any>`}),` — Trả về `,c.jsx(t.code,{children:`listForInput`}),` không có thuộc tính `,c.jsx(t.code,{children:`type`}),`, dành cho phần tử `,c.jsx(t.code,{children:`<textarea>`}),` gốc.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldallprops-các-nhóm-thuộc-tính-liên-quan`,children:`FieldAllProps (Các nhóm thuộc tính liên quan)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cốt lõi và xác thực`}),` — `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`multiple`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),`, `,c.jsx(t.code,{children:`accept`}),`, `,c.jsx(t.code,{children:`pattern`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhập liệu và UX`}),` — `,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`capture`}),`, `,c.jsx(t.code,{children:`placeholder`}),`, `,c.jsx(t.code,{children:`readonly`}),`, `,c.jsx(t.code,{children:`disabled`}),`, `,c.jsx(t.code,{children:`autofocus`}),`, `,c.jsx(t.code,{children:`tabindex`}),`, `,c.jsx(t.code,{children:`form`}),`, `,c.jsx(t.code,{children:`autocomplete`}),`, `,c.jsx(t.code,{children:`autocapitalize`}),`, `,c.jsx(t.code,{children:`inputMode`}),`, `,c.jsx(t.code,{children:`enterKeyHint`}),`, `,c.jsx(t.code,{children:`spellcheck`}),`, `,c.jsx(t.code,{children:`autocorrect`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Checkbox và ghi đè`}),` — `,c.jsx(t.code,{children:`valueVariant`}),`, `,c.jsx(t.code,{children:`inputAttrs`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldAttributesInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SliderField`}),` và `,c.jsx(t.code,{children:`InputImage`}),` qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và chia sẻ cho `,c.jsx(t.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};