import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldMatchInclude - Trình kiểm tra khớp giá trị trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldmatchinclude`,children:`Lớp FieldMatchInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldMatchInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` kiểm tra xem giá trị hiện tại của trường có khớp với một phần tử nhập liệu khác hay không (ví dụ: xác nhận mật khẩu hoặc email). Lớp hỗ trợ so khớp theo `,c.jsx(t.code,{children:`name`}),` / bộ chọn CSS, tham chiếu `,c.jsx(t.code,{children:`HTMLInputElement`}),` trực tiếp hoặc đối tượng cấu hình `,c.jsx(t.code,{children:`FieldMatchItem`}),` kèm thông báo lỗi tùy chỉnh và bản dịch dự phòng từ `,c.jsx(t.code,{children:`TextInclude`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đích so khớp linh hoạt (`,c.jsx(t.code,{children:`FieldMatch`}),`)`]}),` — chấp nhận chuỗi `,c.jsx(t.code,{children:`name`}),`/bộ chọn, thể hiện `,c.jsx(t.code,{children:`HTMLInputElement`}),` trực tiếp hoặc đối tượng `,c.jsx(t.code,{children:`{ name, validationMessage }`}),` (`,c.jsx(t.code,{children:`FieldMatchItem`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân biệt phần tử DOM an toàn`}),` — phân biệt đối tượng thuần `,c.jsx(t.code,{children:`FieldMatchItem`}),` với nút DOM `,c.jsx(t.code,{children:`HTMLInputElement`}),`, tránh đọc nhầm `,c.jsx(t.code,{children:`input.name`}),` hoặc `,c.jsx(t.code,{children:`input.validationMessage`}),` gốc của phần tử đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thông báo lỗi bản địa hóa`}),` — ưu tiên `,c.jsx(t.code,{children:`match.validationMessage`}),`, sau đó dự phòng an toàn bằng `,c.jsx(t.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tương thích SSR`}),` — ủy quyền tìm kiếm DOM cho `,c.jsx(t.code,{children:`FieldElementInclude.findByName()`}),` và bảo vệ kiểm tra `,c.jsx(t.code,{children:`Element`}),` bằng `,c.jsx(t.code,{children:`typeof Element === 'undefined'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình kiểm tra khớp với thuộc tính chỉ đọc của trường và các getter lười cho phần tử, giá trị và văn bản.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (đọc `,c.jsx(t.code,{children:`props.match`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: () => FieldElementInclude`}),` — Getter lười trả về trình quản lý phần tử DOM của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Getter lười trả về trình quản lý giá trị của trường.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: () => TextInclude | undefined`}),` — Getter lười tùy chọn trả về chuỗi văn bản bản địa hóa (`,c.jsx(t.code,{children:`entriesMatch`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldMatchInclude`}),` — Thể hiện trình kiểm tra khớp đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldMatchInclude } from '@dxtmisha/constructor'

const match = new FieldMatchInclude(
  { match: { name: 'password', validationMessage: 'Mật khẩu phải khớp nhau' } },
  () => elementItem,
  () => valueItem,
  () => textItem
)
`})}),`
`,c.jsx(t.h3,{id:`trạng-thái--cấu-hình`,children:`Trạng thái & Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`props.match`}),` có giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSelectors(): string | HTMLInputElement | undefined`}),` — Trả về `,c.jsx(t.code,{children:`name`}),`/bộ chọn đích hoặc tham chiếu `,c.jsx(t.code,{children:`HTMLInputElement`}),` trực tiếp từ `,c.jsx(t.code,{children:`props.match`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValidationMessage(): string`}),` — Trả về `,c.jsx(t.code,{children:`match.validationMessage`}),` (đối với `,c.jsx(t.code,{children:`FieldMatchItem`}),`), ngược lại trả về `,c.jsx(t.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`xác-thực`,children:`Xác thực`}),`
`,c.jsx(t.h4,{id:`check`,children:c.jsx(t.code,{children:`check`})}),`
`,c.jsxs(t.p,{children:[`Tìm phần tử đích qua `,c.jsx(t.code,{children:`element().findByName(selectors)`}),` và so sánh `,c.jsx(t.code,{children:`anyToString(input.value)`}),` với `,c.jsx(t.code,{children:`value().string`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Không có.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldValidationItem | undefined`}),` — Trả về `,c.jsx(t.code,{children:`FieldValidationItem`}),` không hợp lệ (`,c.jsx(t.code,{children:`status: false`}),`, `,c.jsx(t.code,{children:`group: 'check'`}),`) khi giá trị khác nhau, hoặc `,c.jsx(t.code,{children:`undefined`}),` khi khớp, bị tắt, hoặc không tìm thấy phần tử đích.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const error = match.check()
if (error) {
  console.log(error.validationMessage)
}
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldmatch`,children:`FieldMatch`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | HTMLInputElement | FieldMatchItem`}),` — Các định dạng cấu hình so khớp được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldmatchitem`,children:`FieldMatchItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string | HTMLInputElement`}),` — `,c.jsx(t.code,{children:`name`}),` của trường đích, bộ chọn CSS hoặc `,c.jsx(t.code,{children:`HTMLInputElement`}),` trực tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validationMessage?: string`}),` — Thông báo lỗi tùy chỉnh ghi đè `,c.jsx(t.code,{children:`TextInclude.entriesMatch`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldMatchInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),` thông qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(t.code,{children:`FieldValidationInclude`}),` sử dụng cho bước xác thực phía client:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldElementInclude,
  FieldMatchInclude,
  FieldValidationInclude,
  FieldValueInclude,
  TextInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [this.props, this.element]
    },
    match: {
      item: FieldMatchInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        () => this.i('value'),
        () => this.i('text')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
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
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};