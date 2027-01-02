import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ModelValueInclude - Trợ giúp giá trị mô hình phản hồi và lựa chọn`}),`
`,c.jsx(t.h1,{id:`lớp-modelvalueinclude`,children:`Lớp ModelValueInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ModelValueInclude<Value = unknown>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` quản lý trạng thái giá trị và lựa chọn phản hồi của thành phần, đồng bộ tham chiếu đầu vào bên ngoài (`,c.jsx(t.code,{children:`inputValue`}),`) với trạng thái cục bộ (`,c.jsx(t.code,{children:`value`}),`), phát sự kiện cập nhật `,c.jsx(t.code,{children:`v-model`}),` hai chiều qua `,c.jsx(t.code,{children:`ModelInclude`}),` và xử lý chọn đơn hoặc chọn nhiều khi nhấp chuột với cơ chế bảo vệ `,c.jsx(t.code,{children:`readonly`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trạng thái kiểm soát và cục bộ thống nhất`}),` — khởi tạo đồng bộ `,c.jsx(t.code,{children:`value`}),` từ `,c.jsx(t.code,{children:`inputValue`}),` và theo dõi các thay đổi tiếp theo mà không phát sự kiện sớm ngay khi khởi tạo.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tích hợp sẵn `,c.jsx(t.code,{children:`ModelInclude`})]}),` — ủy quyền phát các sự kiện `,c.jsx(t.code,{children:`update:<name>`}),` và `,c.jsx(t.code,{children:`update:model<Name>`}),` cho thực thể `,c.jsx(t.code,{children:`ModelInclude`}),` nội bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chọn đơn và chọn nhiều qua `,c.jsx(t.code,{children:`setValues`})]}),` — xử lý thao tác nhấp chuột mà không làm biến đổi mảng gốc, hỗ trợ cờ `,c.jsx(t.code,{children:`multiple`}),` và `,c.jsx(t.code,{children:`readonly`}),` động dưới dạng giá trị nguyên thủy, Vue `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter (`,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hàm gọi lại gắn sẵn ngữ cảnh`}),` — khai báo tất cả các phương thức truy cập và xử lý (`,c.jsx(t.code,{children:`isMultiple`}),`, `,c.jsx(t.code,{children:`isReadonly`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`onClick`}),`, `,c.jsx(t.code,{children:`onUpdate`}),`) dưới dạng hàm mũi tên `,c.jsx(t.code,{children:`readonly`}),` an toàn khi truyền trực tiếp làm callback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp tài nguyên sạch sẽ và an toàn SSR`}),` — tự động hủy cả hai bộ theo dõi (`,c.jsx(t.code,{children:`inputValue`}),` và `,c.jsx(t.code,{children:`ModelInclude`}),` nội bộ) qua `,c.jsx(t.code,{children:`effectScope()`}),` hoặc gọi `,c.jsx(t.code,{children:`destroy()`}),` tường minh, không gọi API trình duyệt trong SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly value: Ref<Value | undefined>`}),` — Tham chiếu phản hồi nội bộ lưu giữ giá trị hiện tại của mô hình.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo tham chiếu phản hồi `,c.jsx(t.code,{children:`value`}),` từ `,c.jsx(t.code,{children:`inputValue`}),` (khi được truyền dưới dạng `,c.jsx(t.code,{children:`Ref`}),`), đăng ký bộ theo dõi giá trị đầu vào và kết nối thực thể `,c.jsx(t.code,{children:`ModelInclude`}),` nội bộ để phát sự kiện `,c.jsx(t.code,{children:`v-model`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Khóa thuộc tính duy nhất dùng cho các sự kiện `,c.jsx(t.code,{children:`update:*`}),` được phát (ví dụ: `,c.jsx(t.code,{children:`'selected'`}),`, `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: (...args: never[]) => unknown`}),` — Hàm phát sự kiện tùy chọn của thành phần Vue (`,c.jsx(t.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: EventClickInclude`}),` — Lớp trợ giúp xử lý sự kiện nhấp chuột tùy chọn được ủy quyền từ `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputValue?: RefType<unknown> | Readonly<Ref<unknown>>`}),` — Tham chiếu phản hồi bên ngoài tùy chọn (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, hoặc `,c.jsx(t.code,{children:`Readonly<Ref>`}),`) để đồng bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly?: RefOrNormalOrFunction<boolean | undefined>`}),` — Cờ, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter tùy chọn cho trạng thái chỉ đọc, ngăn cập nhật giá trị trong `,c.jsx(t.code,{children:`onClick`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`multiple?: RefOrNormalOrFunction<boolean | undefined>`}),` — Cờ, `,c.jsx(t.code,{children:`Ref`}),` hoặc hàm getter tùy chọn cho chế độ chọn nhiều, truyền vào `,c.jsx(t.code,{children:`setValues`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ModelValueInclude<Value>`}),` — Thực thể trợ giúp giá trị mô hình đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái-và-truy-cập`,children:`Kiểm tra trạng thái và truy cập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMultiple(): boolean`}),` — Xác định chế độ chọn nhiều hiện có đang bật hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReadonly(): boolean`}),` — Xác định trạng thái chỉ đọc hiện có đang bật hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Value | undefined`}),` — Trả về giá trị hiện tại `,c.jsx(t.code,{children:`value.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: Value): void`}),` — Gán giá trị mới cho `,c.jsx(t.code,{children:`value.value`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tương-tác-và-vòng-đời`,children:`Tương tác và vòng đời`}),`
`,c.jsx(t.h4,{id:`onclick`,children:c.jsx(t.code,{children:`onClick`})}),`
`,c.jsxs(t.p,{children:[`Xử lý sự kiện nhấp chuột từ các mục con có thể chọn. Khi `,c.jsx(t.code,{children:`options`}),` có khóa `,c.jsx(t.code,{children:`value`}),` và `,c.jsx(t.code,{children:`isReadonly()`}),` là `,c.jsx(t.code,{children:`false`}),`, cập nhật `,c.jsx(t.code,{children:`value.value`}),` thông qua `,c.jsx(t.code,{children:`setValues`}),` (tuân theo `,c.jsx(t.code,{children:`isMultiple()`}),`), sau đó chuyển tiếp sự kiện tới `,c.jsx(t.code,{children:`event?.onClick(event, options)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: MouseEvent`}),` — Sự kiện nhấp chuột gốc của trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: EventClickValue`}),` — Dữ liệu nhấp chuột chứa `,c.jsx(t.code,{children:`value`}),` của mục và siêu dữ liệu đi kèm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.onClick(mouseEvent, { type: 'item', value: 'option-a', detail: undefined })
`})}),`
`,c.jsx(t.h4,{id:`onupdate`,children:c.jsx(t.code,{children:`onUpdate`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật trực tiếp `,c.jsx(t.code,{children:`value.value`}),` bằng giá trị được truyền vào (tiện dùng làm callback cho `,c.jsx(t.code,{children:`onUpdate:*`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Giá trị mới của mô hình.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.onUpdate('option-b')
`})}),`
`,c.jsx(t.h4,{id:`destroy`,children:c.jsx(t.code,{children:`destroy`})}),`
`,c.jsxs(t.p,{children:[`Dừng bộ theo dõi phản hồi trên `,c.jsx(t.code,{children:`inputValue`}),` và giải phóng thực thể `,c.jsx(t.code,{children:`ModelInclude`}),` nội bộ. An toàn khi gọi nhiều lần. Gọi `,c.jsx(t.code,{children:`destroy()`}),` trước nhịp cập nhật tiếp theo của Vue sẽ hủy việc đồng bộ và các sự kiện mô hình đang chờ. Bạn vẫn có thể đọc giá trị cục bộ qua `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ModelValueInclude`}),` được sử dụng trong các lớp khởi tạo tương tác như `,c.jsx(t.code,{children:`ChipGroup`}),`, `,c.jsx(t.code,{children:`ClockDial`}),`, `,c.jsx(t.code,{children:`Collage`}),`, `,c.jsx(t.code,{children:`InputPhoneDialCode`}),` và `,c.jsx(t.code,{children:`Slider`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computed } from 'vue'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};