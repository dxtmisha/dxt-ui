import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiChatLifecycle - Trình quản lý vòng đời lượt trò chuyện`}),`
`,c.jsx(t.h1,{id:`lớp-aichatlifecycle`,children:`Lớp AiChatLifecycle`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiChatLifecycle`}),` quản lý trạng thái vòng đời tạo phản hồi cho `,c.jsx(t.code,{children:`AiChat`}),`, bao gồm theo dõi trạng thái lượt (`,c.jsx(t.code,{children:`status`}),`), kiểm soát đồng thời cho các yêu cầu chồng chéo (`,c.jsx(t.code,{children:`concurrency`}),`), đặt chỗ slot đồng bộ, hàng đợi promise tuần tự theo thứ tự FIFO và điều phối tập trung các `,c.jsx(t.code,{children:`AbortController`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chính sách đồng thời không xung đột`}),` — áp dụng đồng bộ các chính sách `,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` và `,c.jsx(t.code,{children:`'allow'`}),` ngay tại thời điểm lấy slot (`,c.jsx(t.code,{children:`activeSlots`}),` và `,c.jsx(t.code,{children:`pendingSlotControllers`}),`), loại bỏ race condition trong cùng một microtask tick.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điều phối hủy thống nhất`}),` — theo dõi cả bộ điều khiển yêu cầu đang hoạt động và bộ điều khiển slot đang chờ, hủy an toàn tất cả thông qua duyệt bản sao (snapshot) trong `,c.jsx(t.code,{children:`abort()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết tín hiệu hủy không rò rỉ bộ nhớ`}),` — ủy quyền ghép tín hiệu cho `,c.jsx(t.code,{children:`linkAbortSignals()`}),` trong `,c.jsx(t.code,{children:`createAbortContext()`}),` và cung cấp callback `,c.jsx(t.code,{children:`cleanup()`}),` bất biến để gỡ bỏ listener và giải phóng tham chiếu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loại bỏ trùng lặp trạng thái & gọi nối tiếp`}),` — chỉ gọi `,c.jsx(t.code,{children:`onStatusChange`}),` khi `,c.jsx(t.code,{children:`status`}),` thực sự thay đổi sang giá trị mới; các setter và `,c.jsx(t.code,{children:`abort()`}),` trả về `,c.jsx(t.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly thực thể an toàn SSR`}),` — chỉ sử dụng `,c.jsx(t.code,{children:`AbortController`}),` chuẩn của Web/Node và trạng thái riêng của từng thực thể, không phụ thuộc DOM hay biến toàn cục dùng chung.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiChatLifecycle(concurrency?: AiChatConcurrency)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`concurrency: AiChatConcurrency = 'reject'`}),` — chính sách đồng thời ban đầu kiểm soát các lượt trò chuyện chồng chéo (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` hoặc `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`trạng-thái--cấu-hình`,children:`Trạng thái & Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGenerating(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi có ít nhất một bộ điều khiển yêu cầu đang hoạt động được đăng ký qua `,c.jsx(t.code,{children:`createAbortContext()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Trả về chính sách đồng thời hiện hành cho các lượt trò chuyện chồng chéo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): AiChatStatus`}),` — Trả về trạng thái vòng đời trò chuyện hiện tại (`,c.jsx(t.code,{children:`'idle'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'streaming'`}),` hoặc `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Cập nhật chính sách đồng thời cho các lần gọi `,c.jsx(t.code,{children:`acquireSlot()`}),` tiếp theo và trả về `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this`}),` — Cập nhật trạng thái vòng đời, chỉ gọi `,c.jsx(t.code,{children:`onStatusChange(status)`}),` nếu giá trị thực sự thay đổi và trả về `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đồng-thời--điều-phối-hủy`,children:`Đồng thời & Điều phối hủy`}),`
`,c.jsx(t.h4,{id:`abort`,children:c.jsx(t.code,{children:`abort`})}),`
`,c.jsxs(t.p,{children:[`Hủy tất cả bộ điều khiển yêu cầu đang hoạt động (`,c.jsx(t.code,{children:`activeControllers`}),`) và bộ điều khiển slot đang chờ (`,c.jsx(t.code,{children:`pendingSlotControllers`}),`) bằng cách duyệt bản sao (snapshot), đảm bảo các bộ điều khiển được đăng ký lại bên trong listener `,c.jsx(t.code,{children:`abort`}),` không bị ảnh hưởng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reason?: unknown`}),` — lý do hủy tùy chọn được truyền tới từng `,c.jsx(t.code,{children:`AbortController`}),` chưa bị hủy.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — thực thể `,c.jsx(t.code,{children:`AiChatLifecycle`}),` hiện tại.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`lifecycle.abort(new Error('Người dùng đã hủy quá trình tạo phản hồi'))
`})}),`
`,c.jsx(t.h4,{id:`acquireslot`,children:c.jsx(t.code,{children:`acquireSlot`})}),`
`,c.jsxs(t.p,{children:[`Lấy một slot thực thi theo chính sách `,c.jsx(t.code,{children:`concurrency`}),` đã cấu hình:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'allow'`}),` — lập tức trả về `,c.jsx(t.code,{children:`{ allowed: true, release }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'reject'`}),` — đặt chỗ slot đồng bộ nếu không có slot hoặc phiên tạo phản hồi nào đang chạy; ngược lại trả về `,c.jsx(t.code,{children:`{ allowed: false, release }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'abort-previous'`}),` — lập tức hủy mọi yêu cầu đang hoạt động và slot đang chờ với `,c.jsx(t.code,{children:`Error('Superseded by a newer chat request.')`}),`, tạo bộ điều khiển slot mới và trả về `,c.jsx(t.code,{children:`AbortSignal`}),` của nó qua `,c.jsx(t.code,{children:`slot.signal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'queue'`}),` — nối lượt vào chuỗi promise FIFO nội bộ, đăng ký bộ điều khiển hủy theo slot (để `,c.jsx(t.code,{children:`abort()`}),` cũng hủy các lượt đang chờ trong hàng đợi) và hoàn tất với `,c.jsx(t.code,{children:`{ allowed: true, signal, release }`}),` sau khi tất cả lượt trước đó đã giải phóng slot.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiChatTurnSlot>`}),` — cờ cho phép (`,c.jsx(t.code,{children:`allowed`}),`), `,c.jsx(t.code,{children:`signal`}),` tùy chọn theo phạm vi slot và callback `,c.jsx(t.code,{children:`release()`}),` bất biến.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const slot = await lifecycle.acquireSlot()

if (!slot.allowed) {
  return
}

try {
  // Thực thi lượt trò chuyện
} finally {
  slot.release()
}
`})}),`
`,c.jsx(t.h4,{id:`createabortcontext`,children:c.jsx(t.code,{children:`createAbortContext`})}),`
`,c.jsxs(t.p,{children:[`Tạo một `,c.jsx(t.code,{children:`AbortController`}),` liên kết thông qua `,c.jsx(t.code,{children:`linkAbortSignals()`}),`, đăng ký nó vào `,c.jsx(t.code,{children:`activeControllers`}),` (làm `,c.jsx(t.code,{children:`isGenerating()`}),` trả về `,c.jsx(t.code,{children:`true`}),`) và trả về đối tượng dọn dẹp giúp gỡ bỏ mọi listener `,c.jsx(t.code,{children:`abort`}),` nguồn cũng như hủy đăng ký bộ điều khiển.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined> = []`}),` — các tín hiệu hủy nguồn tùy chọn (như `,c.jsx(t.code,{children:`slot.signal`}),` và tín hiệu yêu cầu từ người gọi) để liên kết với bộ điều khiển đang được theo dõi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiLinkedAbortController`}),` — đối tượng chứa `,c.jsx(t.code,{children:`controller`}),` đang theo dõi và callback `,c.jsx(t.code,{children:`cleanup()`}),` bất biến.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const abortContext = lifecycle.createAbortContext([slot.signal, externalController.signal])

try {
  await runModelRequest({ abortSignal: abortContext.controller.signal })
} finally {
  abortContext.cleanup()
}
`})}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiChatLifecycle } from '@dxtmisha/ai'

