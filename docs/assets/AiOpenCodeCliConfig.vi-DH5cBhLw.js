import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiOpenCodeCliConfig - Trình quản lý cấu hình OpenCode CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aiopencodecliconfig`,children:`Lớp AiOpenCodeCliConfig`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiOpenCodeCliConfig`}),` kế thừa `,c.jsx(n.code,{children:`AiCliConfig`}),` để quản lý các thiết lập thực thi cho tiến trình con OpenCode CLI (`,c.jsx(n.code,{children:`opencode`}),`) gồm `,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),` và `,c.jsx(n.code,{children:`timeoutMs`}),` trích xuất từ `,c.jsx(n.code,{children:`providerOptions.openCodeCli`}),`, đồng thời tạo mảng đối số `,c.jsx(n.code,{children:`opencode run --format json`}),` với dấu phân cách kết thúc tùy chọn `,c.jsx(n.code,{children:`--`}),` trước prompt vị trí.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gắn sẵn bộ mô tả OpenCode CLI`}),` — sử dụng `,c.jsx(n.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'opencode-cli'`}),`, `,c.jsx(n.code,{children:`optionsKey: 'openCodeCli'`}),`, `,c.jsx(n.code,{children:`defaultCommand: 'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tạo đối số `,c.jsx(n.code,{children:`opencode run --format json`})]}),` — ghi đè `,c.jsx(n.code,{children:`toArgs()`}),` để phát `,c.jsx(n.code,{children:`['run', '--format', 'json', ...]`}),` cho cả `,c.jsx(n.code,{children:`'json'`}),` lẫn `,c.jsx(n.code,{children:`'stream-json'`}),`, chèn `,c.jsx(n.code,{children:`--`}),` trước `,c.jsx(n.code,{children:`promptText`}),` (không lặp lại nếu `,c.jsx(n.code,{children:`args`}),` đã có `,c.jsx(n.code,{children:`--`}),`) giúp prompt bắt đầu bằng `,c.jsx(n.code,{children:`-`}),` hoặc `,c.jsx(n.code,{children:`--`}),` không bị hiểu nhầm thành cờ CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa an toàn & bất biến phòng vệ`}),` — kế thừa chuẩn hóa `,c.jsx(n.code,{children:`command`}),`/`,c.jsx(n.code,{children:`cwd`}),`, lọc `,c.jsx(n.code,{children:`args`}),`, gộp `,c.jsx(n.code,{children:`env`}),` an toàn prototype, kiểm tra `,c.jsx(n.code,{children:`timeoutMs`}),` và trả về bản sao nông từ `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),`, `,c.jsx(n.code,{children:`getEnv()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mảng đối số chống chèn lệnh`}),` — `,c.jsx(n.code,{children:`toArgs()`}),` tạo mảng `,c.jsx(n.code,{children:`string[]`}),` tường minh không qua shell.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiOpenCodeCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — tùy chọn nhà cung cấp Vercel AI SDK chứa khối cấu hình `,c.jsx(n.code,{children:`openCodeCli`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`đọc-cấu-hình`,children:`Đọc cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Trả về bản sao nông của các đối số CLI bổ sung nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Trả về lệnh hoặc đường dẫn thực thi `,c.jsx(n.code,{children:`opencode`}),` (mặc định `,c.jsx(n.code,{children:`'opencode'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Trả về thư mục làm việc đã chuẩn hóa của tiến trình CLI nếu đã đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Trả về bản sao nông của `,c.jsx(n.code,{children:`AI_OPENCODE_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Trả về bản sao nông của biến môi trường tiến trình con nếu đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Trả về thời gian chờ thực thi dương hữu hạn (mili giây) nếu đã đặt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-cấu-hình`,children:`Cập nhật cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Trích xuất và áp dụng cấu hình từ `,c.jsx(n.code,{children:`providerOptions.openCodeCli`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Đặt danh sách đối số CLI bổ sung (lọc bỏ phần tử không phải chuỗi) hoặc xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Đặt lệnh thực thi CLI (quay về `,c.jsx(n.code,{children:`'opencode'`}),` nếu rỗng hoặc không hợp lệ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Đặt đường dẫn thư mục làm việc (cắt khoảng trắng và xóa nếu rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Gộp các biến môi trường chuỗi an toàn với `,c.jsx(n.code,{children:`process.env`}),` hoặc xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Đặt thời gian chờ thực thi dương hữu hạn (ms) hoặc xóa giá trị không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại toàn bộ thuộc tính cấu hình CLI về mặc định.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-mảng-đối-số`,children:`Tạo mảng đối số`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsxs(n.p,{children:[`Tạo mảng đối số dòng lệnh đầy đủ để gọi `,c.jsx(n.code,{children:`opencode run --format json`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(n.code,{children:`'json'`}),` hoặc `,c.jsx(n.code,{children:`'stream-json'`}),`; OpenCode dùng `,c.jsx(n.code,{children:`--format json`}),` cho cả hai).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — mã định danh mô hình mục tiêu theo định dạng `,c.jsx(n.code,{children:`provider/model`}),` (bỏ qua `,c.jsx(n.code,{children:`--model`}),` khi rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa truyền làm đối số vị trí sau `,c.jsx(n.code,{children:`--`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`}),` — mảng đối số CLI theo đúng thứ tự.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenCodeCliConfig } from '@dxtmisha/ai'

const config = new AiOpenCodeCliConfig({
  openCodeCli: {
    cwd: '/workspace/app',
    args: ['--agent', 'build'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'anthropic/claude-sonnet-4-5', '- Sửa lỗi lint')
// ['run', '--format', 'json', '--model', 'anthropic/claude-sonnet-4-5', '--agent', 'build', '--', '- Sửa lỗi lint']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};