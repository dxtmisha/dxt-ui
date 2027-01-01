import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCliProcess - Trình quản lý tiến trình con CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aicliprocess`,children:`Lớp AiCliProcess`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCliProcess`}),` quản lý toàn bộ vòng đời tiến trình con CLI: tải lười `,c.jsx(t.code,{children:`node:child_process`}),`, kiểm tra trạng thái hủy trước khi khởi chạy, khởi chạy tiến trình không qua shell, điều phối cơ chế hủy `,c.jsx(t.code,{children:`AbortSignal`}),` và `,c.jsx(t.code,{children:`timeoutMs`}),` loại trừ lẫn nhau, gửi `,c.jsx(t.code,{children:`SIGTERM`}),` và định tuyến lỗi hủy, thoát, quá giờ và tiến trình qua `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tải lười & khử trùng lặp `,c.jsx(t.code,{children:`node:child_process`})]}),` — `,c.jsx(t.code,{children:`ensureSpawn()`}),` chỉ nạp `,c.jsx(t.code,{children:`spawn`}),` khi cần, xác thực tính khả dụng của hàm và gộp các lời gọi khởi tạo đồng thời, đảm bảo an toàn SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dọn dẹp hủy & quá giờ loại trừ lẫn nhau`}),` — khi `,c.jsx(t.code,{children:`AbortSignal`}),` hoặc `,c.jsx(t.code,{children:`timeoutMs`}),` kích hoạt, cơ chế còn lại được dọn ngay lập tức; nếu `,c.jsx(t.code,{children:`abortSignal`}),` đã hủy trước đó thì không tạo bộ hẹn giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kết thúc tiến trình lũy đẳng`}),` — `,c.jsx(t.code,{children:`terminate()`}),` chỉ gửi `,c.jsx(t.code,{children:`SIGTERM`}),` khi tiến trình chưa bị dừng và chưa có `,c.jsx(t.code,{children:`exitCode`}),` hoặc `,c.jsx(t.code,{children:`signalCode`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi tập trung`}),` — ghi nhận các lỗi `,c.jsx(t.code,{children:`spawnNotInitialized`}),`, `,c.jsx(t.code,{children:`spawnUnavailable`}),`, `,c.jsx(t.code,{children:`aborted`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`processError`}),` và `,c.jsx(t.code,{children:`exit`}),` qua `,c.jsx(t.code,{children:`ErrorCenter`}),` theo nhóm `,c.jsx(t.code,{children:`descriptor.providerId`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliProcess(config: AiCliConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiCliConfig`}),` — trình quản lý cấu hình CLI cung cấp lệnh, đối số, thư mục làm việc, biến môi trường, thời gian chờ và bộ mô tả.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`assertnotaborted`,children:c.jsx(t.code,{children:`assertNotAborted`})}),`
`,c.jsxs(t.p,{children:[`Ném lỗi hủy và ghi nhận sự kiện `,c.jsx(t.code,{children:`aborted`}),` vào `,c.jsx(t.code,{children:`ErrorCenter`}),` nếu `,c.jsx(t.code,{children:`abortSignal`}),` đã ở trạng thái hủy.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy tùy chọn cần kiểm tra trước khi khởi chạy tiến trình con.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`processManager.assertNotAborted(callOptions.abortSignal)
`})}),`
`,c.jsx(t.h3,{id:`createexiterror`,children:c.jsx(t.code,{children:`createExitError`})}),`
`,c.jsxs(t.p,{children:[`Tạo `,c.jsx(t.code,{children:`Error`}),` mô tả chi tiết và ghi nhận sự kiện `,c.jsx(t.code,{children:`exit`}),` vào `,c.jsx(t.code,{children:`ErrorCenter`}),` khi tiến trình CLI thoát với mã khác 0 (ưu tiên `,c.jsx(t.code,{children:`stderr`}),` trước `,c.jsx(t.code,{children:`stdout`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitCode?: number | null`}),` — mã thoát của tiến trình (hiển thị `,c.jsx(t.code,{children:`'unknown'`}),` khi `,c.jsx(t.code,{children:`null`}),` hoặc `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText?: string`}),` — dữ liệu stderr thu được (mặc định `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutText?: string`}),` — dữ liệu stdout thu được (mặc định `,c.jsx(t.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Error`}),` — đối tượng lỗi đã định dạng.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const error = processManager.createExitError(1, 'Authentication failed', '')
`})}),`
`,c.jsx(t.h3,{id:`ensurespawn`,children:c.jsx(t.code,{children:`ensureSpawn`})}),`
`,c.jsxs(t.p,{children:[`Tải lười, xác thực và lưu đệm hàm `,c.jsx(t.code,{children:`spawn`}),` từ `,c.jsx(t.code,{children:`node:child_process`}),`, gộp các lời gọi đồng thời và xóa promise sau khi hoàn tất để cho phép thử lại khi thất bại.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<typeof nodeSpawn>`}),` — hàm `,c.jsx(t.code,{children:`spawn`}),` của Node.js.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await processManager.ensureSpawn()
`})}),`
`,c.jsx(t.h3,{id:`reportprocesserror`,children:c.jsx(t.code,{children:`reportProcessError`})}),`
`,c.jsxs(t.p,{children:[`Ghi nhận lỗi khởi chạy hoặc thực thi tiến trình con qua `,c.jsx(t.code,{children:`ErrorCenter`}),` với mã `,c.jsx(t.code,{children:`processError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error: unknown`}),` — đối tượng lỗi tiến trình con hoặc dữ liệu lỗi không xác định.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`childProcess.on('error', (error) => {
  processManager.reportProcessError(error)
})
`})}),`
`,c.jsx(t.h3,{id:`spawn`,children:c.jsx(t.code,{children:`spawn`})}),`
`,c.jsxs(t.p,{children:[`Khởi chạy tiến trình con CLI với mảng đối số từ `,c.jsx(t.code,{children:`config.toArgs(...)`}),` và gắn các hook hủy `,c.jsx(t.code,{children:`abortSignal`}),` / `,c.jsx(t.code,{children:`timeoutMs`}),`. Cần gọi `,c.jsx(t.code,{children:`ensureSpawn()`}),` trước đó.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(t.code,{children:`'json'`}),` hoặc `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — mã định danh mô hình đã chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onCancel?: (error: unknown) => void`}),` — hàm gọi lại tùy chọn khi hủy hoặc quá giờ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`AiCliSpawnedProcess`}),` — đối tượng gồm `,c.jsx(t.code,{children:`childProcess`}),` và hàm `,c.jsx(t.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliConfig, AiCliProcess } from '@dxtmisha/ai'

const config = new AiCliConfig(descriptor, { customCli: { timeoutMs: 30000 } })
const processManager = new AiCliProcess(config)
await processManager.ensureSpawn()

const { childProcess, cleanup } = processManager.spawn('json', 'model-1', 'Ping', undefined, (error) => {
  processManager.reportProcessError(error)
})
childProcess.on('close', () => cleanup())
`})}),`
`,c.jsx(t.h3,{id:`terminate`,children:c.jsx(t.code,{children:`terminate`})}),`
`,c.jsxs(t.p,{children:[`Kết thúc tiến trình con đang chạy một cách an toàn bằng `,c.jsx(t.code,{children:`SIGTERM`}),` nếu chưa bị dừng hoặc chưa thoát.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childProcess: ChildProcess`}),` — tiến trình con đã khởi chạy.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`processManager.terminate(childProcess)
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiclioutputformat`,children:`AiCliOutputFormat`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'json' | 'stream-json'`}),` — định dạng đầu ra được các nhà cung cấp CLI hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclispawnedprocess`,children:`AiCliSpawnedProcess`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`childProcess: ChildProcess`}),` — thực thể tiến trình con của Node.js.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — hàm dọn dẹp gỡ bỏ trình lắng nghe hủy và xóa bộ hẹn giờ quá giờ.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};