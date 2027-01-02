import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldInputModeInclude - Bộ phân giải inputmode & autocomplete`}),`
`,c.jsx(t.h1,{id:`lớp-fieldinputmodeinclude`,children:`Lớp FieldInputModeInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` xác định các thuộc tính HTML `,c.jsx(t.code,{children:`inputmode`}),` (gợi ý bàn phím ảo) và `,c.jsx(t.code,{children:`autocomplete`}),` phù hợp dựa trên thuộc tính trường và `,c.jsx(t.code,{children:`FieldType`}),`. Các props truyền tường minh (`,c.jsx(t.code,{children:`props.inputMode`}),` và `,c.jsx(t.code,{children:`props.autocomplete`}),`) luôn được ưu tiên hơn giá trị mặc định theo kiểu trường.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ánh xạ bàn phím ảo (`,c.jsx(t.code,{children:`item`}),`)`]}),` — tự động ánh xạ `,c.jsx(t.code,{children:`search`}),`, kiểu số và ngày/giờ (`,c.jsx(t.code,{children:`numeric`}),`), số định dạng và tiền tệ (`,c.jsx(t.code,{children:`decimal`}),`), `,c.jsx(t.code,{children:`tel`}),`, `,c.jsx(t.code,{children:`url`}),` và `,c.jsx(t.code,{children:`email`}),` sang gợi ý `,c.jsx(t.code,{children:`inputmode`}),` chuẩn HTML.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Mặc định `,c.jsx(t.code,{children:`autocomplete`}),` hợp lý`]}),` — bật gợi ý tự động điền cho `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`tel`}),`, `,c.jsx(t.code,{children:`url`}),`, `,c.jsx(t.code,{children:`password`}),` (`,c.jsx(t.code,{children:`'new-password'`}),`) và tắt gợi ý gây nhiễu (`,c.jsx(t.code,{children:`'off'`}),`) cho tìm kiếm, số định dạng, tiền tệ và ngày/giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên ghi đè qua Props`}),` — giữ nguyên mọi giá trị `,c.jsx(t.code,{children:`props.inputMode`}),` hoặc `,c.jsx(t.code,{children:`props.autocomplete`}),` không rỗng do người dùng truyền vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không trạng thái & Tương thích SSR`}),` — đọc trực tiếp từ `,c.jsx(t.code,{children:`Readonly<FieldAllProps>`}),` phản ứng, không truy cập DOM và không có tác dụng phụ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo bộ phân giải với thuộc tính đầu vào chỉ đọc của trường.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường chứa `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`inputMode`}),` và `,c.jsx(t.code,{children:`autocomplete`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldInputModeInclude`}),` — Thể hiện bộ phân giải chế độ nhập đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldInputModeInclude } from '@dxtmisha/constructor'

const inputMode = new FieldInputModeInclude({ type: 'currency' })
// inputMode.item === 'decimal'
// inputMode.autocomplete === 'off'
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-được-phân-giải`,children:`Thuộc tính được phân giải`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): string | undefined`}),` — Trả về `,c.jsx(t.code,{children:`props.inputMode`}),` nếu không rỗng; nếu không ánh xạ `,c.jsx(t.code,{children:`props.type`}),` sang `,c.jsx(t.code,{children:`'search'`}),`, `,c.jsx(t.code,{children:`'numeric'`}),`, `,c.jsx(t.code,{children:`'decimal'`}),`, `,c.jsx(t.code,{children:`'tel'`}),`, `,c.jsx(t.code,{children:`'url'`}),`, `,c.jsx(t.code,{children:`'email'`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get autocomplete(): string | undefined`}),` — Trả về `,c.jsx(t.code,{children:`props.autocomplete`}),` nếu không rỗng; nếu không ánh xạ `,c.jsx(t.code,{children:`props.type`}),` sang `,c.jsx(t.code,{children:`'off'`}),`, `,c.jsx(t.code,{children:`'email'`}),`, `,c.jsx(t.code,{children:`'new-password'`}),`, `,c.jsx(t.code,{children:`'tel'`}),`, `,c.jsx(t.code,{children:`'url'`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fielduxprops`,children:`FieldUxProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string`}),` — Ghi đè tường minh chế độ bàn phím ảo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`autocomplete?: string`}),` — Ghi đè tường minh gợi ý tự động điền của trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldInputModeInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),` và `,c.jsx(t.code,{children:`InputSearch`}),` qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` sử dụng khi tạo thuộc tính `,c.jsx(t.code,{children:`<input>`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldInputModeInclude,
  FieldPatternInclude,
  FieldTypeInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type'),
        () => this.i('pattern'),
        () => this.i('inputMode')
      ]
    },
    inputMode: {
      item: FieldInputModeInclude,
      parameters: () => [this.props]
    },
    pattern: {
      item: FieldPatternInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};