import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldTypeInclude - Xác định kiểu nhập liệu của trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldtypeinclude`,children:`Lớp FieldTypeInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldTypeInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` xác định kiểu nhập liệu thực tế (`,c.jsx(n.code,{children:`FieldType`}),`) từ thuộc tính của trường: chuyển `,c.jsx(n.code,{children:`password`}),` sang `,c.jsx(n.code,{children:`text`}),` khi trạng thái hiển thị mật khẩu được bật và chuẩn hóa các kiểu không hỗ trợ hoặc chưa thiết lập về `,c.jsx(n.code,{children:`text`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuyển đổi hiển thị mật khẩu`}),` — tự động chuyển `,c.jsx(n.code,{children:`type="password"`}),` thành `,c.jsx(n.code,{children:`'text'`}),` khi trạng thái `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` được kích hoạt và khôi phục lại `,c.jsx(n.code,{children:`'password'`}),` khi ẩn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy xuất lười ngắn mạch`}),` — chỉ gọi hàm callback tùy chọn `,c.jsx(n.code,{children:`visibility`}),` khi `,c.jsx(n.code,{children:`props.type === 'password'`}),`, tránh khởi tạo phụ thuộc không cần thiết cho mọi kiểu trường khác.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa và giá trị dự phòng an toàn`}),` — ánh xạ `,c.jsx(n.code,{children:`'checkbox'`}),`, `,c.jsx(n.code,{children:`'radio'`}),`, `,c.jsx(n.code,{children:`undefined`}),` và chuỗi rỗng về `,c.jsx(n.code,{children:`'text'`}),` để các lớp dựng trường văn bản không kết xuất điều khiển gốc không tương thích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getter phản hồi gọn nhẹ`}),` — đọc trực tiếp `,c.jsx(n.code,{children:`props.type`}),` và `,c.jsx(n.code,{children:`visibility?.()?.item.value`}),` trong getter TypeScript tiêu chuẩn, tích hợp mượt mà với hệ thống phản hồi Vue mà không tốn chi phí `,c.jsx(n.code,{children:`computed`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không phụ thuộc runtime và đẳng cấu SSR`}),` — chỉ dùng `,c.jsx(n.code,{children:`import type`}),`, không truy cập DOM trình duyệt, đảm bảo thực thi nhất quán trong Node.js SSR và tối ưu tree-shaking.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo lớp xác định kiểu nhập liệu với thuộc tính trường chỉ đọc và hàm getter tùy chọn cho trạng thái hiển thị mật khẩu.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính của trường chứa giá trị `,c.jsx(n.code,{children:`type`}),` đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`visibility?: () => FieldVisibilityInclude | undefined`}),` — Hàm callback getter tùy chọn trả về thực thể `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` (hoặc `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldTypeInclude`}),` — Thực thể xác định kiểu nhập liệu đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude(
  { type: 'password' },
  () => visibility
)
`})}),`
`,c.jsx(n.h3,{id:`xác-định-kiểu`,children:`Xác định kiểu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get item(): FieldType`}),` — Trả về `,c.jsx(n.code,{children:`FieldType`}),` đã xác định: `,c.jsx(n.code,{children:`'text'`}),` khi `,c.jsx(n.code,{children:`props.type`}),` là `,c.jsx(n.code,{children:`'checkbox'`}),`, `,c.jsx(n.code,{children:`'radio'`}),`, rỗng/chưa đặt hoặc `,c.jsx(n.code,{children:`'password'`}),` đang bật hiển thị; ngược lại trả về `,c.jsx(n.code,{children:`props.type`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldtype`,children:`FieldType`}),`
`,c.jsxs(n.p,{children:[`Kiểu hợp của các kiểu trường được hỗ trợ xuất từ `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`'text' | 'search' | 'number' | 'number-format' | 'currency' | 'email' | 'password' | 'datetime' | 'date' | 'year-month' | 'time' | 'hour-minute' | 'tel' | 'url' | 'checkbox' | 'radio'`})}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldallprops-thuộc-tính-liên-quan`,children:`FieldAllProps (Thuộc tính liên quan)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: FieldType`}),` — Kiểu nhập liệu được cấu hình truyền vào lớp dựng trường.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldTypeInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),` thông qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và được sử dụng lười bởi `,c.jsx(n.code,{children:`FieldAttributesInclude`}),`, `,c.jsx(n.code,{children:`FieldArrowInclude`}),` và `,c.jsx(n.code,{children:`MaskInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};