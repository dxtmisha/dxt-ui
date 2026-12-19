import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldPatternInclude - Bộ phân giải mẫu regex cho trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldpatterninclude`,children:`Lớp FieldPatternInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldPatternInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` xác định chuỗi biểu thức chính quy cho thuộc tính HTML `,c.jsx(n.code,{children:`pattern`}),` của trường nhập liệu. Lớp ưu tiên `,c.jsx(n.code,{children:`props.pattern`}),` do người dùng truyền vào, nếu không có sẽ dùng mẫu mặc định tích hợp sẵn cho các kiểu `,c.jsx(n.code,{children:`email`}),` và `,c.jsx(n.code,{children:`password`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên mẫu tùy chỉnh`}),` — trả về trực tiếp `,c.jsx(n.code,{children:`props.pattern`}),` khi có chuỗi mẫu không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mẫu mặc định theo kiểu trường`}),` — cung cấp mẫu HTML5 mặc định cho `,c.jsx(n.code,{children:`type="email"`}),` (`,c.jsx(n.code,{children:`'[^@\\s]+@[^@\\s]{2,}\\.[\\w]{2,}'`}),`) và `,c.jsx(n.code,{children:`type="password"`}),` (`,c.jsx(n.code,{children:`'[^\\x00-\\x1F\\x7F]+'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tra cứu an toàn nguyên mẫu (Prototype-Safe)`}),` — kiểm tra khóa riêng qua `,c.jsx(n.code,{children:`hasKey()`}),` để chuỗi `,c.jsx(n.code,{children:`type`}),` tùy ý lúc runtime (như `,c.jsx(n.code,{children:`'toString'`}),` hoặc `,c.jsx(n.code,{children:`'constructor'`}),`) không bao giờ làm rò rỉ phương thức của `,c.jsx(n.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không trạng thái & Tương thích SSR`}),` — đọc phản ứng từ `,c.jsx(n.code,{children:`Readonly<FieldAllProps>`}),`, không truy cập DOM và không có tác dụng phụ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo bộ phân giải mẫu với thuộc tính đầu vào chỉ đọc của trường.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường cung cấp `,c.jsx(n.code,{children:`pattern`}),` và `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldPatternInclude`}),` — Thể hiện bộ phân giải mẫu đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldPatternInclude } from '@dxtmisha/constructor'

const patternItem = new FieldPatternInclude({ type: 'email' })
// patternItem.item === '[^@\\\\s]+@[^@\\\\s]{2,}\\\\.[\\\\w]{2,}'
`})}),`
`,c.jsx(n.h3,{id:`mẫu-được-phân-giải`,children:`Mẫu được phân giải`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): string | undefined`}),` — Trả về `,c.jsx(n.code,{children:`props.pattern`}),` nếu không rỗng; ngược lại trả về mẫu tích hợp cho `,c.jsx(n.code,{children:`props.type`}),` (`,c.jsx(n.code,{children:`'email'`}),` hoặc `,c.jsx(n.code,{children:`'password'`}),`), hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldpatternprops`,children:`FieldPatternProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern?: string`}),` — Chuỗi biểu thức chính quy tường minh cho xác thực HTML5.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldPatternInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),` qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` sử dụng khi tạo thuộc tính `,c.jsx(n.code,{children:`<input>`}),` cùng kiểm tra hợp lệ gốc:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};