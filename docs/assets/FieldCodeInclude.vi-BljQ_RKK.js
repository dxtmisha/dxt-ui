import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldCodeInclude - Phân giải mã lỗi xác thực`}),`
`,c.jsx(n.h1,{id:`lớp-fieldcodeinclude`,children:`Lớp FieldCodeInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldCodeInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` phân giải thông báo lỗi xác thực tùy chỉnh được cấu hình qua `,c.jsx(n.code,{children:`props.validationCode`}),` từ đối tượng `,c.jsx(n.code,{children:`ValidityState`}),` của trình duyệt. Lớp hỗ trợ cả chuỗi lỗi toàn cục duy nhất lẫn bản đồ ánh xạ theo từng cờ `,c.jsx(n.code,{children:`ValidityState`}),`, duyệt chính xác các getter trên prototype của Web IDL `,c.jsx(n.code,{children:`ValidityState`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ chuỗi toàn cục và bản đồ cờ lỗi`}),` — trả về trực tiếp chuỗi `,c.jsx(n.code,{children:`validationCode`}),` cho mọi trạng thái không hợp lệ, hoặc tra cứu thông báo tương ứng trong `,c.jsx(n.code,{children:`FieldValidityCodeItem`}),` (`,c.jsx(n.code,{children:`valueMissing`}),`, `,c.jsx(n.code,{children:`typeMismatch`}),`, `,c.jsx(n.code,{children:`patternMismatch`}),`, `,c.jsx(n.code,{children:`tooShort`}),`, `,c.jsx(n.code,{children:`tooLong`}),`, `,c.jsx(n.code,{children:`rangeUnderflow`}),`, `,c.jsx(n.code,{children:`rangeOverflow`}),`, `,c.jsx(n.code,{children:`stepMismatch`}),`, `,c.jsx(n.code,{children:`badInput`}),`, `,c.jsx(n.code,{children:`customError`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tương thích Web IDL `,c.jsx(n.code,{children:`ValidityState`})]}),` — duyệt `,c.jsx(n.code,{children:`state`}),` bằng `,c.jsx(n.code,{children:`for...in`}),` kết hợp kiểm tra chặt `,c.jsx(n.code,{children:`=== true`}),` để đọc chính xác các getter khai báo trên prototype của `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` thực tế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý nhiều cờ đồng thời và an toàn prototype`}),` — bỏ qua mục `,c.jsx(n.code,{children:`undefined`}),` trong bản đồ để khớp cờ hoạt động tiếp theo, kiểm tra khóa riêng bằng `,c.jsx(n.code,{children:`hasKey`}),` và bảo vệ trước giá trị runtime không phải đối tượng hoặc dạng mảng bằng `,c.jsx(n.code,{children:`isObject`}),`, `,c.jsx(n.code,{children:`isObjectNotArray`}),` và `,c.jsx(n.code,{children:`isString`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểu trạng thái một phần linh hoạt`}),` — chấp nhận `,c.jsx(n.code,{children:`Readonly<Partial<ValidityState>>`}),`, hỗ trợ cả `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` gốc lẫn đối tượng kiểm thử nhẹ mà không cần ép kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — không phụ thuộc DOM trình duyệt và thực thi nhất quán trong Node.js SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo trình phân giải thông báo lỗi với thuộc tính trường chỉ đọc chứa `,c.jsx(n.code,{children:`validationCode`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường chứa chuỗi hoặc bản đồ `,c.jsx(n.code,{children:`validationCode`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldCodeInclude`}),` — Thực thể phân giải mã lỗi đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldCodeInclude } from '@dxtmisha/constructor'

const codeInclude = new FieldCodeInclude({
  validationCode: {
    valueMissing: 'Trường này là bắt buộc',
    typeMismatch: 'Vui lòng nhập email hợp lệ'
  }
})
`})}),`
`,c.jsx(n.h3,{id:`phân-giải-thông-báo-lỗi`,children:`Phân giải thông báo lỗi`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Phân giải thông báo lỗi tùy chỉnh cho `,c.jsx(n.code,{children:`ValidityState`}),` không hợp lệ. Trả về `,c.jsx(n.code,{children:`undefined`}),` khi thiếu `,c.jsx(n.code,{children:`state`}),`, `,c.jsx(n.code,{children:`state.valid`}),` là `,c.jsx(n.code,{children:`true`}),`, không có `,c.jsx(n.code,{children:`props.validationCode`}),` hoặc không có cờ hoạt động nào khớp với thông báo chuỗi đã cấu hình.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`state?: Readonly<Partial<ValidityState>>`}),` — Đối tượng `,c.jsx(n.code,{children:`HTMLInputElement.validity`}),` gốc hoặc trạng thái hợp lệ một phần.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Chuỗi thông báo lỗi tùy chỉnh (bao gồm cả chuỗi rỗng `,c.jsx(n.code,{children:`''`}),` tường minh trong chế độ bản đồ) hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const message = codeInclude.get(inputElement.validity)
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldvaliditycodeitem`,children:`FieldValidityCodeItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[K in keyof ValidityState]?: string`}),` — Bản đồ ánh xạ các cờ lỗi `,c.jsx(n.code,{children:`ValidityState`}),` sang thông báo tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldvaliditycode`,children:`FieldValidityCode`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | FieldValidityCodeItem`}),` — Chuỗi lỗi toàn cục hoặc bản đồ thông báo theo cờ truyền qua `,c.jsx(n.code,{children:`props.validationCode`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldCodeInclude`}),` được đăng ký trong các lớp điều phối trường (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuChip`}),`, `,c.jsx(n.code,{children:`SliderField`}),`) qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và được sử dụng lười bởi `,c.jsx(n.code,{children:`FieldValidationInclude`}),` cùng `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldCodeInclude,
  FieldValidationInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    code: {
      item: FieldCodeInclude,
      parameters: () => [this.props]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code')
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};