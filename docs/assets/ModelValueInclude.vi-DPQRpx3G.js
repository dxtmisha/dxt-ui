import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/ModelValueInclude - Trợ giúp giá trị mô hình phản hồi và lựa chọn`}),`
`,c.jsx(n.h1,{id:`lớp-modelvalueinclude`,children:`Lớp ModelValueInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ModelValueInclude<Value = unknown>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` quản lý trạng thái giá trị và lựa chọn phản hồi của thành phần, đồng bộ tham chiếu đầu vào bên ngoài (`,c.jsx(n.code,{children:`inputValue`}),`) với trạng thái cục bộ (`,c.jsx(n.code,{children:`value`}),`), phát sự kiện cập nhật `,c.jsx(n.code,{children:`v-model`}),` hai chiều qua `,c.jsx(n.code,{children:`ModelInclude`}),` và xử lý chọn đơn hoặc chọn nhiều khi nhấp chuột với cơ chế bảo vệ `,c.jsx(n.code,{children:`readonly`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái kiểm soát và cục bộ thống nhất`}),` — khởi tạo đồng bộ `,c.jsx(n.code,{children:`value`}),` từ `,c.jsx(n.code,{children:`inputValue`}),` và theo dõi các thay đổi tiếp theo mà không phát sự kiện sớm ngay khi khởi tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tích hợp sẵn `,c.jsx(n.code,{children:`ModelInclude`})]}),` — ủy quyền phát các sự kiện `,c.jsx(n.code,{children:`update:<name>`}),` và `,c.jsx(n.code,{children:`update:model<Name>`}),` cho thực thể `,c.jsx(n.code,{children:`ModelInclude`}),` nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Chọn đơn và chọn nhiều qua `,c.jsx(n.code,{children:`setValues`})]}),` — xử lý thao tác nhấp chuột mà không làm biến đổi mảng gốc, hỗ trợ cờ `,c.jsx(n.code,{children:`multiple`}),` và `,c.jsx(n.code,{children:`readonly`}),` động dưới dạng giá trị nguyên thủy, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter (`,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hàm gọi lại gắn sẵn ngữ cảnh`}),` — khai báo tất cả các phương thức truy cập và xử lý (`,c.jsx(n.code,{children:`isMultiple`}),`, `,c.jsx(n.code,{children:`isReadonly`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`onClick`}),`, `,c.jsx(n.code,{children:`onUpdate`}),`) dưới dạng hàm mũi tên `,c.jsx(n.code,{children:`readonly`}),` an toàn khi truyền trực tiếp làm callback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp tài nguyên sạch sẽ và an toàn SSR`}),` — tự động hủy cả hai bộ theo dõi (`,c.jsx(n.code,{children:`inputValue`}),` và `,c.jsx(n.code,{children:`ModelInclude`}),` nội bộ) qua `,c.jsx(n.code,{children:`effectScope()`}),` hoặc gọi `,c.jsx(n.code,{children:`destroy()`}),` tường minh, không gọi API trình duyệt trong SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly value: Ref<Value | undefined>`}),` — Tham chiếu phản hồi nội bộ lưu giữ giá trị hiện tại của mô hình.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo tham chiếu phản hồi `,c.jsx(n.code,{children:`value`}),` từ `,c.jsx(n.code,{children:`inputValue`}),` (khi được truyền dưới dạng `,c.jsx(n.code,{children:`Ref`}),`), đăng ký bộ theo dõi giá trị đầu vào và kết nối thực thể `,c.jsx(n.code,{children:`ModelInclude`}),` nội bộ để phát sự kiện `,c.jsx(n.code,{children:`v-model`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Khóa thuộc tính duy nhất dùng cho các sự kiện `,c.jsx(n.code,{children:`update:*`}),` được phát (ví dụ: `,c.jsx(n.code,{children:`'selected'`}),`, `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: (...args: never[]) => unknown`}),` — Hàm phát sự kiện tùy chọn của thành phần Vue (`,c.jsx(n.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: EventClickInclude`}),` — Lớp trợ giúp xử lý sự kiện nhấp chuột tùy chọn được ủy quyền từ `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputValue?: RefType<unknown> | Readonly<Ref<unknown>>`}),` — Tham chiếu phản hồi bên ngoài tùy chọn (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, hoặc `,c.jsx(n.code,{children:`Readonly<Ref>`}),`) để đồng bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly?: RefOrNormalOrFunction<boolean | undefined>`}),` — Cờ, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter tùy chọn cho trạng thái chỉ đọc, ngăn cập nhật giá trị trong `,c.jsx(n.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`multiple?: RefOrNormalOrFunction<boolean | undefined>`}),` — Cờ, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter tùy chọn cho chế độ chọn nhiều, truyền vào `,c.jsx(n.code,{children:`setValues`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ModelValueInclude<Value>`}),` — Thực thể trợ giúp giá trị mô hình đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { ModelValueInclude } from '@dxtmisha/constructor'

const model = new ModelValueInclude<string | string[] | undefined>(
  'selected',
  emits,
  eventClick,
  computed(() => props.modelSelected ?? props.selected),
  () => props.readonly,
  () => props.multiple
)
`})}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái-và-truy-cập`,children:`Kiểm tra trạng thái và truy cập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isMultiple(): boolean`}),` — Xác định chế độ chọn nhiều hiện có đang bật hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReadonly(): boolean`}),` — Xác định trạng thái chỉ đọc hiện có đang bật hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Value | undefined`}),` — Trả về giá trị hiện tại `,c.jsx(n.code,{children:`value.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: Value): void`}),` — Gán giá trị mới cho `,c.jsx(n.code,{children:`value.value`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tương-tác-và-vòng-đời`,children:`Tương tác và vòng đời`}),`
`,c.jsx(n.h4,{id:`onclick`,children:c.jsx(n.code,{children:`onClick`})}),`
`,c.jsxs(n.p,{children:[`Xử lý sự kiện nhấp chuột từ các mục con có thể chọn. Khi `,c.jsx(n.code,{children:`options`}),` có khóa `,c.jsx(n.code,{children:`value`}),` và `,c.jsx(n.code,{children:`isReadonly()`}),` là `,c.jsx(n.code,{children:`false`}),`, cập nhật `,c.jsx(n.code,{children:`value.value`}),` thông qua `,c.jsx(n.code,{children:`setValues`}),` (tuân theo `,c.jsx(n.code,{children:`isMultiple()`}),`), sau đó chuyển tiếp sự kiện tới `,c.jsx(n.code,{children:`event?.onClick(event, options)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: MouseEvent`}),` — Sự kiện nhấp chuột gốc của trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: EventClickValue`}),` — Dữ liệu nhấp chuột chứa `,c.jsx(n.code,{children:`value`}),` của mục và siêu dữ liệu đi kèm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.onClick(mouseEvent, { type: 'item', value: 'option-a', detail: undefined })
`})}),`
`,c.jsx(n.h4,{id:`onupdate`,children:c.jsx(n.code,{children:`onUpdate`})}),`
`,c.jsxs(n.p,{children:[`Cập nhật trực tiếp `,c.jsx(n.code,{children:`value.value`}),` bằng giá trị được truyền vào (tiện dùng làm callback cho `,c.jsx(n.code,{children:`onUpdate:*`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Giá trị mới của mô hình.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.onUpdate('option-b')
`})}),`
`,c.jsx(n.h4,{id:`destroy`,children:c.jsx(n.code,{children:`destroy`})}),`
`,c.jsxs(n.p,{children:[`Dừng bộ theo dõi phản hồi trên `,c.jsx(n.code,{children:`inputValue`}),` và giải phóng thực thể `,c.jsx(n.code,{children:`ModelInclude`}),` nội bộ. An toàn khi gọi nhiều lần. Gọi `,c.jsx(n.code,{children:`destroy()`}),` trước nhịp cập nhật tiếp theo của Vue sẽ hủy việc đồng bộ và các sự kiện mô hình đang chờ. Bạn vẫn có thể đọc giá trị cục bộ qua `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ModelValueInclude`}),` được sử dụng trong các lớp khởi tạo tương tác như `,c.jsx(n.code,{children:`ChipGroup`}),`, `,c.jsx(n.code,{children:`ClockDial`}),`, `,c.jsx(n.code,{children:`Collage`}),`, `,c.jsx(n.code,{children:`InputPhoneDialCode`}),` và `,c.jsx(n.code,{children:`Slider`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computed } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ModelValueInclude, type ListSelectedList } from '@dxtmisha/constructor'

export class CustomChipGroup extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    model: {
      item: ModelValueInclude<ListSelectedList | undefined>,
      parameters: () => [
        'selected',
        this.emits,
        undefined,
        computed(() => this.props.modelSelected ?? this.props.selected),
        () => this.props.readonly,
        () => this.props.multiple
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};