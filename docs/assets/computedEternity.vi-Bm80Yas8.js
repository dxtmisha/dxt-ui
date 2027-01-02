import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/computedEternity - Thuộc tính tính toán vĩnh cửu`}),`
`,c.jsx(t.h1,{id:`computedeternity`,children:c.jsx(t.code,{children:`computedEternity`})}),`
`,c.jsxs(t.p,{children:[`Tạo một thuộc tính tính toán được tính toán theo yêu cầu và được lưu vào bộ nhớ đệm. Giá trị được cập nhật tự động khi các phụ thuộc phản ứng thay đổi, nhưng chỉ khi nó đã được truy cập ít nhất một lần. Watcher chạy trong `,c.jsx(t.code,{children:`EffectScopeGlobal`}),` và vẫn hoạt động trong suốt vòng đời của ứng dụng, phù hợp cho các thuộc tính cần tồn tại trên toàn cầu sau lần truy cập đầu tiên.`]}),`
`,c.jsxs(t.p,{children:[`Khi các lần tính toán bất đồng bộ chồng lấp nhau, chỉ lần tính toán mới nhất có thể cập nhật giá trị; kết quả và lỗi từ các lần tính toán cũ bị bỏ qua. Trong khi chờ lần tính toán mới nhất, giá trị trước đó hoặc `,c.jsx(t.code,{children:`initialState`}),` được giữ nguyên. Khi không có môi trường DOM (SSR), việc tính toán sẽ bị bỏ qua và trả về trạng thái ban đầu.`]}),`
`,c.jsxs(t.p,{children:[`Nếu lần tính toán hiện tại gặp lỗi, giá trị trong bộ nhớ đệm sẽ được đặt lại về `,c.jsx(t.code,{children:`initialState`}),` và lỗi được báo cáo qua `,c.jsx(t.code,{children:`ErrorCenter`}),` (nhóm `,c.jsx(t.code,{children:`functional`}),`, mã `,c.jsx(t.code,{children:`computed-eternity`}),`). Việc gán giá trị cho ref trả về cũng báo cáo lỗi chỉ đọc qua `,c.jsx(t.code,{children:`ErrorCenter`}),`. Các phụ thuộc phản ứng phải được truy cập trước câu lệnh `,c.jsx(t.code,{children:`await`}),` đầu tiên.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Các tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: (() => Promise<T> | T) | Promise<T> | T`}),` — Hàm tính toán đồng bộ hoặc bất đồng bộ, promise, hoặc giá trị trực tiếp; các phụ thuộc phản ứng được theo dõi trước câu lệnh `,c.jsx(t.code,{children:`await`}),` đầu tiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initialState?: (() => I) | I`}),` — Giá trị được lưu trong bộ nhớ đệm ban đầu hoặc hàm khởi tạo được thực thi ngay khi tạo ref.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Ref<ComputedEternityValue<T, I>>`}),` — Một custom ref phản ứng chứa giá trị ban đầu hoặc kết quả giải quyết mới nhất của getter.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedEternity } from '@dxtmisha/functional'

// Trạng thái ban đầu
const status = computedEternity(async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 'online'
}, 'offline')
// status.value là 'offline' cho đến khi getter được giải quyết

// Getter bất đồng bộ - sẽ chỉ được gọi khi 'data.value' được truy cập lần đầu tiên
const data = computedEternity(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Phụ thuộc phản ứng với giá trị ban đầu
const count = ref(1)
const double = computedEternity(() => count.value * 2, 0)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};