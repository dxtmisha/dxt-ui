import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldChangeInclude - Theo dõi trạng thái thay đổi của trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldchangeinclude`,children:`Lớp FieldChangeInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldChangeInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` theo dõi xem trường nhập liệu đã được người dùng tương tác hay được khởi tạo sẵn giá trị hay chưa. Lớp này được `,c.jsx(n.code,{children:`FieldValidationInclude`}),` và `,c.jsx(n.code,{children:`FieldEventInclude`}),` sử dụng để kiểm soát thời điểm hiển thị thông báo lỗi, giúp các trường chưa chạm tới không báo lỗi `,c.jsx(n.code,{children:`required`}),` quá sớm.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phát hiện trạng thái ban đầu chính xác`}),` — kiểm tra `,c.jsx(n.code,{children:`props?.value`}),` và `,c.jsx(n.code,{children:`props?.modelValue`}),` bằng `,c.jsx(n.code,{children:`isFilledOrNumber`}),`, đánh dấu `,c.jsx(n.code,{children:`true`}),` cho giá trị điền sẵn (bao gồm `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`'0'`}),`, `,c.jsx(n.code,{children:`true`}),` và mảng/đối tượng không rỗng) trong khi giữ `,c.jsx(n.code,{children:`false`}),` cho tập hợp rỗng (`,c.jsx(n.code,{children:`[]`}),`, `,c.jsx(n.code,{children:`{}`}),`), chuỗi khoảng trắng, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` và `,c.jsx(n.code,{children:`NaN`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Trạng thái phản hồi Vue (`,c.jsx(n.code,{children:`item`}),`)`]}),` — lưu cờ trong Vue `,c.jsx(n.code,{children:`Ref<boolean>`}),` để `,c.jsx(n.code,{children:`FieldValidationInclude`}),` và giao diện tự động cập nhật khi trạng thái thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đánh dấu lũy đẳng (`,c.jsx(n.code,{children:`to()`}),`)`]}),` — chỉ chuyển trạng thái sang `,c.jsx(n.code,{children:`true`}),` khi hiện tại là `,c.jsx(n.code,{children:`false`}),`, tránh ghi phản hồi dư thừa trong các sự kiện blur hoặc input lặp lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thuộc tính chỉ đọc tùy chọn`}),` — chấp nhận an toàn `,c.jsx(n.code,{children:`props?: Readonly<FieldAllProps>`}),` mà không làm biến đổi dữ liệu đầu vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — chỉ sử dụng phản hồi của Vue và `,c.jsx(n.code,{children:`isFilledOrNumber`}),`, không phụ thuộc DOM trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bộ theo dõi trạng thái thay đổi, đặt `,c.jsx(n.code,{children:`item.value`}),` thành `,c.jsx(n.code,{children:`true`}),` khi `,c.jsx(n.code,{children:`props?.value`}),` hoặc `,c.jsx(n.code,{children:`props?.modelValue`}),` có giá trị theo `,c.jsx(n.code,{children:`isFilledOrNumber`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: Readonly<FieldAllProps>`}),` — Thuộc tính trường chỉ đọc tùy chọn dùng để kiểm tra `,c.jsx(n.code,{children:`value`}),` hoặc `,c.jsx(n.code,{children:`modelValue`}),` ban đầu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldChangeInclude`}),` — Thực thể theo dõi trạng thái thay đổi đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldChangeInclude } from '@dxtmisha/constructor'

const pristine = new FieldChangeInclude({ modelValue: [] })
pristine.is() // false

const prefilled = new FieldChangeInclude({ modelValue: 0 })
prefilled.is() // true
`})}),`
`,c.jsx(n.h3,{id:`điều-khiển-trạng-thái`,children:`Điều khiển trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu trường đã được đánh dấu là thay đổi, ngược lại trả về `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(change: boolean): void`}),` — Cập nhật trực tiếp `,c.jsx(n.code,{children:`item.value`}),` theo giá trị boolean truyền vào.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(): void`}),` — Đánh dấu trường đã thay đổi (`,c.jsx(n.code,{children:`true`}),`) nếu `,c.jsx(n.code,{children:`item.value`}),` hiện đang là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<boolean>`}),` — Vue `,c.jsx(n.code,{children:`Ref`}),` phản hồi lưu trạng thái thay đổi hiện tại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldChangeInclude`}),` được đăng ký trong các lớp điều phối trường (`,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`SliderField`}),`) qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và chia sẻ cho `,c.jsx(n.code,{children:`FieldEventInclude`}),` cùng `,c.jsx(n.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldChangeInclude,
  FieldEventInclude,
  FieldValidationInclude
} from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change')
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};