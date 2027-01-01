import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Functions/linkAbortSignals - Liên kết AbortSignal với AbortController`}),`
`,c.jsx(t.h1,{id:`linkabortsignals`,children:c.jsx(t.code,{children:`linkAbortSignals`})}),`
`,c.jsxs(t.p,{children:[`Liên kết một hoặc nhiều đối tượng `,c.jsx(t.code,{children:`AbortSignal`}),` tùy chọn với một `,c.jsx(t.code,{children:`AbortController`}),` đích để khi bất kỳ tín hiệu nguồn nào bị hủy, bộ điều khiển đích lập tức bị hủy cùng chính xác `,c.jsx(t.code,{children:`reason`}),` đó. Trả về cả `,c.jsx(t.code,{children:`controller`}),` và hàm `,c.jsx(t.code,{children:`cleanup()`}),` lũy đẳng giúp gỡ bỏ trình lắng nghe và ngăn chặn rò rỉ bộ nhớ.`]}),`
`,c.jsx(t.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Trả về ngay lập tức với `,c.jsx(t.code,{children:`cleanup()`}),` rỗng nếu `,c.jsx(t.code,{children:`controller`}),` đích đã bị hủy sẵn hoặc danh sách đầu vào rỗng.`]}),`
`,c.jsxs(t.li,{children:[`Tự động bỏ qua `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, tham chiếu trùng chính nó (`,c.jsx(t.code,{children:`signal === controller.signal`}),`), và khử trùng lặp các tín hiệu theo độ phức tạp `,c.jsx(t.code,{children:`O(n)`}),` bằng `,c.jsx(t.code,{children:`Set`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Kiểm tra trạng thái đã hủy của tất cả tín hiệu nguồn `,c.jsx(t.strong,{children:`trước khi`}),` đăng ký bất kỳ trình lắng nghe nào: nếu có tín hiệu đã bị hủy trước, lập tức gọi `,c.jsx(t.code,{children:`controller.abort(signal.reason)`}),` với lý do của tín hiệu bị hủy đầu tiên mà không gắn thêm trình lắng nghe nào.`]}),`
`,c.jsxs(t.li,{children:[`Đăng ký lắng nghe sự kiện `,c.jsx(t.code,{children:`abort`}),` trên từng tín hiệu duy nhất đang hoạt động với `,c.jsx(t.code,{children:`{ once: true }`}),`. Ngay khi một tín hiệu nguồn bị hủy, tự động gỡ bỏ toàn bộ trình lắng nghe anh em trước rồi chuyển tiếp `,c.jsx(t.code,{children:`signal.reason`}),` (bao gồm cả giá trị falsy như `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, hoặc `,c.jsx(t.code,{children:`null`}),`) tới `,c.jsx(t.code,{children:`controller.abort()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Gọi `,c.jsx(t.code,{children:`cleanup()`}),` sẽ gỡ bỏ tất cả trình lắng nghe `,c.jsx(t.code,{children:`abort`}),` còn lại và xóa sạch tham chiếu nội bộ, đảm bảo việc gọi lặp lại hoàn toàn an toàn.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined>`}),` — Danh sách tín hiệu hủy nguồn cần theo dõi. `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, tín hiệu trùng lặp và chính `,c.jsx(t.code,{children:`controller.signal`}),` được bỏ qua an toàn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — `,c.jsx(t.code,{children:`AbortController`}),` có sẵn tùy chọn để liên kết vào (mặc định: `,c.jsx(t.code,{children:`new AbortController()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Trả về (`,c.jsx(t.code,{children:`AiLinkedAbortController`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: AbortController`}),` — Bộ điều khiển hủy đích sẽ kích hoạt bất cứ khi nào có tín hiệu nguồn liên kết bị hủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Hàm lũy đẳng gỡ bỏ toàn bộ trình lắng nghe sự kiện `,c.jsx(t.code,{children:`abort`}),` đã đăng ký khỏi các tín hiệu nguồn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { linkAbortSignals } from '@dxtmisha/ai'

// Liên kết nhiều tín hiệu tùy chọn vào một AbortController mới kèm dọn dẹp an toàn
const requestController = new AbortController()
const timeoutSignal = AbortSignal.timeout(5000)

const { controller, cleanup } = linkAbortSignals([
  requestController.signal,
  timeoutSignal,
  undefined
])

try {
  await fetch('/api/generate', { signal: controller.signal })
} finally {
  cleanup()
}

// Liên kết vào một AbortController có sẵn
const sharedController = new AbortController()
const linked = linkAbortSignals([requestController.signal], sharedController)

requestController.abort(new Error('Người dùng đã hủy'))
// sharedController.signal.aborted === true
// sharedController.signal.reason.message === 'Người dùng đã hủy'

linked.cleanup()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};