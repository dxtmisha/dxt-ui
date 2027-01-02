import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCodexCliConfig - Trình quản lý cấu hình OpenAI Codex CLI`}),`
`,c.jsx(t.h1,{id:`lớp-aicodexcliconfig`,children:`Lớp AiCodexCliConfig`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCodexCliConfig`}),` kế thừa `,c.jsx(t.code,{children:`AiCliConfig`}),` để quản lý các thiết lập thực thi cho tiến trình con OpenAI Codex CLI (`,c.jsx(t.code,{children:`codex`}),`) gồm `,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),` và `,c.jsx(t.code,{children:`timeoutMs`}),` trích xuất từ `,c.jsx(t.code,{children:`providerOptions.codexCli`}),`, đồng thời tạo mảng đối số `,c.jsx(t.code,{children:`codex exec --json`}),` với dấu phân cách kết thúc tùy chọn `,c.jsx(t.code,{children:`--`}),` trước prompt vị trí.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gắn sẵn bộ mô tả Codex CLI`}),` — sử dụng `,c.jsx(t.code,{children:`AI_CODEX_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'codex-cli'`}),`, `,c.jsx(t.code,{children:`optionsKey: 'codexCli'`}),`, `,c.jsx(t.code,{children:`defaultCommand: 'codex'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tạo đối số `,c.jsx(t.code,{children:`codex exec --json`})]}),` — ghi đè `,c.jsx(t.code,{children:`toArgs()`}),` để phát `,c.jsx(t.code,{children:`['exec', '--json', ...]`}),` cho cả `,c.jsx(t.code,{children:`'json'`}),` lẫn `,c.jsx(t.code,{children:`'stream-json'`}),`, chèn `,c.jsx(t.code,{children:`--`}),` trước `,c.jsx(t.code,{children:`promptText`}),` (không lặp lại nếu `,c.jsx(t.code,{children:`args`}),` đã có `,c.jsx(t.code,{children:`--`}),`) giúp prompt bắt đầu bằng `,c.jsx(t.code,{children:`-`}),` hoặc `,c.jsx(t.code,{children:`--`}),` không bị hiểu nhầm thành cờ CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa an toàn & bất biến phòng vệ`}),` — kế thừa chuẩn hóa `,c.jsx(t.code,{children:`command`}),`/`,c.jsx(t.code,{children:`cwd`}),`, lọc `,c.jsx(t.code,{children:`args`}),`, gộp `,c.jsx(t.code,{children:`env`}),` an toàn prototype, kiểm tra `,c.jsx(t.code,{children:`timeoutMs`}),` và trả về bản sao nông từ `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),`, `,c.jsx(t.code,{children:`getEnv()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mảng đối số chống chèn lệnh`}),` — `,c.jsx(t.code,{children:`toArgs()`}),` tạo mảng `,c.jsx(t.code,{children:`string[]`}),` tường minh không qua shell.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCodexCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — tùy chọn nhà cung cấp Vercel AI SDK chứa khối cấu hình `,c.jsx(t.code,{children:`codexCli`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`đọc-cấu-hình`,children:`Đọc cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Trả về bản sao nông của các đối số CLI bổ sung nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Trả về lệnh hoặc đường dẫn thực thi `,c.jsx(t.code,{children:`codex`}),` (mặc định `,c.jsx(t.code,{children:`'codex'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Trả về thư mục làm việc đã chuẩn hóa của tiến trình CLI nếu đã đặt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Trả về bản sao nông của `,c.jsx(t.code,{children:`AI_CODEX_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Trả về bản sao nông của biến môi trường tiến trình con nếu đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Trả về thời gian chờ thực thi dương hữu hạn (mili giây) nếu đã đặt.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-cấu-hình`,children:`Cập nhật cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Trích xuất và áp dụng cấu hình từ `,c.jsx(t.code,{children:`providerOptions.codexCli`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Đặt danh sách đối số CLI bổ sung (lọc bỏ phần tử không phải chuỗi) hoặc xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Đặt lệnh thực thi CLI (quay về `,c.jsx(t.code,{children:`'codex'`}),` nếu rỗng hoặc không hợp lệ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Đặt đường dẫn thư mục làm việc (cắt khoảng trắng và xóa nếu rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Gộp các biến môi trường chuỗi an toàn với `,c.jsx(t.code,{children:`process.env`}),` hoặc xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Đặt thời gian chờ thực thi dương hữu hạn (ms) hoặc xóa giá trị không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại toàn bộ thuộc tính cấu hình CLI về mặc định.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tạo-mảng-đối-số`,children:`Tạo mảng đối số`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsxs(t.p,{children:[`Tạo mảng đối số dòng lệnh đầy đủ để gọi `,c.jsx(t.code,{children:`codex exec --json`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(t.code,{children:`'json'`}),` hoặc `,c.jsx(t.code,{children:`'stream-json'`}),`; Codex dùng `,c.jsx(t.code,{children:`--json`}),` cho cả hai).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — mã định danh mô hình mục tiêu (bỏ qua `,c.jsx(t.code,{children:`--model`}),` khi rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa truyền làm đối số vị trí sau `,c.jsx(t.code,{children:`--`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string[]`}),` — mảng đối số CLI theo đúng thứ tự.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCodexCliConfig } from '@dxtmisha/ai'

const config = new AiCodexCliConfig({
  codexCli: {
    cwd: '/workspace/app',
    args: ['--sandbox', 'read-only'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'gpt-5-codex', '- Sửa lỗi lint')
// ['exec', '--json', '--model', 'gpt-5-codex', '--sandbox', 'read-only', '--', '- Sửa lỗi lint']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};