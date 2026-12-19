import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/computedEternity - Thuộc tính tính toán vĩnh cửu`}),`
`,c.jsx(n.h1,{id:`computedeternity`,children:c.jsx(n.code,{children:`computedEternity`})}),`
`,c.jsxs(n.p,{children:[`Tạo một thuộc tính tính toán được tính toán theo yêu cầu và được lưu vào bộ nhớ đệm. Giá trị được cập nhật tự động khi các phụ thuộc phản ứng thay đổi, nhưng chỉ khi nó đã được truy cập ít nhất một lần. Watcher chạy trong `,c.jsx(n.code,{children:`EffectScopeGlobal`}),` và vẫn hoạt động trong suốt vòng đời của ứng dụng, phù hợp cho các thuộc tính cần tồn tại trên toàn cầu sau lần truy cập đầu tiên.`]}),`
`,c.jsxs(n.p,{children:[`Khi các lần tính toán bất đồng bộ chồng lấp nhau, chỉ lần tính toán mới nhất có thể cập nhật giá trị; kết quả và lỗi từ các lần tính toán cũ bị bỏ qua. Trong khi chờ lần tính toán mới nhất, giá trị trước đó hoặc `,c.jsx(n.code,{children:`initialState`}),` được giữ nguyên. Khi không có môi trường DOM (SSR), việc tính toán sẽ bị bỏ qua và trả về trạng thái ban đầu.`]}),`
`,c.jsxs(n.p,{children:[`Nếu lần tính toán hiện tại gặp lỗi, giá trị trong bộ nhớ đệm sẽ được đặt lại về `,c.jsx(n.code,{children:`initialState`}),` và lỗi được báo cáo qua `,c.jsx(n.code,{children:`ErrorCenter`}),` (nhóm `,c.jsx(n.code,{children:`functional`}),`, mã `,c.jsx(n.code,{children:`computed-eternity`}),`). Việc gán giá trị cho ref trả về cũng báo cáo lỗi chỉ đọc qua `,c.jsx(n.code,{children:`ErrorCenter`}),`. Các phụ thuộc phản ứng phải được truy cập trước câu lệnh `,c.jsx(n.code,{children:`await`}),` đầu tiên.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Các tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: (() => Promise<T> | T) | Promise<T> | T`}),` — Hàm tính toán đồng bộ hoặc bất đồng bộ, promise, hoặc giá trị trực tiếp; các phụ thuộc phản ứng được theo dõi trước câu lệnh `,c.jsx(n.code,{children:`await`}),` đầu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initialState?: (() => I) | I`}),` — Giá trị được lưu trong bộ nhớ đệm ban đầu hoặc hàm khởi tạo được thực thi ngay khi tạo ref.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Ref<ComputedEternityValue<T, I>>`}),` — Một custom ref phản ứng chứa giá trị ban đầu hoặc kết quả giải quyết mới nhất của getter.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};