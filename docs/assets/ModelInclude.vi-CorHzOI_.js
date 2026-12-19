import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/ModelInclude - Trợ giúp đồng bộ hóa v-model hai chiều`}),`
`,c.jsx(n.h1,{id:`lớp-modelinclude`,children:`Lớp ModelInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`ModelInclude<Value = string>`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` cung cấp cơ chế đồng bộ hóa `,c.jsx(n.code,{children:`v-model`}),` hai chiều theo phản hồi, phát sự kiện cập nhật (`,c.jsx(n.code,{children:`update:<name>`}),` và `,c.jsx(n.code,{children:`update:model<Name>`}),`) và tạo đối tượng liên kết (bindings) cho các lớp khởi tạo thành phần.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quy ước phát sự kiện kép`}),` — chuẩn hóa khóa chỉ mục mô hình một lần duy nhất trong hàm khởi tạo và phát đồng thời cả `,c.jsx(n.code,{children:`update:<camelCase>`}),` lẫn `,c.jsx(n.code,{children:`update:model<PascalCase>`}),` để tương thích hoàn toàn với `,c.jsx(n.code,{children:`v-model:<name>`}),` và `,c.jsx(n.code,{children:`v-model:model<Name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Phân biệt `,c.jsx(n.code,{children:`Ref`}),` có thể ghi và chỉ đọc (`,c.jsx(n.code,{children:`readonly`}),`)`]}),` — sử dụng `,c.jsx(n.code,{children:`isRef`}),` và `,c.jsx(n.code,{children:`isReadonly`}),` trong `,c.jsx(n.code,{children:`isValue()`}),` để chỉ cho phép ghi và tạo bindings `,c.jsx(n.code,{children:`v-model`}),` trên `,c.jsx(n.code,{children:`Ref`}),` hoặc `,c.jsx(n.code,{children:`ComputedRef`}),` có setter, trong khi vẫn theo dõi được thay đổi từ `,c.jsx(n.code,{children:`readonly(ref(...))`}),` và `,c.jsx(n.code,{children:`computed()`}),` chỉ đọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình xử lý gắn ngữ cảnh ổn định`}),` — khai báo `,c.jsx(n.code,{children:`update`}),` dưới dạng thuộc tính hàm mũi tên `,c.jsx(n.code,{children:`readonly`}),` giúp giữ nguyên ngữ cảnh `,c.jsx(n.code,{children:`this`}),` và độ ổn định tham chiếu khi truyền `,c.jsx(n.code,{children:`getBinds()`}),` vào VNode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp tài nguyên an toàn`}),` — tự động hủy trình theo dõi khi `,c.jsx(n.code,{children:`effectScope()`}),` / `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` kết thúc, đồng thời cung cấp phương thức `,c.jsx(n.code,{children:`destroy()`}),` an toàn khi gọi lặp lại cho trường hợp khởi tạo độc lập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đẳng cấu SSR`}),` — đăng ký `,c.jsx(n.code,{children:`watch`}),` không kèm `,c.jsx(n.code,{children:`{ immediate: true }`}),` và không gọi bất kỳ API trình duyệt nào trong quá trình kết xuất phía máy chủ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo đồng bộ hóa mô hình cho khóa chỉ mục đã cho, tính trước tên thuộc tính và sự kiện dạng `,c.jsx(n.code,{children:`camelCase`}),`, đồng thời đăng ký bộ theo dõi phản hồi khi `,c.jsx(n.code,{children:`syncValue`}),` là một Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Khóa thuộc tính mô hình (ví dụ: `,c.jsx(n.code,{children:`'value'`}),`, `,c.jsx(n.code,{children:`'open'`}),`, `,c.jsx(n.code,{children:`'user-name'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`emits?: (...args: never[]) => unknown`}),` — Hàm phát sự kiện tùy chọn của thành phần Vue (`,c.jsx(n.code,{children:`ConstrEmit<...>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`syncValue?: RefType<Value> | Readonly<Ref<Value>>`}),` — Tham chiếu phản hồi tùy chọn (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, hoặc `,c.jsx(n.code,{children:`Readonly<Ref>`}),`) để theo dõi và đồng bộ hóa.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ModelInclude<Value>`}),` — Thực thể trợ giúp đồng bộ hóa mô hình đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ModelInclude } from '@dxtmisha/constructor'

const open = ref(false)
const model = new ModelInclude<boolean>('open', emits, open)
`})}),`
`,c.jsx(n.h3,{id:`trạng-thái-và-liên-kết`,children:`Trạng thái và liên kết`}),`
`,c.jsx(n.h4,{id:`isvalue`,children:c.jsx(n.code,{children:`isValue`})}),`
`,c.jsxs(n.p,{children:[`Vị từ kiểm tra kiểu (type guard) xác định xem `,c.jsx(n.code,{children:`syncValue`}),` có phải là Vue `,c.jsx(n.code,{children:`Ref`}),` có thể thay đổi hay không (`,c.jsx(n.code,{children:`isRef(this.syncValue) && !isReadonly(this.syncValue)`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this is { syncValue: Ref<Value> }`}),` — `,c.jsx(n.code,{children:`true`}),` nếu có thể ghi an toàn vào `,c.jsx(n.code,{children:`syncValue`}),`; `,c.jsx(n.code,{children:`false`}),` với `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`readonly(ref(...))`}),`, hoặc `,c.jsx(n.code,{children:`computed()`}),` chỉ đọc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (model.isValue()) {
  console.log(model.syncValue.value)
}
`})}),`
`,c.jsx(n.h4,{id:`getbinds`,children:c.jsx(n.code,{children:`getBinds`})}),`
`,c.jsxs(n.p,{children:[`Tạo đối tượng thuộc tính và trình lắng nghe (`,c.jsx(n.code,{children:`model<Name>`}),`, `,c.jsx(n.code,{children:`onUpdate:<name>`}),`, `,c.jsx(n.code,{children:`onUpdate:model<Name>`}),`) để truyền trạng thái `,c.jsx(n.code,{children:`v-model`}),` hai chiều xuống thành phần con.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ConstrBind`}),` — Đối tượng liên kết khi `,c.jsx(n.code,{children:`isValue()`}),` là `,c.jsx(n.code,{children:`true`}),`; ngược lại là đối tượng rỗng `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const binds = model.getBinds()
// { modelOpen: false, 'onUpdate:open': model.update, 'onUpdate:modelOpen': model.update }
`})}),`
`,c.jsx(n.h3,{id:`đồng-bộ-hóa-và-vòng-đời`,children:`Đồng bộ hóa và vòng đời`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Hàm mũi tên gắn sẵn ngữ cảnh `,c.jsx(n.code,{children:`this`}),`, cập nhật `,c.jsx(n.code,{children:`syncValue.value`}),` khi `,c.jsx(n.code,{children:`isValue()`}),` trả về `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Giá trị mới cần gán cho `,c.jsx(n.code,{children:`Ref`}),` đang đồng bộ.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.update(true)
`})}),`
`,c.jsx(n.h4,{id:`emit`,children:c.jsx(n.code,{children:`emit`})}),`
`,c.jsxs(n.p,{children:[`Phát đồng thời hai sự kiện `,c.jsx(n.code,{children:`update:<camelCase>`}),` và `,c.jsx(n.code,{children:`update:model<PascalCase>`}),` khi `,c.jsx(n.code,{children:`emits`}),` là một hàm.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: Value`}),` — Dữ liệu giá trị cần phát kèm sự kiện.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.emit(true)
`})}),`
`,c.jsx(n.h4,{id:`destroy`,children:c.jsx(n.code,{children:`destroy`})}),`
`,c.jsxs(n.p,{children:[`Dừng trình theo dõi phản hồi trên `,c.jsx(n.code,{children:`syncValue`}),` và giải phóng `,c.jsx(n.code,{children:`WatchStopHandle`}),`. An toàn khi gọi nhiều lần.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`model.destroy()
`})}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ModelInclude`}),` được đăng ký trong các lớp con của `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (như `,c.jsx(n.code,{children:`Accordion`}),`, `,c.jsx(n.code,{children:`Bars`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`ModalAbstract`}),`, `,c.jsx(n.code,{children:`Pagination`}),`, `,c.jsx(n.code,{children:`Tabs`}),`, `,c.jsx(n.code,{children:`Window`}),`) để bộ theo dõi tự động gắn với `,c.jsx(n.code,{children:`effectScope`}),` của thành phần:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};