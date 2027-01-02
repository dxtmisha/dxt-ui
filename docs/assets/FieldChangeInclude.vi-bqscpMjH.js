import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldChangeInclude - Theo dõi trạng thái thay đổi của trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldchangeinclude`,children:`Lớp FieldChangeInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldChangeInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` theo dõi xem trường nhập liệu đã được người dùng tương tác hay được khởi tạo sẵn giá trị hay chưa. Lớp này được `,c.jsx(t.code,{children:`FieldValidationInclude`}),` và `,c.jsx(t.code,{children:`FieldEventInclude`}),` sử dụng để kiểm soát thời điểm hiển thị thông báo lỗi, giúp các trường chưa chạm tới không báo lỗi `,c.jsx(t.code,{children:`required`}),` quá sớm.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện trạng thái ban đầu chính xác`}),` — kiểm tra `,c.jsx(t.code,{children:`props?.value`}),` và `,c.jsx(t.code,{children:`props?.modelValue`}),` bằng `,c.jsx(t.code,{children:`isFilledOrNumber`}),`, đánh dấu `,c.jsx(t.code,{children:`true`}),` cho giá trị điền sẵn (bao gồm `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`'0'`}),`, `,c.jsx(t.code,{children:`true`}),` và mảng/đối tượng không rỗng) trong khi giữ `,c.jsx(t.code,{children:`false`}),` cho tập hợp rỗng (`,c.jsx(t.code,{children:`[]`}),`, `,c.jsx(t.code,{children:`{}`}),`), chuỗi khoảng trắng, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` và `,c.jsx(t.code,{children:`NaN`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Trạng thái phản hồi Vue (`,c.jsx(t.code,{children:`item`}),`)`]}),` — lưu cờ trong Vue `,c.jsx(t.code,{children:`Ref<boolean>`}),` để `,c.jsx(t.code,{children:`FieldValidationInclude`}),` và giao diện tự động cập nhật khi trạng thái thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đánh dấu lũy đẳng (`,c.jsx(t.code,{children:`to()`}),`)`]}),` — chỉ chuyển trạng thái sang `,c.jsx(t.code,{children:`true`}),` khi hiện tại là `,c.jsx(t.code,{children:`false`}),`, tránh ghi phản hồi dư thừa trong các sự kiện blur hoặc input lặp lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thuộc tính chỉ đọc tùy chọn`}),` — chấp nhận an toàn `,c.jsx(t.code,{children:`props?: Readonly<FieldAllProps>`}),` mà không làm biến đổi dữ liệu đầu vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — chỉ sử dụng phản hồi của Vue và `,c.jsx(t.code,{children:`isFilledOrNumber`}),`, không phụ thuộc DOM trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo bộ theo dõi trạng thái thay đổi, đặt `,c.jsx(t.code,{children:`item.value`}),` thành `,c.jsx(t.code,{children:`true`}),` khi `,c.jsx(t.code,{children:`props?.value`}),` hoặc `,c.jsx(t.code,{children:`props?.modelValue`}),` có giá trị theo `,c.jsx(t.code,{children:`isFilledOrNumber`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: Readonly<FieldAllProps>`}),` — Thuộc tính trường chỉ đọc tùy chọn dùng để kiểm tra `,c.jsx(t.code,{children:`value`}),` hoặc `,c.jsx(t.code,{children:`modelValue`}),` ban đầu.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldChangeInclude`}),` — Thực thể theo dõi trạng thái thay đổi đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldChangeInclude } from '@dxtmisha/constructor'

const pristine = new FieldChangeInclude({ modelValue: [] })
pristine.is() // false

const prefilled = new FieldChangeInclude({ modelValue: 0 })
prefilled.is() // true
`})}),`
`,c.jsx(t.h3,{id:`điều-khiển-trạng-thái`,children:`Điều khiển trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu trường đã được đánh dấu là thay đổi, ngược lại trả về `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(change: boolean): void`}),` — Cập nhật trực tiếp `,c.jsx(t.code,{children:`item.value`}),` theo giá trị boolean truyền vào.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(): void`}),` — Đánh dấu trường đã thay đổi (`,c.jsx(t.code,{children:`true`}),`) nếu `,c.jsx(t.code,{children:`item.value`}),` hiện đang là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<boolean>`}),` — Vue `,c.jsx(t.code,{children:`Ref`}),` phản hồi lưu trạng thái thay đổi hiện tại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldChangeInclude`}),` được đăng ký trong các lớp điều phối trường (`,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`SliderField`}),`) qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và chia sẻ cho `,c.jsx(t.code,{children:`FieldEventInclude`}),` cùng `,c.jsx(t.code,{children:`FieldValidationInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};