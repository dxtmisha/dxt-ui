import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useRouterList - Quản lý danh sách liên kết`}),`
`,c.jsx(n.h1,{id:`userouterlist`,children:c.jsx(n.code,{children:`useRouterList`})}),`
`,c.jsx(n.p,{children:`Quản lý danh sách liên kết cho router. Cho phép tạo menu điều hướng dựa trên danh sách dữ liệu, tự động xử lý trạng thái hoạt động và chuyển đổi.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefType<ConstrBind<T>[] | undefined>`}),` — danh sách các mục điều hướng. Mỗi mục phải chứa `,c.jsx(n.code,{children:`value`}),` và `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: Ref<string> | string`}),` — mục được chọn ban đầu hoặc giá trị của nó. Nếu không được chỉ định, mục đầu tiên trong danh sách sẽ được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasTo?: boolean`}),` — tự động thêm thuộc tính `,c.jsx(n.code,{children:`to`}),` vào các mục danh sách để điều hướng (mặc định là `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
Một đối tượng với các thuộc tính phản ứng và phương thức điều khiển:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ComputedRef<T | undefined>`}),` — Thuộc tính được tính toán trả về đối tượng mục hiện đang hoạt động dựa trên `,c.jsx(n.code,{children:`selected`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected: Ref<string>`}),` — Tham chiếu phản ứng (`,c.jsx(n.code,{children:`ref`}),`) đến giá trị của mục được chọn. Cho phép cả lấy và thiết lập lựa chọn hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label: ComputedRef<NumberOrString>`}),` — Thuộc tính được tính toán trả về nhãn (`,c.jsx(n.code,{children:`label`}),`) của mục hiện được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: ComputedRef<ConstrBind<T>[]>`}),` — Danh sách các mục được tính toán. Nếu `,c.jsx(n.code,{children:`hasTo`}),` là `,c.jsx(n.code,{children:`true`}),`, mỗi mục được tự động bổ sung thuộc tính `,c.jsx(n.code,{children:`to`}),` để tích hợp điều hướng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(name?: string): void`}),` — Phương thức điều hướng lập trình đến một mục theo tên (`,c.jsx(n.code,{children:`value`}),`) của nó. Cập nhật `,c.jsx(n.code,{children:`selected`}),` và thực hiện `,c.jsx(n.code,{children:`router.push`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toMain(): void`}),` — Phương thức điều hướng nhanh đến mục đầu tiên ("mục chính") trong danh sách `,c.jsx(n.code,{children:`list`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};