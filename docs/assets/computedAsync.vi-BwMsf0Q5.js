import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/computedAsync - Thuộc tính computed bất đồng bộ`}),`
`,c.jsx(t.h1,{id:`computedasync`,children:c.jsx(t.code,{children:`computedAsync`})}),`
`,c.jsxs(t.p,{children:[`Tạo một thuộc tính computed có thể xử lý các getter bất đồng bộ. Khác với `,c.jsx(t.code,{children:`computed`}),` thông thường của Vue, `,c.jsx(t.code,{children:`computedAsync`}),` cho phép truyền vào hàm bất đồng bộ, hàm đồng bộ, hoặc giá trị trực tiếp — kết quả sẽ tự động được giải quyết và trở thành một computed ref phản ứng. Khởi tạo ở chế độ lazy (lười biếng) và chỉ xảy ra khi truy cập thuộc tính lần đầu tiên.`]}),`
`,c.jsxs(t.p,{children:[`Chỉ lần tính toán hiện tại được cập nhật kết quả; kết quả và lỗi đến muộn từ các lần trước bị bỏ qua. Watcher thuộc về phạm vi hiệu ứng nơi thuộc tính được tạo, kể cả khi lần đọc đầu tiên xảy ra sau đó. Khi phạm vi dừng, các kết quả đang chờ không còn được áp dụng. Trên máy chủ, chỉ trả về `,c.jsx(t.code,{children:`initialState`}),` mà không thực thi getter.`]}),`
`,c.jsxs(t.p,{children:[`Giá trị giải quyết khớp với đối số `,c.jsx(t.code,{children:`ignore`}),` (mặc định là `,c.jsx(t.code,{children:`undefined`}),`) sẽ bị bỏ qua và không ghi đè dữ liệu trước đó. Lỗi từ getter hiện tại sẽ xóa dữ liệu và được chuyển tới `,c.jsx(t.code,{children:`ErrorCenter`}),` với nhóm `,c.jsx(t.code,{children:`functional`}),` và mã `,c.jsx(t.code,{children:`computed-async`}),`. Các phụ thuộc phản ứng (reactive dependencies) phải được đọc trước câu lệnh `,c.jsx(t.code,{children:`await`}),` đầu tiên, vì các phụ thuộc được truy cập sau khi tạm dừng bất đồng bộ sẽ không được theo dõi bởi watcher.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: (() => Promise<R> | R) | Promise<R> | R`}),` — Hàm bất đồng bộ, hàm đồng bộ, promise hoặc giá trị trực tiếp dùng để tính toán kết quả.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initialState?: (() => I) | I`}),` — Giá trị ban đầu hoặc hàm được gọi một lần khi tạo thuộc tính (hỗ trợ kiểu dữ liệu riêng biệt `,c.jsx(t.code,{children:`I`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ignore?: R`}),` — Giá trị cần loại trừ khỏi kết quả (mặc định là `,c.jsx(t.code,{children:`undefined`}),`, giữ lại dữ liệu trước đó).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`debugOptions?: DebuggerOptions`}),` — Tùy chọn dùng để gỡ lỗi các phép tính phản ứng, được hỗ trợ bởi Vue.js.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ComputedRef<R | I | undefined>`}),` — Một computed ref phản ứng chứa kết quả đã được giải quyết từ getter.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedAsync } from '@dxtmisha/functional'

// Trạng thái ban đầu
const status = computedAsync(async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 'online'
}, 'offline')
// status.value là 'offline' ngay lập tức, và 'online' sau 1 giây

// Getter bất đồng bộ
const data = computedAsync(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Getter đồng bộ
const label = computedAsync(() => 'Hello, World!')

// Giá trị trực tiếp
const count = computedAsync(42)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};