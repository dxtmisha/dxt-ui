import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCliProcess - Trình quản lý tiến trình con CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aicliprocess`,children:`Lớp AiCliProcess`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCliProcess`}),` quản lý toàn bộ vòng đời tiến trình con CLI: tải lười `,c.jsx(n.code,{children:`node:child_process`}),`, kiểm tra trạng thái hủy trước khi khởi chạy, khởi chạy tiến trình không qua shell, điều phối cơ chế hủy `,c.jsx(n.code,{children:`AbortSignal`}),` và `,c.jsx(n.code,{children:`timeoutMs`}),` loại trừ lẫn nhau, gửi `,c.jsx(n.code,{children:`SIGTERM`}),` và định tuyến lỗi hủy, thoát, quá giờ và tiến trình qua `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tải lười & khử trùng lặp `,c.jsx(n.code,{children:`node:child_process`})]}),` — `,c.jsx(n.code,{children:`ensureSpawn()`}),` chỉ nạp `,c.jsx(n.code,{children:`spawn`}),` khi cần, xác thực tính khả dụng của hàm và gộp các lời gọi khởi tạo đồng thời, đảm bảo an toàn SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dọn dẹp hủy & quá giờ loại trừ lẫn nhau`}),` — khi `,c.jsx(n.code,{children:`AbortSignal`}),` hoặc `,c.jsx(n.code,{children:`timeoutMs`}),` kích hoạt, cơ chế còn lại được dọn ngay lập tức; nếu `,c.jsx(n.code,{children:`abortSignal`}),` đã hủy trước đó thì không tạo bộ hẹn giờ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kết thúc tiến trình lũy đẳng`}),` — `,c.jsx(n.code,{children:`terminate()`}),` chỉ gửi `,c.jsx(n.code,{children:`SIGTERM`}),` khi tiến trình chưa bị dừng và chưa có `,c.jsx(n.code,{children:`exitCode`}),` hoặc `,c.jsx(n.code,{children:`signalCode`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi tập trung`}),` — ghi nhận các lỗi `,c.jsx(n.code,{children:`spawnNotInitialized`}),`, `,c.jsx(n.code,{children:`spawnUnavailable`}),`, `,c.jsx(n.code,{children:`aborted`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`processError`}),` và `,c.jsx(n.code,{children:`exit`}),` qua `,c.jsx(n.code,{children:`ErrorCenter`}),` theo nhóm `,c.jsx(n.code,{children:`descriptor.providerId`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliProcess(config: AiCliConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiCliConfig`}),` — trình quản lý cấu hình CLI cung cấp lệnh, đối số, thư mục làm việc, biến môi trường, thời gian chờ và bộ mô tả.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`assertnotaborted`,children:c.jsx(n.code,{children:`assertNotAborted`})}),`
`,c.jsxs(n.p,{children:[`Ném lỗi hủy và ghi nhận sự kiện `,c.jsx(n.code,{children:`aborted`}),` vào `,c.jsx(n.code,{children:`ErrorCenter`}),` nếu `,c.jsx(n.code,{children:`abortSignal`}),` đã ở trạng thái hủy.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy tùy chọn cần kiểm tra trước khi khởi chạy tiến trình con.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`processManager.assertNotAborted(callOptions.abortSignal)
`})}),`
`,c.jsx(n.h3,{id:`createexiterror`,children:c.jsx(n.code,{children:`createExitError`})}),`
`,c.jsxs(n.p,{children:[`Tạo `,c.jsx(n.code,{children:`Error`}),` mô tả chi tiết và ghi nhận sự kiện `,c.jsx(n.code,{children:`exit`}),` vào `,c.jsx(n.code,{children:`ErrorCenter`}),` khi tiến trình CLI thoát với mã khác 0 (ưu tiên `,c.jsx(n.code,{children:`stderr`}),` trước `,c.jsx(n.code,{children:`stdout`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitCode?: number | null`}),` — mã thoát của tiến trình (hiển thị `,c.jsx(n.code,{children:`'unknown'`}),` khi `,c.jsx(n.code,{children:`null`}),` hoặc `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText?: string`}),` — dữ liệu stderr thu được (mặc định `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutText?: string`}),` — dữ liệu stdout thu được (mặc định `,c.jsx(n.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Error`}),` — đối tượng lỗi đã định dạng.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const error = processManager.createExitError(1, 'Authentication failed', '')
`})}),`
`,c.jsx(n.h3,{id:`ensurespawn`,children:c.jsx(n.code,{children:`ensureSpawn`})}),`
`,c.jsxs(n.p,{children:[`Tải lười, xác thực và lưu đệm hàm `,c.jsx(n.code,{children:`spawn`}),` từ `,c.jsx(n.code,{children:`node:child_process`}),`, gộp các lời gọi đồng thời và xóa promise sau khi hoàn tất để cho phép thử lại khi thất bại.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<typeof nodeSpawn>`}),` — hàm `,c.jsx(n.code,{children:`spawn`}),` của Node.js.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await processManager.ensureSpawn()
`})}),`
`,c.jsx(n.h3,{id:`reportprocesserror`,children:c.jsx(n.code,{children:`reportProcessError`})}),`
`,c.jsxs(n.p,{children:[`Ghi nhận lỗi khởi chạy hoặc thực thi tiến trình con qua `,c.jsx(n.code,{children:`ErrorCenter`}),` với mã `,c.jsx(n.code,{children:`processError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error: unknown`}),` — đối tượng lỗi tiến trình con hoặc dữ liệu lỗi không xác định.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`childProcess.on('error', (error) => {
  processManager.reportProcessError(error)
})
`})}),`
`,c.jsx(n.h3,{id:`spawn`,children:c.jsx(n.code,{children:`spawn`})}),`
`,c.jsxs(n.p,{children:[`Khởi chạy tiến trình con CLI với mảng đối số từ `,c.jsx(n.code,{children:`config.toArgs(...)`}),` và gắn các hook hủy `,c.jsx(n.code,{children:`abortSignal`}),` / `,c.jsx(n.code,{children:`timeoutMs`}),`. Cần gọi `,c.jsx(n.code,{children:`ensureSpawn()`}),` trước đó.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(n.code,{children:`'json'`}),` hoặc `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — mã định danh mô hình đã chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`abortSignal?: AbortSignal`}),` — tín hiệu hủy tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onCancel?: (error: unknown) => void`}),` — hàm gọi lại tùy chọn khi hủy hoặc quá giờ.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`AiCliSpawnedProcess`}),` — đối tượng gồm `,c.jsx(n.code,{children:`childProcess`}),` và hàm `,c.jsx(n.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliConfig, AiCliProcess } from '@dxtmisha/ai'

const config = new AiCliConfig(descriptor, { customCli: { timeoutMs: 30000 } })
const processManager = new AiCliProcess(config)
await processManager.ensureSpawn()

const { childProcess, cleanup } = processManager.spawn('json', 'model-1', 'Ping', undefined, (error) => {
  processManager.reportProcessError(error)
})
childProcess.on('close', () => cleanup())
`})}),`
`,c.jsx(n.h3,{id:`terminate`,children:c.jsx(n.code,{children:`terminate`})}),`
`,c.jsxs(n.p,{children:[`Kết thúc tiến trình con đang chạy một cách an toàn bằng `,c.jsx(n.code,{children:`SIGTERM`}),` nếu chưa bị dừng hoặc chưa thoát.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childProcess: ChildProcess`}),` — tiến trình con đã khởi chạy.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`processManager.terminate(childProcess)
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiclioutputformat`,children:`AiCliOutputFormat`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'json' | 'stream-json'`}),` — định dạng đầu ra được các nhà cung cấp CLI hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclispawnedprocess`,children:`AiCliSpawnedProcess`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`childProcess: ChildProcess`}),` — thực thể tiến trình con của Node.js.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — hàm dọn dẹp gỡ bỏ trình lắng nghe hủy và xóa bộ hẹn giờ quá giờ.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};