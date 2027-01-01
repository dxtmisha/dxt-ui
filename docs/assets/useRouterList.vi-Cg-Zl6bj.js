import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Composables/useRouterList - Quản lý danh sách liên kết`}),`
`,c.jsx(t.h1,{id:`userouterlist`,children:c.jsx(t.code,{children:`useRouterList`})}),`
`,c.jsx(t.p,{children:`Quản lý danh sách liên kết cho router. Cho phép tạo menu điều hướng dựa trên danh sách dữ liệu, tự động xử lý trạng thái hoạt động và chuyển đổi.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: RefType<ConstrBind<T>[] | undefined>`}),` — danh sách các mục điều hướng. Mỗi mục phải chứa `,c.jsx(t.code,{children:`value`}),` và `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected?: Ref<string> | string`}),` — mục được chọn ban đầu hoặc giá trị của nó. Nếu không được chỉ định, mục đầu tiên trong danh sách sẽ được chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasTo?: boolean`}),` — tự động thêm thuộc tính `,c.jsx(t.code,{children:`to`}),` vào các mục danh sách để điều hướng (mặc định là `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
Một đối tượng với các thuộc tính phản ứng và phương thức điều khiển:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: ComputedRef<T | undefined>`}),` — Thuộc tính được tính toán trả về đối tượng mục hiện đang hoạt động dựa trên `,c.jsx(t.code,{children:`selected`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected: Ref<string>`}),` — Tham chiếu phản ứng (`,c.jsx(t.code,{children:`ref`}),`) đến giá trị của mục được chọn. Cho phép cả lấy và thiết lập lựa chọn hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label: ComputedRef<NumberOrString>`}),` — Thuộc tính được tính toán trả về nhãn (`,c.jsx(t.code,{children:`label`}),`) của mục hiện được chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: ComputedRef<ConstrBind<T>[]>`}),` — Danh sách các mục được tính toán. Nếu `,c.jsx(t.code,{children:`hasTo`}),` là `,c.jsx(t.code,{children:`true`}),`, mỗi mục được tự động bổ sung thuộc tính `,c.jsx(t.code,{children:`to`}),` để tích hợp điều hướng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(name?: string): void`}),` — Phương thức điều hướng lập trình đến một mục theo tên (`,c.jsx(t.code,{children:`value`}),`) của nó. Cập nhật `,c.jsx(t.code,{children:`selected`}),` và thực hiện `,c.jsx(t.code,{children:`router.push`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toMain(): void`}),` — Phương thức điều hướng nhanh đến mục đầu tiên ("mục chính") trong danh sách `,c.jsx(t.code,{children:`list`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useRouterList } from '@dxtmisha/functional'

const menuItems = ref([
  { value: 'dashboard', label: 'Bảng điều khiển' },
  { value: 'settings', label: 'Cài đặt' }
])

// Khởi tạo với 'dashboard' được chọn và tự động tạo thuộc tính 'to'
const { list, selected, to } = useRouterList(menuItems, 'dashboard', true)

// Danh sách sẽ chứa các đối tượng có trường 'to', ví dụ:
// { value: 'dashboard', label: 'Bảng điều khiển', to: { name: 'dashboard' } }

// Điều hướng bằng lập trình
to('settings')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};