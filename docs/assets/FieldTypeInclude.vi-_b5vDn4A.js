import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldTypeInclude - Xác định kiểu nhập liệu của trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldtypeinclude`,children:`Lớp FieldTypeInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldTypeInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` xác định kiểu nhập liệu thực tế (`,c.jsx(t.code,{children:`FieldType`}),`) từ thuộc tính của trường: chuyển `,c.jsx(t.code,{children:`password`}),` sang `,c.jsx(t.code,{children:`text`}),` khi trạng thái hiển thị mật khẩu được bật và chuẩn hóa các kiểu không hỗ trợ hoặc chưa thiết lập về `,c.jsx(t.code,{children:`text`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuyển đổi hiển thị mật khẩu`}),` — tự động chuyển `,c.jsx(t.code,{children:`type="password"`}),` thành `,c.jsx(t.code,{children:`'text'`}),` khi trạng thái `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` được kích hoạt và khôi phục lại `,c.jsx(t.code,{children:`'password'`}),` khi ẩn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy xuất lười ngắn mạch`}),` — chỉ gọi hàm callback tùy chọn `,c.jsx(t.code,{children:`visibility`}),` khi `,c.jsx(t.code,{children:`props.type === 'password'`}),`, tránh khởi tạo phụ thuộc không cần thiết cho mọi kiểu trường khác.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa và giá trị dự phòng an toàn`}),` — ánh xạ `,c.jsx(t.code,{children:`'checkbox'`}),`, `,c.jsx(t.code,{children:`'radio'`}),`, `,c.jsx(t.code,{children:`undefined`}),` và chuỗi rỗng về `,c.jsx(t.code,{children:`'text'`}),` để các lớp dựng trường văn bản không kết xuất điều khiển gốc không tương thích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getter phản hồi gọn nhẹ`}),` — đọc trực tiếp `,c.jsx(t.code,{children:`props.type`}),` và `,c.jsx(t.code,{children:`visibility?.()?.item.value`}),` trong getter TypeScript tiêu chuẩn, tích hợp mượt mà với hệ thống phản hồi Vue mà không tốn chi phí `,c.jsx(t.code,{children:`computed`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không phụ thuộc runtime và đẳng cấu SSR`}),` — chỉ dùng `,c.jsx(t.code,{children:`import type`}),`, không truy cập DOM trình duyệt, đảm bảo thực thi nhất quán trong Node.js SSR và tối ưu tree-shaking.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo lớp xác định kiểu nhập liệu với thuộc tính trường chỉ đọc và hàm getter tùy chọn cho trạng thái hiển thị mật khẩu.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính của trường chứa giá trị `,c.jsx(t.code,{children:`type`}),` đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`visibility?: () => FieldVisibilityInclude | undefined`}),` — Hàm callback getter tùy chọn trả về thực thể `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` (hoặc `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldTypeInclude`}),` — Thực thể xác định kiểu nhập liệu đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude(
  { type: 'password' },
  () => visibility
)
`})}),`
`,c.jsx(t.h3,{id:`xác-định-kiểu`,children:`Xác định kiểu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get item(): FieldType`}),` — Trả về `,c.jsx(t.code,{children:`FieldType`}),` đã xác định: `,c.jsx(t.code,{children:`'text'`}),` khi `,c.jsx(t.code,{children:`props.type`}),` là `,c.jsx(t.code,{children:`'checkbox'`}),`, `,c.jsx(t.code,{children:`'radio'`}),`, rỗng/chưa đặt hoặc `,c.jsx(t.code,{children:`'password'`}),` đang bật hiển thị; ngược lại trả về `,c.jsx(t.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldtype`,children:`FieldType`}),`
`,c.jsxs(t.p,{children:[`Kiểu hợp của các kiểu trường được hỗ trợ xuất từ `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio'`})}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldallprops-thuộc-tính-liên-quan`,children:`FieldAllProps (Thuộc tính liên quan)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: FieldType`}),` — Kiểu nhập liệu được cấu hình truyền vào lớp dựng trường.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldTypeInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),` thông qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và được sử dụng lười bởi `,c.jsx(t.code,{children:`FieldAttributesInclude`}),`, `,c.jsx(t.code,{children:`FieldArrowInclude`}),` và `,c.jsx(t.code,{children:`MaskInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldAttributesInclude,
  FieldTypeInclude,
  FieldVisibilityInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    visibility: {
      item: FieldVisibilityInclude
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [
        this.props,
        () => this.i('visibility')
      ]
    },
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        this.props,
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};