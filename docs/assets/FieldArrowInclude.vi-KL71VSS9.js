import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/FieldArrowInclude - Điều khiển mũi tên của trường`}),`
`,c.jsx(n.h1,{id:`lớp-fieldarrowinclude`,children:`Lớp FieldArrowInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`FieldArrowInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` quản lý các nút mũi tên nhập liệu (`,c.jsx(n.code,{children:`stepper`}),` và `,c.jsx(n.code,{children:`carousel`}),`) cho các trường số và trường tăng giảm theo bước. Lớp này xác định chế độ mũi tên thực tế (`,c.jsx(n.code,{children:`auto`}),`, `,c.jsx(n.code,{children:`stepper`}),`, `,c.jsx(n.code,{children:`carousel`}),`, `,c.jsx(n.code,{children:`none`}),`), theo dõi trạng thái vô hiệu hóa tại biên `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` và thực hiện tăng giảm giá trị chính xác.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động xác định chế độ`}),` — chuyển `,c.jsx(n.code,{children:`arrow="auto"`}),` sang `,c.jsx(n.code,{children:`'stepper'`}),` khi `,c.jsx(n.code,{children:`FieldTypeInclude.item`}),` là `,c.jsx(n.code,{children:`'number'`}),` hoặc `,c.jsx(n.code,{children:`'number-format'`}),`, và giữ `,c.jsx(n.code,{children:`is`}),` là `,c.jsx(n.code,{children:`false`}),` cho các kiểu nhập không phải số.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tăng giảm chính xác không sai số IEEE-754`}),` — tính toán số chữ số thập phân của cả giá trị hiện tại và bước nhảy (bao gồm ký hiệu khoa học) để các bước thập phân (`,c.jsx(n.code,{children:`0.1`}),`, `,c.jsx(n.code,{children:`0.01`}),`, `,c.jsx(n.code,{children:`0.05`}),`) không bị lệch thành `,c.jsx(n.code,{children:`'0.30000000000000004'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Phân tích bước nhảy và biên an toàn`}),` — ưu tiên `,c.jsx(n.code,{children:`arrowStep`}),` hơn `,c.jsx(n.code,{children:`step`}),` và tự động quay về `,c.jsx(n.code,{children:`1`}),` khi gặp `,c.jsx(n.code,{children:`'any'`}),`, chuỗi rỗng, giá trị không dương hoặc không hữu hạn; phân tích biên số và chuỗi định dạng `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` đồng thời bỏ qua giá trị trống hoặc không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giới hạn biên và nhảy trực tiếp`}),` — ngăn vượt quá `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` trong `,c.jsx(n.code,{children:`previous()`}),`/`,c.jsx(n.code,{children:`next()`}),`, cung cấp cờ `,c.jsx(n.code,{children:`disabledPrevious`}),`/`,c.jsx(n.code,{children:`disabledNext`}),` và các phương thức `,c.jsx(n.code,{children:`toMin()`}),`/`,c.jsx(n.code,{children:`toMax()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR và DI lười`}),` — nhận `,c.jsx(n.code,{children:`FieldValueInclude`}),` và `,c.jsx(n.code,{children:`FieldTypeInclude`}),` qua hàm getter, không truy cập DOM và thực thi nhất quán trong Node.js SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo bộ điều khiển mũi tên với thuộc tính trường chỉ đọc và các hàm getter lười cho giá trị trường cùng kiểu nhập tùy chọn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Thuộc tính trường chứa `,c.jsx(n.code,{children:`arrow`}),`, `,c.jsx(n.code,{children:`arrowAlign`}),`, `,c.jsx(n.code,{children:`arrowStep`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),` và `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Hàm getter trả về thực thể `,c.jsx(n.code,{children:`FieldValueInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Hàm getter tùy chọn trả về thực thể `,c.jsx(n.code,{children:`FieldTypeInclude`}),` (dùng khi `,c.jsx(n.code,{children:`arrow === 'auto'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`FieldArrowInclude`}),` — Thực thể điều khiển mũi tên đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

const props = { type: 'number', arrow: 'auto', step: 0.1, min: 0, max: 10 } as const
const value = new FieldValueInclude(props)
const type = new FieldTypeInclude(props)
const arrow = new FieldArrowInclude(props, () => value, () => type)
`})}),`
`,c.jsx(n.h3,{id:`getter-trạng-thái-và-kiểm-tra-chế-độ`,children:`Getter trạng thái và kiểm tra chế độ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi chế độ mũi tên đã xác định là `,c.jsx(n.code,{children:`'carousel'`}),` hoặc `,c.jsx(n.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get disabledPrevious(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi giá trị số hiện tại không thể giảm thấp hơn `,c.jsx(n.code,{children:`min`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get disabledNext(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi giá trị số hiện tại không thể tăng cao hơn `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCarousel(): boolean`}),` — Kiểm tra chế độ mũi tên đã xác định có phải `,c.jsx(n.code,{children:`'carousel'`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStepper(): boolean`}),` — Kiểm tra chế độ mũi tên đã xác định có phải `,c.jsx(n.code,{children:`'stepper'`}),` hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPrevious(value: number): boolean`}),` — Kiểm tra `,c.jsx(n.code,{children:`value`}),` có lớn hơn hẳn `,c.jsx(n.code,{children:`min`}),` (hoặc `,c.jsx(n.code,{children:`min`}),` chưa đặt) hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNext(value: number): boolean`}),` — Kiểm tra `,c.jsx(n.code,{children:`value`}),` có nhỏ hơn hẳn `,c.jsx(n.code,{children:`max`}),` (hoặc `,c.jsx(n.code,{children:`max`}),` chưa đặt) hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): FieldArrowProps['arrow'] | undefined`}),` — Xác định chế độ mũi tên thực tế (`,c.jsx(n.code,{children:`'stepper'`}),` cho `,c.jsx(n.code,{children:`'auto'`}),` với `,c.jsx(n.code,{children:`'number'`}),` / `,c.jsx(n.code,{children:`'number-format'`}),`, ngược lại là `,c.jsx(n.code,{children:`props.arrow`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`align(): FieldArrowProps['arrowAlign']`}),` — Trả về giá trị `,c.jsx(n.code,{children:`props.arrowAlign`}),` đã cấu hình (`,c.jsx(n.code,{children:`'center' | 'right' | 'left' | undefined`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tăng-giảm-theo-bước-và-điều-khiển-biên`,children:`Tăng giảm theo bước và điều khiển biên`}),`
`,c.jsx(n.h4,{id:`previous`,children:c.jsx(n.code,{children:`previous`})}),`
`,c.jsxs(n.p,{children:[`Giảm giá trị số hiện tại theo bước dương đã xác định (có chuẩn hóa sai số dấu phẩy động) hoặc kẹp về `,c.jsx(n.code,{children:`min`}),` qua `,c.jsx(n.code,{children:`toMin()`}),` nếu kết quả chạm hoặc thấp hơn `,c.jsx(n.code,{children:`min`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.previous()
`})}),`
`,c.jsx(n.h4,{id:`next`,children:c.jsx(n.code,{children:`next`})}),`
`,c.jsxs(n.p,{children:[`Tăng giá trị số hiện tại theo bước dương đã xác định (có chuẩn hóa sai số dấu phẩy động) hoặc kẹp về `,c.jsx(n.code,{children:`max`}),` qua `,c.jsx(n.code,{children:`toMax()`}),` nếu kết quả chạm hoặc vượt quá `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.next()
`})}),`
`,c.jsx(n.h4,{id:`tomin`,children:c.jsx(n.code,{children:`toMin`})}),`
`,c.jsxs(n.p,{children:[`Đặt trực tiếp giá trị trường về `,c.jsx(n.code,{children:`min`}),` khi `,c.jsx(n.code,{children:`min`}),` đã được định nghĩa và `,c.jsx(n.code,{children:`disabledPrevious`}),` là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.toMin()
`})}),`
`,c.jsx(n.h4,{id:`tomax`,children:c.jsx(n.code,{children:`toMax`})}),`
`,c.jsxs(n.p,{children:[`Đặt trực tiếp giá trị trường về `,c.jsx(n.code,{children:`max`}),` khi `,c.jsx(n.code,{children:`max`}),` đã được định nghĩa và `,c.jsx(n.code,{children:`disabledNext`}),` là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — Thực thể `,c.jsx(n.code,{children:`FieldArrowInclude`}),` hiện tại để gọi nối tiếp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.toMax()
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`fieldarrowprops`,children:`FieldArrowProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrow?: 'auto' | 'carousel' | 'stepper' | 'none'`}),` — Chế độ hiển thị của nút mũi tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrowStep?: NumberOrString`}),` — Bước nhảy riêng cho nút mũi tên (ưu tiên hơn `,c.jsx(n.code,{children:`step`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrowAlign?: 'center' | 'right' | 'left'`}),` — Căn chỉnh ngang của nút mũi tên.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldstepprops`,children:`FieldStepProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step?: NumberOrString`}),` — Bước nhảy dự phòng khi `,c.jsx(n.code,{children:`arrowStep`}),` không đặt hoặc không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: NumberOrString`}),` — Biên dưới dạng số.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: NumberOrString`}),` — Biên trên dạng số.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldArrowInclude`}),` được đăng ký trong `,c.jsx(n.code,{children:`Input`}),` thông qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` và được `,c.jsx(n.code,{children:`FieldInclude`}),` sử dụng để gắn `,c.jsx(n.code,{children:`arrowCarousel`}),`, `,c.jsx(n.code,{children:`arrowStepper`}),`, `,c.jsx(n.code,{children:`arrowAlign`}),`, `,c.jsx(n.code,{children:`disabledPrevious`}),`, `,c.jsx(n.code,{children:`disabledNext`}),` cùng các thao tác nhấn mũi tên:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};