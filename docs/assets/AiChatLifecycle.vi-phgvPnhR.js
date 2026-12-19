import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiChatLifecycle - Trình quản lý vòng đời lượt trò chuyện`}),`
`,c.jsx(n.h1,{id:`lớp-aichatlifecycle`,children:`Lớp AiChatLifecycle`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiChatLifecycle`}),` quản lý trạng thái vòng đời tạo phản hồi cho `,c.jsx(n.code,{children:`AiChat`}),`, bao gồm theo dõi trạng thái lượt (`,c.jsx(n.code,{children:`status`}),`), kiểm soát đồng thời cho các yêu cầu chồng chéo (`,c.jsx(n.code,{children:`concurrency`}),`), đặt chỗ slot đồng bộ, hàng đợi promise tuần tự theo thứ tự FIFO và điều phối tập trung các `,c.jsx(n.code,{children:`AbortController`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chính sách đồng thời không xung đột`}),` — áp dụng đồng bộ các chính sách `,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` và `,c.jsx(n.code,{children:`'allow'`}),` ngay tại thời điểm lấy slot (`,c.jsx(n.code,{children:`activeSlots`}),` và `,c.jsx(n.code,{children:`pendingSlotControllers`}),`), loại bỏ race condition trong cùng một microtask tick.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điều phối hủy thống nhất`}),` — theo dõi cả bộ điều khiển yêu cầu đang hoạt động và bộ điều khiển slot đang chờ, hủy an toàn tất cả thông qua duyệt bản sao (snapshot) trong `,c.jsx(n.code,{children:`abort()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Liên kết tín hiệu hủy không rò rỉ bộ nhớ`}),` — ủy quyền ghép tín hiệu cho `,c.jsx(n.code,{children:`linkAbortSignals()`}),` trong `,c.jsx(n.code,{children:`createAbortContext()`}),` và cung cấp callback `,c.jsx(n.code,{children:`cleanup()`}),` bất biến để gỡ bỏ listener và giải phóng tham chiếu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại bỏ trùng lặp trạng thái & gọi nối tiếp`}),` — chỉ gọi `,c.jsx(n.code,{children:`onStatusChange`}),` khi `,c.jsx(n.code,{children:`status`}),` thực sự thay đổi sang giá trị mới; các setter và `,c.jsx(n.code,{children:`abort()`}),` trả về `,c.jsx(n.code,{children:`this`}),` để gọi nối tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách ly thực thể an toàn SSR`}),` — chỉ sử dụng `,c.jsx(n.code,{children:`AbortController`}),` chuẩn của Web/Node và trạng thái riêng của từng thực thể, không phụ thuộc DOM hay biến toàn cục dùng chung.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiChatLifecycle(concurrency?: AiChatConcurrency)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`concurrency: AiChatConcurrency = 'reject'`}),` — chính sách đồng thời ban đầu kiểm soát các lượt trò chuyện chồng chéo (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` hoặc `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`trạng-thái--cấu-hình`,children:`Trạng thái & Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGenerating(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi có ít nhất một bộ điều khiển yêu cầu đang hoạt động được đăng ký qua `,c.jsx(n.code,{children:`createAbortContext()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Trả về chính sách đồng thời hiện hành cho các lượt trò chuyện chồng chéo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): AiChatStatus`}),` — Trả về trạng thái vòng đời trò chuyện hiện tại (`,c.jsx(n.code,{children:`'idle'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'streaming'`}),` hoặc `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Cập nhật chính sách đồng thời cho các lần gọi `,c.jsx(n.code,{children:`acquireSlot()`}),` tiếp theo và trả về `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this`}),` — Cập nhật trạng thái vòng đời, chỉ gọi `,c.jsx(n.code,{children:`onStatusChange(status)`}),` nếu giá trị thực sự thay đổi và trả về `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đồng-thời--điều-phối-hủy`,children:`Đồng thời & Điều phối hủy`}),`
`,c.jsx(n.h4,{id:`abort`,children:c.jsx(n.code,{children:`abort`})}),`
`,c.jsxs(n.p,{children:[`Hủy tất cả bộ điều khiển yêu cầu đang hoạt động (`,c.jsx(n.code,{children:`activeControllers`}),`) và bộ điều khiển slot đang chờ (`,c.jsx(n.code,{children:`pendingSlotControllers`}),`) bằng cách duyệt bản sao (snapshot), đảm bảo các bộ điều khiển được đăng ký lại bên trong listener `,c.jsx(n.code,{children:`abort`}),` không bị ảnh hưởng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reason?: unknown`}),` — lý do hủy tùy chọn được truyền tới từng `,c.jsx(n.code,{children:`AbortController`}),` chưa bị hủy.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`this`}),` — thực thể `,c.jsx(n.code,{children:`AiChatLifecycle`}),` hiện tại.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`lifecycle.abort(new Error('Người dùng đã hủy quá trình tạo phản hồi'))
`})}),`
`,c.jsx(n.h4,{id:`acquireslot`,children:c.jsx(n.code,{children:`acquireSlot`})}),`
`,c.jsxs(n.p,{children:[`Lấy một slot thực thi theo chính sách `,c.jsx(n.code,{children:`concurrency`}),` đã cấu hình:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'allow'`}),` — lập tức trả về `,c.jsx(n.code,{children:`{ allowed: true, release }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'reject'`}),` — đặt chỗ slot đồng bộ nếu không có slot hoặc phiên tạo phản hồi nào đang chạy; ngược lại trả về `,c.jsx(n.code,{children:`{ allowed: false, release }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'abort-previous'`}),` — lập tức hủy mọi yêu cầu đang hoạt động và slot đang chờ với `,c.jsx(n.code,{children:`Error('Superseded by a newer chat request.')`}),`, tạo bộ điều khiển slot mới và trả về `,c.jsx(n.code,{children:`AbortSignal`}),` của nó qua `,c.jsx(n.code,{children:`slot.signal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'queue'`}),` — nối lượt vào chuỗi promise FIFO nội bộ, đăng ký bộ điều khiển hủy theo slot (để `,c.jsx(n.code,{children:`abort()`}),` cũng hủy các lượt đang chờ trong hàng đợi) và hoàn tất với `,c.jsx(n.code,{children:`{ allowed: true, signal, release }`}),` sau khi tất cả lượt trước đó đã giải phóng slot.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` Không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiChatTurnSlot>`}),` — cờ cho phép (`,c.jsx(n.code,{children:`allowed`}),`), `,c.jsx(n.code,{children:`signal`}),` tùy chọn theo phạm vi slot và callback `,c.jsx(n.code,{children:`release()`}),` bất biến.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const slot = await lifecycle.acquireSlot()

if (!slot.allowed) {
  return
}

try {
  // Thực thi lượt trò chuyện
} finally {
  slot.release()
}
`})}),`
`,c.jsx(n.h4,{id:`createabortcontext`,children:c.jsx(n.code,{children:`createAbortContext`})}),`
`,c.jsxs(n.p,{children:[`Tạo một `,c.jsx(n.code,{children:`AbortController`}),` liên kết thông qua `,c.jsx(n.code,{children:`linkAbortSignals()`}),`, đăng ký nó vào `,c.jsx(n.code,{children:`activeControllers`}),` (làm `,c.jsx(n.code,{children:`isGenerating()`}),` trả về `,c.jsx(n.code,{children:`true`}),`) và trả về đối tượng dọn dẹp giúp gỡ bỏ mọi listener `,c.jsx(n.code,{children:`abort`}),` nguồn cũng như hủy đăng ký bộ điều khiển.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined> = []`}),` — các tín hiệu hủy nguồn tùy chọn (như `,c.jsx(n.code,{children:`slot.signal`}),` và tín hiệu yêu cầu từ người gọi) để liên kết với bộ điều khiển đang được theo dõi.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiLinkedAbortController`}),` — đối tượng chứa `,c.jsx(n.code,{children:`controller`}),` đang theo dõi và callback `,c.jsx(n.code,{children:`cleanup()`}),` bất biến.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const abortContext = lifecycle.createAbortContext([slot.signal, externalController.signal])

try {
  await runModelRequest({ abortSignal: abortContext.controller.signal })
} finally {
  abortContext.cleanup()
}
`})}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiChatLifecycle } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aichatturnslot`,children:`AiChatTurnSlot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`allowed: boolean`}),` — Lượt có được phép tiếp tục theo chính sách đồng thời hiện hành hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signal?: AbortSignal`}),` — Tín hiệu hủy tùy chọn theo phạm vi slot (được cung cấp ở chế độ `,c.jsx(n.code,{children:`'abort-previous'`}),`), sẽ bị hủy nếu một lượt mới hơn thay thế slot này trước khi bắt đầu thực thi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`release: () => void`}),` — Callback bất biến giải phóng slot đã lấy và đẩy hàng đợi tiến lên.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatstatus`,children:`AiChatStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'idle' | 'loading' | 'streaming' | 'error'`}),` — Các trạng thái vòng đời của một phiên `,c.jsx(n.code,{children:`AiChat`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatconcurrency`,children:`AiChatConcurrency`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'reject'`}),` — Từ chối các lượt chồng chéo với `,c.jsx(n.code,{children:`{ allowed: false }`}),` khi đang có slot hoặc quá trình tạo phản hồi hoạt động (mặc định).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'abort-previous'`}),` — Hủy các lượt đang hoạt động và đang chờ, đồng thời cho phép lượt mới nhất thực thi ngay lập tức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'queue'`}),` — Tuần tự hóa các lượt chồng chéo đúng theo thứ tự FIFO; gọi `,c.jsx(n.code,{children:`abort()`}),` sẽ hủy yêu cầu đang hoạt động trong khi các lượt đang chờ sẽ tiếp tục sau khi slot hiện tại được giải phóng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'allow'`}),` — Cho phép các lượt chồng chéo chạy song song không giới hạn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailinkedabortcontroller`,children:`AiLinkedAbortController`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: AbortController`}),` — Bộ điều khiển hủy được theo dõi, kích hoạt khi gọi `,c.jsx(n.code,{children:`lifecycle.abort()`}),` hoặc khi bất kỳ tín hiệu nguồn liên kết nào bị hủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Callback bất biến gỡ bỏ các listener khỏi tín hiệu nguồn và xóa `,c.jsx(n.code,{children:`controller`}),` khỏi `,c.jsx(n.code,{children:`activeControllers`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};