import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldInputCheckInclude - Trình xác thực input gốc`}),`
`,c.jsx(n.h1,{id:`lớp-fieldinputcheckinclude`,children:`Lớp FieldInputCheckInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` tạo một phần tử `,c.jsx(n.code,{children:`<input>`}),` ẩn được cấu hình mẫu và ràng buộc để thực thi HTML5 Constraint Validation gốc cho giá trị đầu vào. Lớp hỗ trợ các kiểu văn bản, số, `,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),` và tệp (bao gồm `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`FieldFileValue`}),` và chuỗi URL sẵn có), ánh xạ cờ `,c.jsx(n.code,{children:`ValidityState`}),` sang thông báo tùy chỉnh qua `,c.jsx(n.code,{children:`FieldCodeInclude`}),`, định tuyến lỗi gán tệp qua `,c.jsx(n.code,{children:`ErrorCenter`}),` và tương thích hoàn toàn với SSR.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Xác thực ràng buộc gốc (`,c.jsx(n.code,{children:`check()`}),` / `,c.jsx(n.code,{children:`checkByInput()`}),`)`]}),` — ủy quyền kiểm tra `,c.jsx(n.code,{children:`pattern`}),`, `,c.jsx(n.code,{children:`required`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`minlength`}),`, `,c.jsx(n.code,{children:`maxlength`}),` và kiểu trường cho `,c.jsx(n.code,{children:`HTMLInputElement`}),` tách rời.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo toàn kiểu giá trị`}),` — giữ nguyên giá trị boolean cho `,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),` (tránh trả về `,c.jsx(n.code,{children:`'on'`}),` mặc định của HTML) và các giá trị số như `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ tệp đầy đủ (`,c.jsx(n.code,{children:`type="file"`}),`)`]}),` — xác thực `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`File[]`}),`, `,c.jsx(n.code,{children:`FieldFileValue`}),` (`,c.jsx(n.code,{children:`{ file?: File, value?: string }`}),`) và chuỗi URL, đồng bộ `,c.jsx(n.code,{children:`DataTransfer`}),` khi khả dụng và báo lỗi DOM qua `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thông báo lỗi tùy chỉnh`}),` — tích hợp tùy chọn với `,c.jsx(n.code,{children:`FieldCodeInclude`}),` (`,c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),`) để tạo `,c.jsx(n.code,{children:`validityMessage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tương thích SSR`}),` — sử dụng `,c.jsx(n.code,{children:`createElement()`}),`, trả về `,c.jsx(n.code,{children:`input === undefined`}),` trên máy chủ và fallback an toàn `,c.jsx(n.code,{children:`{ group, status: true, value }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`tiện-ích-tĩnh`,children:`Tiện ích tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FieldInputCheckInclude.getGroupDefault(): string`}),` — Trả về tên nhóm xác thực mặc định (`,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Tạo phần tử `,c.jsx(n.code,{children:`<input>`}),` ẩn sử dụng các thuộc tính được phân giải từ `,c.jsx(n.code,{children:`pattern`}),` (chuỗi, `,c.jsx(n.code,{children:`FieldPatternElement`}),` hoặc hàm tạo).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pattern: FieldPatternItemOrFunction`}),` — Chuỗi biểu thức mẫu, đối tượng thuộc tính `,c.jsx(n.code,{children:`HTMLInputElement`}),` một phần hoặc hàm tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = FIELD_GROUP_DEFAULT`}),` — Tên nhóm xác thực (mặc định `,c.jsx(n.code,{children:`'check'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: () => FieldCodeInclude | undefined`}),` — Getter lười tùy chọn trả về bộ phân giải thông báo lỗi tùy chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldInputCheckInclude<Value>`}),` — Thể hiện trình xác thực đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldInputCheckInclude } from '@dxtmisha/constructor'

const checker = new FieldInputCheckInclude(
  { type: 'email', required: true },
  'check',
  () => codeInclude
)
`})}),`
`,c.jsx(n.h3,{id:`xác-thực`,children:`Xác thực`}),`
`,c.jsx(n.h4,{id:`check`,children:c.jsx(n.code,{children:`check`})}),`
`,c.jsxs(n.p,{children:[`Gán `,c.jsx(n.code,{children:`value`}),` vào `,c.jsx(n.code,{children:`<input>`}),` ẩn theo đúng kiểu (`,c.jsx(n.code,{children:`checkbox`}),`/`,c.jsx(n.code,{children:`radio`}),`, `,c.jsx(n.code,{children:`file`}),` hoặc chuyển đổi chuỗi chuẩn) và trả về `,c.jsx(n.code,{children:`FieldValidationItem`}),` đã chuẩn hóa.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Giá trị cần kiểm tra.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldValidationItem`}),` — Trạng thái hợp lệ, `,c.jsx(n.code,{children:`validity`}),` gốc, `,c.jsx(n.code,{children:`validationMessage`}),`, `,c.jsx(n.code,{children:`validityMessage`}),` tùy chọn và `,c.jsx(n.code,{children:`value`}),` đã kiểm tra.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = checker.check('user@example.com')
// { group: 'check', input, status: true, validationMessage: '', validity, ... }
`})}),`
`,c.jsx(n.h4,{id:`checkbyinput`,children:c.jsx(n.code,{children:`checkByInput`})}),`
`,c.jsxs(n.p,{children:[`Thực thi trực tiếp `,c.jsx(n.code,{children:`input.checkValidity()`}),` trên bất kỳ `,c.jsx(n.code,{children:`HTMLInputElement`}),` hoặc `,c.jsx(n.code,{children:`HTMLTextAreaElement`}),` nào và tạo `,c.jsx(n.code,{children:`FieldValidationItem`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: FieldElementDom`}),` — Phần tử `,c.jsx(n.code,{children:`<input>`}),` hoặc `,c.jsx(n.code,{children:`<textarea>`}),` gốc cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: Value`}),` — Giá trị tường minh tùy chọn để ghi vào kết quả thay cho `,c.jsx(n.code,{children:`input.value`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldValidationItem`}),` — Kết quả xác thực được tạo từ `,c.jsx(n.code,{children:`validity`}),` gốc của phần tử.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = checker.checkByInput(nativeInputElement)
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldinputchecklistinclude`,children:`FieldInputCheckListInclude`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, FieldInputCheckInclude>`}),` — Từ điển ánh xạ tên nhóm mặt nạ hoặc trường tới các thể hiện `,c.jsx(n.code,{children:`FieldInputCheckInclude`}),` (được dùng bởi `,c.jsx(n.code,{children:`MaskPattern`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldpatternitemorfunction`,children:`FieldPatternItemOrFunction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string | Partial<HTMLInputElement> | ((item?: FieldMasks) => string | Partial<HTMLInputElement>)`}),` — Các dạng mẫu/thuộc tính được hỗ trợ bởi constructor.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-trong-bộ-điều-phối`,children:`Kiến trúc tích hợp trong bộ điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldInputCheckInclude`}),` được khởi tạo lười trên client bởi `,c.jsx(n.code,{children:`FieldValidationInclude`}),` (cho xác thực trường tiêu chuẩn) và `,c.jsx(n.code,{children:`MaskPattern`}),` (theo từng nhóm mặt nạ), trong khi `,c.jsx(n.code,{children:`getGroupDefault()`}),` cung cấp khóa nhóm `,c.jsx(n.code,{children:`'check'`}),` thống nhất trong `,c.jsx(n.code,{children:`FieldValidationInclude`}),`, `,c.jsx(n.code,{children:`FieldMatchInclude`}),`, `,c.jsx(n.code,{children:`InputPhoneValidation`}),`, `,c.jsx(n.code,{children:`MaskValidation`}),` và `,c.jsx(n.code,{children:`MaskValue`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};