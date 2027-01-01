import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldInputCheckInclude - Trình xác thực input gốc`}),`
`,c.jsx(t.h1,{id:`lớp-fieldinputcheckinclude`,children:`Lớp FieldInputCheckInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` tạo một phần tử `,c.jsx(t.code,{children:`<input>`}),` ẩn được cấu hình mẫu và ràng buộc để thực thi HTML5 Constraint Validation gốc cho giá trị đầu vào. Lớp hỗ trợ các kiểu văn bản, số, `,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),` và tệp (bao gồm `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`FieldFileValue`}),` và chuỗi URL sẵn có), ánh xạ cờ `,c.jsx(t.code,{children:`ValidityState`}),` sang thông báo tùy chỉnh qua `,c.jsx(t.code,{children:`FieldCodeInclude`}),`, định tuyến lỗi gán tệp qua `,c.jsx(t.code,{children:`ErrorCenter`}),` và tương thích hoàn toàn với SSR.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Xác thực ràng buộc gốc (`,c.jsx(t.code,{children:`check()`}),` / `,c.jsx(t.code,{children:`checkByInput()`}),`)`]}),` — ủy quyền kiểm tra `,c.jsx(t.code,{children:`pattern`}),`, `,c.jsx(t.code,{children:`required`}),`, `,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`minlength`}),`, `,c.jsx(t.code,{children:`maxlength`}),` và kiểu trường cho `,c.jsx(t.code,{children:`HTMLInputElement`}),` tách rời.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo toàn kiểu giá trị`}),` — giữ nguyên giá trị boolean cho `,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),` (tránh trả về `,c.jsx(t.code,{children:`'on'`}),` mặc định của HTML) và các giá trị số như `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ tệp đầy đủ (`,c.jsx(t.code,{children:`type="file"`}),`)`]}),` — xác thực `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`File[]`}),`, `,c.jsx(t.code,{children:`FieldFileValue`}),` (`,c.jsx(t.code,{children:`{ file?: File, value?: string }`}),`) và chuỗi URL, đồng bộ `,c.jsx(t.code,{children:`DataTransfer`}),` khi khả dụng và báo lỗi DOM qua `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thông báo lỗi tùy chỉnh`}),` — tích hợp tùy chọn với `,c.jsx(t.code,{children:`FieldCodeInclude`}),` (`,c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),`) để tạo `,c.jsx(t.code,{children:`validityMessage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tương thích SSR`}),` — sử dụng `,c.jsx(t.code,{children:`createElement()`}),`, trả về `,c.jsx(t.code,{children:`input === undefined`}),` trên máy chủ và fallback an toàn `,c.jsx(t.code,{children:`{ group, status: true, value }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`tiện-ích-tĩnh`,children:`Tiện ích tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`FieldInputCheckInclude.getGroupDefault(): string`}),` — Trả về tên nhóm xác thực mặc định (`,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Tạo phần tử `,c.jsx(t.code,{children:`<input>`}),` ẩn sử dụng các thuộc tính được phân giải từ `,c.jsx(t.code,{children:`pattern`}),` (chuỗi, `,c.jsx(t.code,{children:`FieldPatternElement`}),` hoặc hàm tạo).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pattern: FieldPatternItemOrFunction`}),` — Chuỗi biểu thức mẫu, đối tượng thuộc tính `,c.jsx(t.code,{children:`HTMLInputElement`}),` một phần hoặc hàm tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = FIELD_GROUP_DEFAULT`}),` — Tên nhóm xác thực (mặc định `,c.jsx(t.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Getter lười tùy chọn trả về bộ phân giải thông báo lỗi tùy chỉnh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldInputCheckInclude<Value>`}),` — Thể hiện trình xác thực đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const checker = new FieldInputCheckInclude(
  { type: 'email', required: true },
  'check',
  () => codeInclude
)
`})}),`
`,c.jsx(t.h3,{id:`xác-thực`,children:`Xác thực`}),`
`,c.jsx(t.h4,{id:`check`,children:c.jsx(t.code,{children:`check`})}),`
`,c.jsxs(t.p,{children:[`Gán `,c.jsx(t.code,{children:`value`}),` vào `,c.jsx(t.code,{children:`<input>`}),` ẩn theo đúng kiểu (`,c.jsx(t.code,{children:`checkbox`}),`/`,c.jsx(t.code,{children:`radio`}),`, `,c.jsx(t.code,{children:`file`}),` hoặc chuyển đổi chuỗi chuẩn) và trả về `,c.jsx(t.code,{children:`FieldValidationItem`}),` đã chuẩn hóa.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldValidationItem`}),` — Trạng thái hợp lệ, `,c.jsx(t.code,{children:`validity`}),` gốc, `,c.jsx(t.code,{children:`validationMessage`}),`, `,c.jsx(t.code,{children:`validityMessage`}),` tùy chọn và `,c.jsx(t.code,{children:`value`}),` đã kiểm tra.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = checker.check('user@example.com')
// { group: 'check', input, status: true, validationMessage: '', validity, ... }
`})}),`
`,c.jsx(t.h4,{id:`checkbyinput`,children:c.jsx(t.code,{children:`checkByInput`})}),`
`,c.jsxs(t.p,{children:[`Thực thi trực tiếp `,c.jsx(t.code,{children:`input.checkValidity()`}),` trên bất kỳ `,c.jsx(t.code,{children:`HTMLInputElement`}),` hoặc `,c.jsx(t.code,{children:`HTMLTextAreaElement`}),` nào và tạo `,c.jsx(t.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: FieldElementDom`}),` — Phần tử `,c.jsx(t.code,{children:`<input>`}),` hoặc `,c.jsx(t.code,{children:`<textarea>`}),` gốc cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: Value`}),` — Giá trị tường minh tùy chọn để ghi vào kết quả thay cho `,c.jsx(t.code,{children:`input.value`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldValidationItem`}),` — Kết quả xác thực được tạo từ `,c.jsx(t.code,{children:`validity`}),` gốc của phần tử.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = checker.checkByInput(nativeInputElement)
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldinputchecklistinclude`,children:`FieldInputCheckListInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, FieldInputCheckInclude>`}),` — Từ điển ánh xạ tên nhóm mặt nạ hoặc trường tới các thể hiện `,c.jsx(t.code,{children:`FieldInputCheckInclude`}),` (được dùng bởi `,c.jsx(t.code,{children:`MaskPattern`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldpatternitemorfunction`,children:`FieldPatternItemOrFunction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | Partial<HTMLInputElement> | ((item?: FieldMasks) => string | Partial<HTMLInputElement>)`}),` — Các dạng mẫu/thuộc tính được hỗ trợ bởi constructor.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldInputCheckInclude`}),` được khởi tạo lười trên client bởi `,c.jsx(t.code,{children:`FieldValidationInclude`}),` (cho xác thực trường tiêu chuẩn) và `,c.jsx(t.code,{children:`MaskPattern`}),` (theo từng nhóm mặt nạ), trong khi `,c.jsx(t.code,{children:`getGroupDefault()`}),` cung cấp khóa nhóm `,c.jsx(t.code,{children:`'check'`}),` thống nhất trong `,c.jsx(t.code,{children:`FieldValidationInclude`}),`, `,c.jsx(t.code,{children:`FieldMatchInclude`}),`, `,c.jsx(t.code,{children:`InputPhoneValidation`}),`, `,c.jsx(t.code,{children:`MaskValidation`}),` và `,c.jsx(t.code,{children:`MaskValue`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'
import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const inputChecker = computed(() => {
  if (isDomRuntime()) {
    return new FieldInputCheckInclude(
      attributes.listForCheck,
      FieldInputCheckInclude.getGroupDefault(),
      () => codeInclude
    )
  }

  return undefined
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};