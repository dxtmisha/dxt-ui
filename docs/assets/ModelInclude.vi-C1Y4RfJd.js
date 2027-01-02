import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/ModelInclude - Trợ giúp đồng bộ hóa v-model hai chiều`}),`
`,c.jsx(t.h1,{id:`lớp-modelinclude`,children:`Lớp ModelInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ModelInclude<Value = string>`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` cung cấp cơ chế đồng bộ hóa `,c.jsx(t.code,{children:`v-model`}),` hai chiều theo phản hồi, phát sự kiện cập nhật (`,c.jsx(t.code,{children:`update:<name>`}),` và `,c.jsx(t.code,{children:`update:model<Name>`}),`) và tạo đối tượng liên kết (bindings) cho các lớp khởi tạo thành phần.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Quy ước phát sự kiện kép`}),` — chuẩn hóa khóa chỉ mục mô hình một lần duy nhất trong hàm khởi tạo và phát đồng thời cả `,c.jsx(t.code,{children:`update:<camelCase>`}),` lẫn `,c.jsx(t.code,{children:`update:model<PascalCase>`}),` để tương thích hoàn toàn với `,c.jsx(t.code,{children:`v-model:<name>`}),` và `,c.jsx(t.code,{children:`v-model:model<Name>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Phân biệt `,c.jsx(t.code,{children:`Ref`}),` có thể ghi và chỉ đọc (`,c.jsx(t.code,{children:`readonly`}),`)`]}),` — sử dụng `,c.jsx(t.code,{children:`isRef`}),` và `,c.jsx(t.code,{children:`isReadonly`}),` trong `,c.jsx(t.code,{children:`isValue()`}),` để chỉ cho phép ghi và tạo bindings `,c.jsx(t.code,{children:`v-model`}),` trên `,c.jsx(t.code,{children:`Ref`}),` hoặc `,c.jsx(t.code,{children:`ComputedRef`}),` có setter, trong khi vẫn theo dõi được thay đổi từ `,c.jsx(t.code,{children:`readonly(ref(...))`}),` và `,c.jsx(t.code,{children:`computed()`}),` chỉ đọc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình xử lý gắn ngữ cảnh ổn định`}),` — khai báo `,c.jsx(t.code,{children:`update`}),` dưới dạng thuộc tính hàm mũi tên `,c.jsx(t.code,{children:`readonly`}),` giúp giữ nguyên ngữ cảnh `,c.jsx(t.code,{children:`this`}),` và độ ổn định tham chiếu khi truyền `,c.jsx(t.code,{children:`getBinds()`}),` vào VNode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp tài nguyên an toàn`}),` — tự động hủy trình theo dõi khi `,c.jsx(t.code,{children:`effectScope()`}),` / `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` kết thúc, đồng thời cung cấp phương thức `,c.jsx(t.code,{children:`destroy()`}),` an toàn khi gọi lặp lại cho trường hợp khởi tạo độc lập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — đăng ký `,c.jsx(t.code,{children:`watch`}),` không kèm `,c.jsx(t.code,{children:`{ immediate: true }`}),` và không gọi bất kỳ API trình duyệt nào trong quá trình kết xuất phía máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo đồng bộ hóa mô hình cho khóa chỉ mục đã cho, tính trước tên thuộc tính và sự kiện dạng `,c.jsx(t.code,{children:`camelCase`}),`, đồng thời đăng ký bộ theo dõi phản hồi khi `,c.jsx(t.code,{children:`syncValue`}),` là một Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index: string`}),` — Khóa thuộc tính mô hình (ví dụ: `,c.jsx(t.code,{children:`'value'`}),`, `,c.jsx(t.code,{children:`'open'`}),`, `,c.jsx(t.code,{children:`'user-name'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`emits?: (...args: never[]) => unknown`}),` — Hàm phát sự kiện tùy chọn của thành phần Vue (`,c.jsx(t.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`syncValue?: RefType<Value> | Readonly<Ref<Value>>`}),` — Tham chiếu phản hồi tùy chọn (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, hoặc `,c.jsx(t.code,{children:`Readonly<Ref>`}),`) để theo dõi và đồng bộ hóa.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ModelInclude<Value>`}),` — Thực thể trợ giúp đồng bộ hóa mô hình đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ModelInclude } from '@dxtmisha/constructor'

const open = ref(false)
const model = new ModelInclude<boolean>('open', emits, open)
`})}),`
`,c.jsx(t.h3,{id:`trạng-thái-và-liên-kết`,children:`Trạng thái và liên kết`}),`
`,c.jsx(t.h4,{id:`isvalue`,children:c.jsx(t.code,{children:`isValue`})}),`
`,c.jsxs(t.p,{children:[`Vị từ kiểm tra kiểu (type guard) xác định xem `,c.jsx(t.code,{children:`syncValue`}),` có phải là Vue `,c.jsx(t.code,{children:`Ref`}),` có thể thay đổi hay không (`,c.jsx(t.code,{children:`isRef(this.syncValue) && !isReadonly(this.syncValue)`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this is { syncValue: Ref<Value> }`}),` — `,c.jsx(t.code,{children:`true`}),` nếu có thể ghi an toàn vào `,c.jsx(t.code,{children:`syncValue`}),`; `,c.jsx(t.code,{children:`false`}),` với `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`readonly(ref(...))`}),`, hoặc `,c.jsx(t.code,{children:`computed()`}),` chỉ đọc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (model.isValue()) {
  console.log(model.syncValue.value)
}
`})}),`
`,c.jsx(t.h4,{id:`getbinds`,children:c.jsx(t.code,{children:`getBinds`})}),`
`,c.jsxs(t.p,{children:[`Tạo đối tượng thuộc tính và trình lắng nghe (`,c.jsx(t.code,{children:`model<Name>`}),`, `,c.jsx(t.code,{children:`onUpdate:<name>`}),`, `,c.jsx(t.code,{children:`onUpdate:model<Name>`}),`) để truyền trạng thái `,c.jsx(t.code,{children:`v-model`}),` hai chiều xuống thành phần con.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`ConstrBind`}),` — Đối tượng liên kết khi `,c.jsx(t.code,{children:`isValue()`}),` là `,c.jsx(t.code,{children:`true`}),`; ngược lại là đối tượng rỗng `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const binds = model.getBinds()
// { modelOpen: false, 'onUpdate:open': model.update, 'onUpdate:modelOpen': model.update }
`})}),`
`,c.jsx(t.h3,{id:`đồng-bộ-hóa-và-vòng-đời`,children:`Đồng bộ hóa và vòng đời`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Hàm mũi tên gắn sẵn ngữ cảnh `,c.jsx(t.code,{children:`this`}),`, cập nhật `,c.jsx(t.code,{children:`syncValue.value`}),` khi `,c.jsx(t.code,{children:`isValue()`}),` trả về `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Giá trị mới cần gán cho `,c.jsx(t.code,{children:`Ref`}),` đang đồng bộ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.update(true)
`})}),`
`,c.jsx(t.h4,{id:`emit`,children:c.jsx(t.code,{children:`emit`})}),`
`,c.jsxs(t.p,{children:[`Phát đồng thời hai sự kiện `,c.jsx(t.code,{children:`update:<camelCase>`}),` và `,c.jsx(t.code,{children:`update:model<PascalCase>`}),` khi `,c.jsx(t.code,{children:`emits`}),` là một hàm.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: Value`}),` — Dữ liệu giá trị cần phát kèm sự kiện.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.emit(true)
`})}),`
`,c.jsx(t.h4,{id:`destroy`,children:c.jsx(t.code,{children:`destroy`})}),`
`,c.jsxs(t.p,{children:[`Dừng trình theo dõi phản hồi trên `,c.jsx(t.code,{children:`syncValue`}),` và giải phóng `,c.jsx(t.code,{children:`WatchStopHandle`}),`. An toàn khi gọi nhiều lần.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(t.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ModelInclude`}),` được đăng ký trong các lớp con của `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (như `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`Bars`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`ModalAbstract`}),`, `,c.jsx(t.code,{children:`Pagination`}),`, `,c.jsx(t.code,{children:`Tabs`}),`, `,c.jsx(t.code,{children:`Window`}),`) để bộ theo dõi tự động gắn với `,c.jsx(t.code,{children:`effectScope`}),` của thành phần:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ModelInclude } from '@dxtmisha/constructor'

export class CustomAccordion extends DesignLogicAbstract<...> {
  readonly open = ref(false)

  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    model: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'open',
        this.emits,
        this.open
      ]
    }
  }

  get modelBinds() {
    return this.i('model').getBinds()
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};