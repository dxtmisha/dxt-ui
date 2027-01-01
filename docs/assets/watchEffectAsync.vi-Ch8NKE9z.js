import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional/Functions/watchEffectAsync - Bộ theo dõi phản ứng bất đồng bộ với kiểm tra tính hợp lệ`}),`
`,c.jsx(t.h1,{id:`watcheffectasync`,children:c.jsx(t.code,{children:`watchEffectAsync`})}),`
`,c.jsxs(t.p,{children:[`Phiên bản nâng cao bất đồng bộ của `,c.jsx(t.code,{children:`watchEffect`}),` từ Vue 3, cung cấp hàm kiểm tra tính hợp lệ `,c.jsx(t.code,{children:`isCurrent`}),` làm đối số đầu tiên của callback hiệu ứng.`]}),`
`,c.jsxs(t.p,{children:[`Tự động quản lý vòng đời của mỗi lần đánh giá bộ theo dõi thông qua cơ chế `,c.jsx(t.code,{children:`onCleanup`}),` tích hợp: khi hiệu ứng kích hoạt lại, bộ theo dõi dừng lại hoặc `,c.jsx(t.code,{children:`effectScope`}),` bị hủy, `,c.jsx(t.code,{children:`isCurrent()`}),` sẽ trả về `,c.jsx(t.code,{children:`false`}),`. Điều này ngăn chặn tình trạng tranh chấp (race conditions) trong các thao tác bất đồng bộ mà không cần phải quản lý cờ hủy hoặc đăng ký `,c.jsx(t.code,{children:`onCleanup`}),` thủ công.`]}),`
`,c.jsx(t.p,{children:`Trong môi trường SSR, việc thực thi hiệu ứng sẽ tự động bị bỏ qua và trả về một trình xử lý dừng không hoạt động để ngăn ngừa rò rỉ bộ nhớ bất đồng bộ ở chế độ nền.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`effect: (isCurrent: () => boolean, onCleanup: (cleanupFunction: () => void) => void) => Promise<void>`}),` — Hàm hiệu ứng nhận kiểm tra `,c.jsx(t.code,{children:`isCurrent`}),` và hàm đăng ký dọn dẹp `,c.jsx(t.code,{children:`onCleanup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: WatchEffectOptions`}),` — Các tùy chọn cấu hình bộ theo dõi Vue.js (`,c.jsx(t.code,{children:`flush`}),`, `,c.jsx(t.code,{children:`onTrack`}),`, `,c.jsx(t.code,{children:`onTrigger`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`WatchStopHandle`}),` — Hàm để dừng hiệu ứng phản ứng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { watchEffectAsync } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};