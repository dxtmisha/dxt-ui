import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/computedAsync - Thuộc tính computed bất đồng bộ`}),`
`,c.jsx(n.h1,{id:`computedasync`,children:c.jsx(n.code,{children:`computedAsync`})}),`
`,c.jsxs(n.p,{children:[`Tạo một thuộc tính computed có thể xử lý các getter bất đồng bộ. Khác với `,c.jsx(n.code,{children:`computed`}),` thông thường của Vue, `,c.jsx(n.code,{children:`computedAsync`}),` cho phép truyền vào hàm bất đồng bộ, hàm đồng bộ, hoặc giá trị trực tiếp — kết quả sẽ tự động được giải quyết và trở thành một computed ref phản ứng. Khởi tạo ở chế độ lazy (lười biếng) và chỉ xảy ra khi truy cập thuộc tính lần đầu tiên.`]}),`
`,c.jsxs(n.p,{children:[`Chỉ lần tính toán hiện tại được cập nhật kết quả; kết quả và lỗi đến muộn từ các lần trước bị bỏ qua. Watcher thuộc về phạm vi hiệu ứng nơi thuộc tính được tạo, kể cả khi lần đọc đầu tiên xảy ra sau đó. Khi phạm vi dừng, các kết quả đang chờ không còn được áp dụng. Trên máy chủ, chỉ trả về `,c.jsx(n.code,{children:`initialState`}),` mà không thực thi getter.`]}),`
`,c.jsxs(n.p,{children:[`Giá trị giải quyết khớp với đối số `,c.jsx(n.code,{children:`ignore`}),` (mặc định là `,c.jsx(n.code,{children:`undefined`}),`) sẽ bị bỏ qua và không ghi đè dữ liệu trước đó. Lỗi từ getter hiện tại sẽ xóa dữ liệu và được chuyển tới `,c.jsx(n.code,{children:`ErrorCenter`}),` với nhóm `,c.jsx(n.code,{children:`functional`}),` và mã `,c.jsx(n.code,{children:`computed-async`}),`. Các phụ thuộc phản ứng (reactive dependencies) phải được đọc trước câu lệnh `,c.jsx(n.code,{children:`await`}),` đầu tiên, vì các phụ thuộc được truy cập sau khi tạm dừng bất đồng bộ sẽ không được theo dõi bởi watcher.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: (() => Promise<R> | R) | Promise<R> | R`}),` — Hàm bất đồng bộ, hàm đồng bộ, promise hoặc giá trị trực tiếp dùng để tính toán kết quả.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initialState?: (() => I) | I`}),` — Giá trị ban đầu hoặc hàm được gọi một lần khi tạo thuộc tính (hỗ trợ kiểu dữ liệu riêng biệt `,c.jsx(n.code,{children:`I`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ignore?: R`}),` — Giá trị cần loại trừ khỏi kết quả (mặc định là `,c.jsx(n.code,{children:`undefined`}),`, giữ lại dữ liệu trước đó).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`debugOptions?: DebuggerOptions`}),` — Tùy chọn dùng để gỡ lỗi các phép tính phản ứng, được hỗ trợ bởi Vue.js.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ComputedRef<R | I | undefined>`}),` — Một computed ref phản ứng chứa kết quả đã được giải quyết từ getter.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedAsync } from '@dxtmisha/functional'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};