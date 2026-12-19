import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Functions/watchEffectAsync - Bộ theo dõi phản ứng bất đồng bộ với kiểm tra tính hợp lệ`}),`
`,c.jsx(n.h1,{id:`watcheffectasync`,children:c.jsx(n.code,{children:`watchEffectAsync`})}),`
`,c.jsxs(n.p,{children:[`Phiên bản nâng cao bất đồng bộ của `,c.jsx(n.code,{children:`watchEffect`}),` từ Vue 3, cung cấp hàm kiểm tra tính hợp lệ `,c.jsx(n.code,{children:`isCurrent`}),` làm đối số đầu tiên của callback hiệu ứng.`]}),`
`,c.jsxs(n.p,{children:[`Tự động quản lý vòng đời của mỗi lần đánh giá bộ theo dõi thông qua cơ chế `,c.jsx(n.code,{children:`onCleanup`}),` tích hợp: khi hiệu ứng kích hoạt lại, bộ theo dõi dừng lại hoặc `,c.jsx(n.code,{children:`effectScope`}),` bị hủy, `,c.jsx(n.code,{children:`isCurrent()`}),` sẽ trả về `,c.jsx(n.code,{children:`false`}),`. Điều này ngăn chặn tình trạng tranh chấp (race conditions) trong các thao tác bất đồng bộ mà không cần phải quản lý cờ hủy hoặc đăng ký `,c.jsx(n.code,{children:`onCleanup`}),` thủ công.`]}),`
`,c.jsx(n.p,{children:`Trong môi trường SSR, việc thực thi hiệu ứng sẽ tự động bị bỏ qua và trả về một trình xử lý dừng không hoạt động để ngăn ngừa rò rỉ bộ nhớ bất đồng bộ ở chế độ nền.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`effect: (isCurrent: () => boolean, onCleanup: (cleanupFunction: () => void) => void) => Promise<void>`}),` — Hàm hiệu ứng nhận kiểm tra `,c.jsx(n.code,{children:`isCurrent`}),` và hàm đăng ký dọn dẹp `,c.jsx(n.code,{children:`onCleanup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: WatchEffectOptions`}),` — Các tùy chọn cấu hình bộ theo dõi Vue.js (`,c.jsx(n.code,{children:`flush`}),`, `,c.jsx(n.code,{children:`onTrack`}),`, `,c.jsx(n.code,{children:`onTrigger`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`WatchStopHandle`}),` — Hàm để dừng hiệu ứng phản ứng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { watchEffectAsync } from '@dxtmisha/functional'
import { ref } from 'vue'

const query = ref('')
const results = ref<string[]>([])

// Thao tác bất đồng bộ được bảo vệ khỏi kết quả cũ
watchEffectAsync(async (isCurrent) => {
  const currentQuery = query.value
  const response = await fetch(\`/api/search?q=\${currentQuery}\`)
  const data = await response.json()

  // Kiểm tra xem lần thực thi này có còn hợp lệ không
  if (isCurrent()) {
    results.value = data
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};