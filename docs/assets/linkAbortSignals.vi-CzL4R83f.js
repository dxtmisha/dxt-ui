import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Functions/linkAbortSignals - Liên kết AbortSignal với AbortController`}),`
`,c.jsx(n.h1,{id:`linkabortsignals`,children:c.jsx(n.code,{children:`linkAbortSignals`})}),`
`,c.jsxs(n.p,{children:[`Liên kết một hoặc nhiều đối tượng `,c.jsx(n.code,{children:`AbortSignal`}),` tùy chọn với một `,c.jsx(n.code,{children:`AbortController`}),` đích để khi bất kỳ tín hiệu nguồn nào bị hủy, bộ điều khiển đích lập tức bị hủy cùng chính xác `,c.jsx(n.code,{children:`reason`}),` đó. Trả về cả `,c.jsx(n.code,{children:`controller`}),` và hàm `,c.jsx(n.code,{children:`cleanup()`}),` lũy đẳng giúp gỡ bỏ trình lắng nghe và ngăn chặn rò rỉ bộ nhớ.`]}),`
`,c.jsx(n.h2,{id:`cách-thức-hoạt-động`,children:`Cách thức hoạt động`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Trả về ngay lập tức với `,c.jsx(n.code,{children:`cleanup()`}),` rỗng nếu `,c.jsx(n.code,{children:`controller`}),` đích đã bị hủy sẵn hoặc danh sách đầu vào rỗng.`]}),`
`,c.jsxs(n.li,{children:[`Tự động bỏ qua `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, tham chiếu trùng chính nó (`,c.jsx(n.code,{children:`signal === controller.signal`}),`), và khử trùng lặp các tín hiệu theo độ phức tạp `,c.jsx(n.code,{children:`O(n)`}),` bằng `,c.jsx(n.code,{children:`Set`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Kiểm tra trạng thái đã hủy của tất cả tín hiệu nguồn `,c.jsx(n.strong,{children:`trước khi`}),` đăng ký bất kỳ trình lắng nghe nào: nếu có tín hiệu đã bị hủy trước, lập tức gọi `,c.jsx(n.code,{children:`controller.abort(signal.reason)`}),` với lý do của tín hiệu bị hủy đầu tiên mà không gắn thêm trình lắng nghe nào.`]}),`
`,c.jsxs(n.li,{children:[`Đăng ký lắng nghe sự kiện `,c.jsx(n.code,{children:`abort`}),` trên từng tín hiệu duy nhất đang hoạt động với `,c.jsx(n.code,{children:`{ once: true }`}),`. Ngay khi một tín hiệu nguồn bị hủy, tự động gỡ bỏ toàn bộ trình lắng nghe anh em trước rồi chuyển tiếp `,c.jsx(n.code,{children:`signal.reason`}),` (bao gồm cả giá trị falsy như `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, hoặc `,c.jsx(n.code,{children:`null`}),`) tới `,c.jsx(n.code,{children:`controller.abort()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Gọi `,c.jsx(n.code,{children:`cleanup()`}),` sẽ gỡ bỏ tất cả trình lắng nghe `,c.jsx(n.code,{children:`abort`}),` còn lại và xóa sạch tham chiếu nội bộ, đảm bảo việc gọi lặp lại hoàn toàn an toàn.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined>`}),` — Danh sách tín hiệu hủy nguồn cần theo dõi. `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, tín hiệu trùng lặp và chính `,c.jsx(n.code,{children:`controller.signal`}),` được bỏ qua an toàn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — `,c.jsx(n.code,{children:`AbortController`}),` có sẵn tùy chọn để liên kết vào (mặc định: `,c.jsx(n.code,{children:`new AbortController()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Trả về (`,c.jsx(n.code,{children:`AiLinkedAbortController`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: AbortController`}),` — Bộ điều khiển hủy đích sẽ kích hoạt bất cứ khi nào có tín hiệu nguồn liên kết bị hủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Hàm lũy đẳng gỡ bỏ toàn bộ trình lắng nghe sự kiện `,c.jsx(n.code,{children:`abort`}),` đã đăng ký khỏi các tín hiệu nguồn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { linkAbortSignals } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};