import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldPatternInclude - Bộ phân giải mẫu regex cho trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldpatterninclude`,children:`Lớp FieldPatternInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldPatternInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` xác định chuỗi biểu thức chính quy cho thuộc tính HTML `,c.jsx(t.code,{children:`pattern`}),` của trường nhập liệu. Lớp ưu tiên `,c.jsx(t.code,{children:`props.pattern`}),` do người dùng truyền vào, nếu không có sẽ dùng mẫu mặc định tích hợp sẵn cho các kiểu `,c.jsx(t.code,{children:`email`}),` và `,c.jsx(t.code,{children:`password`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên mẫu tùy chỉnh`}),` — trả về trực tiếp `,c.jsx(t.code,{children:`props.pattern`}),` khi có chuỗi mẫu không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mẫu mặc định theo kiểu trường`}),` — cung cấp mẫu HTML5 mặc định cho `,c.jsx(t.code,{children:`type="email"`}),` (`,c.jsx(t.code,{children:`'[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'`}),`) và `,c.jsx(t.code,{children:`type="password"`}),` (`,c.jsx(t.code,{children:`'[^\\x00-\\x1F\\x7F]+'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tra cứu an toàn nguyên mẫu (Prototype-Safe)`}),` — kiểm tra khóa riêng qua `,c.jsx(t.code,{children:`hasKey()`}),` để chuỗi `,c.jsx(t.code,{children:`type`}),` tùy ý lúc runtime (như `,c.jsx(t.code,{children:`'toString'`}),` hoặc `,c.jsx(t.code,{children:`'constructor'`}),`) không bao giờ làm rò rỉ phương thức của `,c.jsx(t.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không trạng thái & Tương thích SSR`}),` — đọc phản ứng từ `,c.jsx(t.code,{children:`Readonly<FieldAllProps>`}),`, không truy cập DOM và không có tác dụng phụ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo bộ phân giải mẫu với thuộc tính đầu vào chỉ đọc của trường.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường cung cấp `,c.jsx(t.code,{children:`pattern`}),` và `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldPatternInclude`}),` — Thể hiện bộ phân giải mẫu đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldPatternInclude } from '@dxtmisha/constructor'

const patternItem = new FieldPatternInclude({ type: 'email' })
// patternItem.item === '[^@\\\\s]+@[^@\\\\s]{2,}\\\\.[\\\\w]{2,}'
`})}),`
`,c.jsx(t.h3,{id:`mẫu-được-phân-giải`,children:`Mẫu được phân giải`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): string | undefined`}),` — Trả về `,c.jsx(t.code,{children:`props.pattern`}),` nếu không rỗng; ngược lại trả về mẫu tích hợp cho `,c.jsx(t.code,{children:`props.type`}),` (`,c.jsx(t.code,{children:`'email'`}),` hoặc `,c.jsx(t.code,{children:`'password'`}),`), hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldpatternprops`,children:`FieldPatternProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern?: string`}),` — Chuỗi biểu thức chính quy tường minh cho xác thực HTML5.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldPatternInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),` qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(t.code,{children:`FieldAttributesInclude`}),` sử dụng khi tạo thuộc tính `,c.jsx(t.code,{children:`<input>`}),` cùng kiểm tra hợp lệ gốc:`]}),`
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