import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldCodeInclude - Phân giải mã lỗi xác thực`}),`
`,c.jsx(t.h1,{id:`lớp-fieldcodeinclude`,children:`Lớp FieldCodeInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldCodeInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` phân giải thông báo lỗi xác thực tùy chỉnh được cấu hình qua `,c.jsx(t.code,{children:`props.validationCode`}),` từ đối tượng `,c.jsx(t.code,{children:`ValidityState`}),` của trình duyệt. Lớp hỗ trợ cả chuỗi lỗi toàn cục duy nhất lẫn bản đồ ánh xạ theo từng cờ `,c.jsx(t.code,{children:`ValidityState`}),`, duyệt chính xác các getter trên prototype của Web IDL `,c.jsx(t.code,{children:`ValidityState`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ chuỗi toàn cục và bản đồ cờ lỗi`}),` — trả về trực tiếp chuỗi `,c.jsx(t.code,{children:`validationCode`}),` cho mọi trạng thái không hợp lệ, hoặc tra cứu thông báo tương ứng trong `,c.jsx(t.code,{children:`FieldValidityCodeItem`}),` (`,c.jsx(t.code,{children:`valueMissing`}),`, `,c.jsx(t.code,{children:`typeMismatch`}),`, `,c.jsx(t.code,{children:`patternMismatch`}),`, `,c.jsx(t.code,{children:`tooShort`}),`, `,c.jsx(t.code,{children:`tooLong`}),`, `,c.jsx(t.code,{children:`rangeUnderflow`}),`, `,c.jsx(t.code,{children:`rangeOverflow`}),`, `,c.jsx(t.code,{children:`stepMismatch`}),`, `,c.jsx(t.code,{children:`badInput`}),`, `,c.jsx(t.code,{children:`customError`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tương thích Web IDL `,c.jsx(t.code,{children:`ValidityState`})]}),` — duyệt `,c.jsx(t.code,{children:`state`}),` bằng `,c.jsx(t.code,{children:`for...in`}),` kết hợp kiểm tra chặt `,c.jsx(t.code,{children:`=== true`}),` để đọc chính xác các getter khai báo trên prototype của `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` thực tế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý nhiều cờ đồng thời và an toàn prototype`}),` — bỏ qua mục `,c.jsx(t.code,{children:`undefined`}),` trong bản đồ để khớp cờ hoạt động tiếp theo, kiểm tra khóa riêng bằng `,c.jsx(t.code,{children:`hasKey`}),` và bảo vệ trước giá trị runtime không phải đối tượng hoặc dạng mảng bằng `,c.jsx(t.code,{children:`isObject`}),`, `,c.jsx(t.code,{children:`isObjectNotArray`}),` và `,c.jsx(t.code,{children:`isString`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểu trạng thái một phần linh hoạt`}),` — chấp nhận `,c.jsx(t.code,{children:`Readonly<Partial<ValidityState>>`}),`, hỗ trợ cả `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` gốc lẫn đối tượng kiểm thử nhẹ mà không cần ép kiểu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — không phụ thuộc DOM trình duyệt và thực thi nhất quán trong Node.js SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo trình phân giải thông báo lỗi với thuộc tính trường chỉ đọc chứa `,c.jsx(t.code,{children:`validationCode`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường chứa chuỗi hoặc bản đồ `,c.jsx(t.code,{children:`validationCode`}),` tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldCodeInclude`}),` — Thực thể phân giải mã lỗi đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldCodeInclude } from '@dxtmisha/constructor'

const codeInclude = new FieldCodeInclude({
  validationCode: {
    valueMissing: 'Trường này là bắt buộc',
    typeMismatch: 'Vui lòng nhập email hợp lệ'
  }
})
`})}),`
`,c.jsx(t.h3,{id:`phân-giải-thông-báo-lỗi`,children:`Phân giải thông báo lỗi`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Phân giải thông báo lỗi tùy chỉnh cho `,c.jsx(t.code,{children:`ValidityState`}),` không hợp lệ. Trả về `,c.jsx(t.code,{children:`undefined`}),` khi thiếu `,c.jsx(t.code,{children:`state`}),`, `,c.jsx(t.code,{children:`state.valid`}),` là `,c.jsx(t.code,{children:`true`}),`, không có `,c.jsx(t.code,{children:`props.validationCode`}),` hoặc không có cờ hoạt động nào khớp với thông báo chuỗi đã cấu hình.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`state?: Readonly<Partial<ValidityState>>`}),` — Đối tượng `,c.jsx(t.code,{children:`HTMLInputElement.validity`}),` gốc hoặc trạng thái hợp lệ một phần.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Chuỗi thông báo lỗi tùy chỉnh (bao gồm cả chuỗi rỗng `,c.jsx(t.code,{children:`''`}),` tường minh trong chế độ bản đồ) hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const message = codeInclude.get(inputElement.validity)
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldvaliditycodeitem`,children:`FieldValidityCodeItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[K in keyof ValidityState]?: string`}),` — Bản đồ ánh xạ các cờ lỗi `,c.jsx(t.code,{children:`ValidityState`}),` sang thông báo tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldvaliditycode`,children:`FieldValidityCode`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | FieldValidityCodeItem`}),` — Chuỗi lỗi toàn cục hoặc bản đồ thông báo theo cờ truyền qua `,c.jsx(t.code,{children:`props.validationCode`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldCodeInclude`}),` được đăng ký trong các lớp điều phối trường (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuChip`}),`, `,c.jsx(t.code,{children:`SliderField`}),`) qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và được sử dụng lười bởi `,c.jsx(t.code,{children:`FieldValidationInclude`}),` cùng `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};