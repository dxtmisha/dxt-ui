import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldMatchInclude - Trình kiểm tra khớp giá trị trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldmatchinclude`,children:`Lớp FieldMatchInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldMatchInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` kiểm tra xem giá trị hiện tại của trường có khớp với một phần tử nhập liệu khác hay không (ví dụ: xác nhận mật khẩu hoặc email). Lớp hỗ trợ so khớp theo `,c.jsx(n.code,{children:`name`}),` / bộ chọn CSS, tham chiếu `,c.jsx(n.code,{children:`HTMLInputElement`}),` trực tiếp hoặc đối tượng cấu hình `,c.jsx(n.code,{children:`FieldMatchItem`}),` kèm thông báo lỗi tùy chỉnh và bản dịch dự phòng từ `,c.jsx(n.code,{children:`TextInclude`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đích so khớp linh hoạt (`,c.jsx(n.code,{children:`FieldMatch`}),`)`]}),` — chấp nhận chuỗi `,c.jsx(n.code,{children:`name`}),`/bộ chọn, thể hiện `,c.jsx(n.code,{children:`HTMLInputElement`}),` trực tiếp hoặc đối tượng `,c.jsx(n.code,{children:`{ name, validationMessage }`}),` (`,c.jsx(n.code,{children:`FieldMatchItem`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân biệt phần tử DOM an toàn`}),` — phân biệt đối tượng thuần `,c.jsx(n.code,{children:`FieldMatchItem`}),` với nút DOM `,c.jsx(n.code,{children:`HTMLInputElement`}),`, tránh đọc nhầm `,c.jsx(n.code,{children:`input.name`}),` hoặc `,c.jsx(n.code,{children:`input.validationMessage`}),` gốc của phần tử đích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thông báo lỗi bản địa hóa`}),` — ưu tiên `,c.jsx(n.code,{children:`match.validationMessage`}),`, sau đó dự phòng an toàn bằng `,c.jsx(n.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích SSR`}),` — ủy quyền tìm kiếm DOM cho `,c.jsx(n.code,{children:`FieldElementInclude.findByName()`}),` và bảo vệ kiểm tra `,c.jsx(n.code,{children:`Element`}),` bằng `,c.jsx(n.code,{children:`typeof Element === 'undefined'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo trình kiểm tra khớp với thuộc tính chỉ đọc của trường và các getter lười cho phần tử, giá trị và văn bản.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính đầu vào chỉ đọc của trường (đọc `,c.jsx(n.code,{children:`props.match`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: () => FieldElementInclude`}),` — Getter lười trả về trình quản lý phần tử DOM của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Getter lười trả về trình quản lý giá trị của trường.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: () => TextInclude | undefined`}),` — Getter lười tùy chọn trả về chuỗi văn bản bản địa hóa (`,c.jsx(n.code,{children:`entriesMatch`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldMatchInclude`}),` — Thể hiện trình kiểm tra khớp đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldMatchInclude } from '@dxtmisha/constructor'

const match = new FieldMatchInclude(
  { match: { name: 'password', validationMessage: 'Mật khẩu phải khớp nhau' } },
  () => elementItem,
  () => valueItem,
  () => textItem
)
`})}),`
`,c.jsx(n.h3,{id:`trạng-thái--cấu-hình`,children:`Trạng thái & Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`props.match`}),` có giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelectors(): string | HTMLInputElement | undefined`}),` — Trả về `,c.jsx(n.code,{children:`name`}),`/bộ chọn đích hoặc tham chiếu `,c.jsx(n.code,{children:`HTMLInputElement`}),` trực tiếp từ `,c.jsx(n.code,{children:`props.match`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValidationMessage(): string`}),` — Trả về `,c.jsx(n.code,{children:`match.validationMessage`}),` (đối với `,c.jsx(n.code,{children:`FieldMatchItem`}),`), ngược lại trả về `,c.jsx(n.code,{children:`text?.()?.entriesMatch ?? ''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`xác-thực`,children:`Xác thực`}),`
`,c.jsx(n.h4,{id:`check`,children:c.jsx(n.code,{children:`check`})}),`
`,c.jsxs(n.p,{children:[`Tìm phần tử đích qua `,c.jsx(n.code,{children:`element().findByName(selectors)`}),` và so sánh `,c.jsx(n.code,{children:`anyToString(input.value)`}),` với `,c.jsx(n.code,{children:`value().string`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Không có.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldValidationItem | undefined`}),` — Trả về `,c.jsx(n.code,{children:`FieldValidationItem`}),` không hợp lệ (`,c.jsx(n.code,{children:`status: false`}),`, `,c.jsx(n.code,{children:`group: 'check'`}),`) khi giá trị khác nhau, hoặc `,c.jsx(n.code,{children:`undefined`}),` khi khớp, bị tắt, hoặc không tìm thấy phần tử đích.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const error = match.check()
if (error) {
  console.log(error.validationMessage)
}
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldmatch`,children:`FieldMatch`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | HTMLInputElement | FieldMatchItem`}),` — Các định dạng cấu hình so khớp được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldmatchitem`,children:`FieldMatchItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string | HTMLInputElement`}),` — `,c.jsx(n.code,{children:`name`}),` của trường đích, bộ chọn CSS hoặc `,c.jsx(n.code,{children:`HTMLInputElement`}),` trực tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validationMessage?: string`}),` — Thông báo lỗi tùy chỉnh ghi đè `,c.jsx(n.code,{children:`TextInclude.entriesMatch`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldMatchInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),` thông qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(n.code,{children:`FieldValidationInclude`}),` sử dụng cho bước xác thực phía client:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};