const lifecycle = new AiChatLifecycle('abort-previous')

async function runTurn(
  execute: (signal: AbortSignal) => Promise<void>,
  externalSignal?: AbortSignal
): Promise<void> {
  const slot = await lifecycle.acquireSlot()

  if (!slot.allowed) {
    return
  }

  try {
    const abortContext = lifecycle.createAbortContext([slot.signal, externalSignal])
    lifecycle.setStatus('loading', (status) => {
      console.log('Trạng thái đã thay đổi:', status)
    })

    try {
      await execute(abortContext.controller.signal)
    } finally {
      abortContext.cleanup()
      if (!lifecycle.isGenerating()) {
        lifecycle.setStatus('idle')
      }
    }
  } finally {
    slot.release()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aichatturnslot`,children:`AiChatTurnSlot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`allowed: boolean`}),` — Lượt có được phép tiếp tục theo chính sách đồng thời hiện hành hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signal?: AbortSignal`}),` — Tín hiệu hủy tùy chọn theo phạm vi slot (được cung cấp ở chế độ `,c.jsx(t.code,{children:`'abort-previous'`}),`), sẽ bị hủy nếu một lượt mới hơn thay thế slot này trước khi bắt đầu thực thi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`release: () => void`}),` — Callback bất biến giải phóng slot đã lấy và đẩy hàng đợi tiến lên.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatstatus`,children:`AiChatStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'idle' | 'loading' | 'streaming' | 'error'`}),` — Các trạng thái vòng đời của một phiên `,c.jsx(t.code,{children:`AiChat`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatconcurrency`,children:`AiChatConcurrency`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'reject'`}),` — Từ chối các lượt chồng chéo với `,c.jsx(t.code,{children:`{ allowed: false }`}),` khi đang có slot hoặc quá trình tạo phản hồi hoạt động (mặc định).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'abort-previous'`}),` — Hủy các lượt đang hoạt động và đang chờ, đồng thời cho phép lượt mới nhất thực thi ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'queue'`}),` — Tuần tự hóa các lượt chồng chéo đúng theo thứ tự FIFO; gọi `,c.jsx(t.code,{children:`abort()`}),` sẽ hủy yêu cầu đang hoạt động trong khi các lượt đang chờ sẽ tiếp tục sau khi slot hiện tại được giải phóng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'allow'`}),` — Cho phép các lượt chồng chéo chạy song song không giới hạn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailinkedabortcontroller`,children:`AiLinkedAbortController`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: AbortController`}),` — Bộ điều khiển hủy được theo dõi, kích hoạt khi gọi `,c.jsx(t.code,{children:`lifecycle.abort()`}),` hoặc khi bất kỳ tín hiệu nguồn liên kết nào bị hủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Callback bất biến gỡ bỏ các listener khỏi tín hiệu nguồn và xóa `,c.jsx(t.code,{children:`controller`}),` khỏi `,c.jsx(t.code,{children:`activeControllers`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};