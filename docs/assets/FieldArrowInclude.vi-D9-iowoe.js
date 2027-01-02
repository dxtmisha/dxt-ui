import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/FieldArrowInclude - Điều khiển mũi tên của trường`}),`
`,c.jsx(t.h1,{id:`lớp-fieldarrowinclude`,children:`Lớp FieldArrowInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`FieldArrowInclude`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` quản lý các nút mũi tên nhập liệu (`,c.jsx(t.code,{children:`stepper`}),` và `,c.jsx(t.code,{children:`carousel`}),`) cho các trường số và trường tăng giảm theo bước. Lớp này xác định chế độ mũi tên thực tế (`,c.jsx(t.code,{children:`auto`}),`, `,c.jsx(t.code,{children:`stepper`}),`, `,c.jsx(t.code,{children:`carousel`}),`, `,c.jsx(t.code,{children:`none`}),`), theo dõi trạng thái vô hiệu hóa tại biên `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` và thực hiện tăng giảm giá trị chính xác.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động xác định chế độ`}),` — chuyển `,c.jsx(t.code,{children:`arrow="auto"`}),` sang `,c.jsx(t.code,{children:`'stepper'`}),` khi `,c.jsx(t.code,{children:`FieldTypeInclude.item`}),` là `,c.jsx(t.code,{children:`'number'`}),` hoặc `,c.jsx(t.code,{children:`'number-format'`}),`, và giữ `,c.jsx(t.code,{children:`is`}),` là `,c.jsx(t.code,{children:`false`}),` cho các kiểu nhập không phải số.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tăng giảm chính xác không sai số IEEE-754`}),` — tính toán số chữ số thập phân của cả giá trị hiện tại và bước nhảy (bao gồm ký hiệu khoa học) để các bước thập phân (`,c.jsx(t.code,{children:`0.1`}),`, `,c.jsx(t.code,{children:`0.01`}),`, `,c.jsx(t.code,{children:`0.05`}),`) không bị lệch thành `,c.jsx(t.code,{children:`'0.30000000000000004'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích bước nhảy và biên an toàn`}),` — ưu tiên `,c.jsx(t.code,{children:`arrowStep`}),` hơn `,c.jsx(t.code,{children:`step`}),` và tự động quay về `,c.jsx(t.code,{children:`1`}),` khi gặp `,c.jsx(t.code,{children:`'any'`}),`, chuỗi rỗng, giá trị không dương hoặc không hữu hạn; phân tích biên số và chuỗi định dạng `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` đồng thời bỏ qua giá trị trống hoặc không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giới hạn biên và nhảy trực tiếp`}),` — ngăn vượt quá `,c.jsx(t.code,{children:`min`}),`/`,c.jsx(t.code,{children:`max`}),` trong `,c.jsx(t.code,{children:`previous()`}),`/`,c.jsx(t.code,{children:`next()`}),`, cung cấp cờ `,c.jsx(t.code,{children:`disabledPrevious`}),`/`,c.jsx(t.code,{children:`disabledNext`}),` và các phương thức `,c.jsx(t.code,{children:`toMin()`}),`/`,c.jsx(t.code,{children:`toMax()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR và DI lười`}),` — nhận `,c.jsx(t.code,{children:`FieldValueInclude`}),` và `,c.jsx(t.code,{children:`FieldTypeInclude`}),` qua hàm getter, không truy cập DOM và thực thi nhất quán trong Node.js SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo bộ điều khiển mũi tên với thuộc tính trường chỉ đọc và các hàm getter lười cho giá trị trường cùng kiểu nhập tùy chọn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường chứa `,c.jsx(t.code,{children:`arrow`}),`, `,c.jsx(t.code,{children:`arrowAlign`}),`, `,c.jsx(t.code,{children:`arrowStep`}),`, `,c.jsx(t.code,{children:`step`}),`, `,c.jsx(t.code,{children:`min`}),` và `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: () => FieldValueInclude`}),` — Hàm getter trả về thực thể `,c.jsx(t.code,{children:`FieldValueInclude`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Hàm getter tùy chọn trả về thực thể `,c.jsx(t.code,{children:`FieldTypeInclude`}),` (dùng khi `,c.jsx(t.code,{children:`arrow === 'auto'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`FieldArrowInclude`}),` — Thực thể điều khiển mũi tên đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

const props = { type: 'number', arrow: 'auto', step: 0.1, min: 0, max: 10 } as const
const value = new FieldValueInclude(props)
const type = new FieldTypeInclude(props)
const arrow = new FieldArrowInclude(props, () => value, () => type)
`})}),`
`,c.jsx(t.h3,{id:`getter-trạng-thái-và-kiểm-tra-chế-độ`,children:`Getter trạng thái và kiểm tra chế độ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi chế độ mũi tên đã xác định là `,c.jsx(t.code,{children:`'carousel'`}),` hoặc `,c.jsx(t.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get disabledPrevious(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi giá trị số hiện tại không thể giảm thấp hơn `,c.jsx(t.code,{children:`min`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get disabledNext(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi giá trị số hiện tại không thể tăng cao hơn `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCarousel(): boolean`}),` — Kiểm tra chế độ mũi tên đã xác định có phải `,c.jsx(t.code,{children:`'carousel'`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStepper(): boolean`}),` — Kiểm tra chế độ mũi tên đã xác định có phải `,c.jsx(t.code,{children:`'stepper'`}),` hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPrevious(value: number): boolean`}),` — Kiểm tra `,c.jsx(t.code,{children:`value`}),` có lớn hơn hẳn `,c.jsx(t.code,{children:`min`}),` (hoặc `,c.jsx(t.code,{children:`min`}),` chưa đặt) hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNext(value: number): boolean`}),` — Kiểm tra `,c.jsx(t.code,{children:`value`}),` có nhỏ hơn hẳn `,c.jsx(t.code,{children:`max`}),` (hoặc `,c.jsx(t.code,{children:`max`}),` chưa đặt) hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): FieldArrowProps['arrow'] | undefined`}),` — Xác định chế độ mũi tên thực tế (`,c.jsx(t.code,{children:`'stepper'`}),` cho `,c.jsx(t.code,{children:`'auto'`}),` với `,c.jsx(t.code,{children:`'number'`}),` / `,c.jsx(t.code,{children:`'number-format'`}),`, ngược lại là `,c.jsx(t.code,{children:`props.arrow`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`align(): FieldArrowProps['arrowAlign']`}),` — Trả về giá trị `,c.jsx(t.code,{children:`props.arrowAlign`}),` đã cấu hình (`,c.jsx(t.code,{children:`'center' | 'right' | 'left' | undefined`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tăng-giảm-theo-bước-và-điều-khiển-biên`,children:`Tăng giảm theo bước và điều khiển biên`}),`
`,c.jsx(t.h4,{id:`previous`,children:c.jsx(t.code,{children:`previous`})}),`
`,c.jsxs(t.p,{children:[`Giảm giá trị số hiện tại theo bước dương đã xác định (có chuẩn hóa sai số dấu phẩy động) hoặc kẹp về `,c.jsx(t.code,{children:`min`}),` qua `,c.jsx(t.code,{children:`toMin()`}),` nếu kết quả chạm hoặc thấp hơn `,c.jsx(t.code,{children:`min`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.previous()
`})}),`
`,c.jsx(t.h4,{id:`next`,children:c.jsx(t.code,{children:`next`})}),`
`,c.jsxs(t.p,{children:[`Tăng giá trị số hiện tại theo bước dương đã xác định (có chuẩn hóa sai số dấu phẩy động) hoặc kẹp về `,c.jsx(t.code,{children:`max`}),` qua `,c.jsx(t.code,{children:`toMax()`}),` nếu kết quả chạm hoặc vượt quá `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.next()
`})}),`
`,c.jsx(t.h4,{id:`tomin`,children:c.jsx(t.code,{children:`toMin`})}),`
`,c.jsxs(t.p,{children:[`Đặt trực tiếp giá trị trường về `,c.jsx(t.code,{children:`min`}),` khi `,c.jsx(t.code,{children:`min`}),` đã được định nghĩa và `,c.jsx(t.code,{children:`disabledPrevious`}),` là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.toMin()
`})}),`
`,c.jsx(t.h4,{id:`tomax`,children:c.jsx(t.code,{children:`toMax`})}),`
`,c.jsxs(t.p,{children:[`Đặt trực tiếp giá trị trường về `,c.jsx(t.code,{children:`max`}),` khi `,c.jsx(t.code,{children:`max`}),` đã được định nghĩa và `,c.jsx(t.code,{children:`disabledNext`}),` là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`arrow.toMax()
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`fieldarrowprops`,children:`FieldArrowProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrow?: 'auto' | 'carousel' | 'stepper' | 'none'`}),` — Chế độ hiển thị của nút mũi tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrowStep?: NumberOrString`}),` — Bước nhảy riêng cho nút mũi tên (ưu tiên hơn `,c.jsx(t.code,{children:`step`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`arrowAlign?: 'center' | 'right' | 'left'`}),` — Căn chỉnh ngang của nút mũi tên.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`fieldstepprops`,children:`FieldStepProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step?: NumberOrString`}),` — Bước nhảy dự phòng khi `,c.jsx(t.code,{children:`arrowStep`}),` không đặt hoặc không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: NumberOrString`}),` — Biên dưới dạng số.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: NumberOrString`}),` — Biên trên dạng số.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldArrowInclude`}),` được đăng ký trong `,c.jsx(t.code,{children:`Input`}),` thông qua `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(t.code,{children:`FieldInclude`}),` sử dụng để gắn `,c.jsx(t.code,{children:`arrowCarousel`}),`, `,c.jsx(t.code,{children:`arrowStepper`}),`, `,c.jsx(t.code,{children:`arrowAlign`}),`, `,c.jsx(t.code,{children:`disabledPrevious`}),`, `,c.jsx(t.code,{children:`disabledNext`}),` cùng các thao tác nhấn mũi tên:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    arrow: {
      item: FieldArrowInclude,
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};