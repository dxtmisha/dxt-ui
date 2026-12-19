import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldInputModeInclude - Bộ phân giải inputmode & autocomplete`}),`
`,c.jsx(n.h1,{id:`lớp-fieldinputmodeinclude`,children:`Lớp FieldInputModeInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` xác định các thuộc tính HTML `,c.jsx(n.code,{children:`inputmode`}),` (gợi ý bàn phím ảo) và `,c.jsx(n.code,{children:`autocomplete`}),` phù hợp dựa trên thuộc tính trường và `,c.jsx(n.code,{children:`FieldType`}),`. Các props truyền tường minh (`,c.jsx(n.code,{children:`props.inputMode`}),` và `,c.jsx(n.code,{children:`props.autocomplete`}),`) luôn được ưu tiên hơn giá trị mặc định theo kiểu trường.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ánh xạ bàn phím ảo (`,c.jsx(n.code,{children:`item`}),`)`]}),` — tự động ánh xạ `,c.jsx(n.code,{children:`search`}),`, kiểu số và ngày/giờ (`,c.jsx(n.code,{children:`numeric`}),`), số định dạng và tiền tệ (`,c.jsx(n.code,{children:`decimal`}),`), `,c.jsx(n.code,{children:`tel`}),`, `,c.jsx(n.code,{children:`url`}),` và `,c.jsx(n.code,{children:`email`}),` sang gợi ý `,c.jsx(n.code,{children:`inputmode`}),` chuẩn HTML.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Mặc định `,c.jsx(n.code,{children:`autocomplete`}),` hợp lý`]}),` — bật gợi ý tự động điền cho `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`tel`}),`, `,c.jsx(n.code,{children:`url`}),`, `,c.jsx(n.code,{children:`password`}),` (`,c.jsx(n.code,{children:`'new-password'`}),`) và tắt gợi ý gây nhiễu (`,c.jsx(n.code,{children:`'off'`}),`) cho tìm kiếm, số định dạng, tiền tệ và ngày/giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên ghi đè qua Props`}),` — giữ nguyên mọi giá trị `,c.jsx(n.code,{children:`props.inputMode`}),` hoặc `,c.jsx(n.code,{children:`props.autocomplete`}),` không rỗng do người dùng truyền vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không trạng thái & Tương thích SSR`}),` — đọc trực tiếp từ `,c.jsx(n.code,{children:`Readonly<FieldAllProps>`}),` phản ứng, không truy cập DOM và không có tác dụng phụ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo bộ phân giải với thuộc tính đầu vào chỉ đọc của trường.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường chứa `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`inputMode`}),` và `,c.jsx(n.code,{children:`autocomplete`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldInputModeInclude`}),` — Thể hiện bộ phân giải chế độ nhập đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldInputModeInclude } from '@dxtmisha/constructor'

const inputMode = new FieldInputModeInclude({ type: 'currency' })
// inputMode.item === 'decimal'
// inputMode.autocomplete === 'off'
`})}),`
`,c.jsx(n.h3,{id:`thuộc-tính-được-phân-giải`,children:`Thuộc tính được phân giải`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): string | undefined`}),` — Trả về `,c.jsx(n.code,{children:`props.inputMode`}),` nếu không rỗng; nếu không ánh xạ `,c.jsx(n.code,{children:`props.type`}),` sang `,c.jsx(n.code,{children:`'search'`}),`, `,c.jsx(n.code,{children:`'numeric'`}),`, `,c.jsx(n.code,{children:`'decimal'`}),`, `,c.jsx(n.code,{children:`'tel'`}),`, `,c.jsx(n.code,{children:`'url'`}),`, `,c.jsx(n.code,{children:`'email'`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get autocomplete(): string | undefined`}),` — Trả về `,c.jsx(n.code,{children:`props.autocomplete`}),` nếu không rỗng; nếu không ánh xạ `,c.jsx(n.code,{children:`props.type`}),` sang `,c.jsx(n.code,{children:`'off'`}),`, `,c.jsx(n.code,{children:`'email'`}),`, `,c.jsx(n.code,{children:`'new-password'`}),`, `,c.jsx(n.code,{children:`'tel'`}),`, `,c.jsx(n.code,{children:`'url'`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fielduxprops`,children:`FieldUxProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputMode?: 'none' | 'text' | 'decimal' | 'numeric' | 'tel' | 'search' | 'email' | 'url' | string`}),` — Ghi đè tường minh chế độ bàn phím ảo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`autocomplete?: string`}),` — Ghi đè tường minh gợi ý tự động điền của trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldInputModeInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),` và `,c.jsx(n.code,{children:`InputSearch`}),` qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(n.code,{children:`FieldAttributesInclude`}),` sử dụng khi tạo thuộc tính `,c.jsx(n.code,{children:`<input>`}),`:`]}),`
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