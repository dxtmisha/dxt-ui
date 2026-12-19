import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiAntigravityCliConfig - Trình quản lý cấu hình Antigravity CLI`}),`
`,c.jsx(n.h1,{id:`lớp-aiantigravitycliconfig`,children:`Lớp AiAntigravityCliConfig`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiAntigravityCliConfig`}),` kế thừa `,c.jsx(n.code,{children:`AiCliConfig`}),` để quản lý các thiết lập thực thi cho tiến trình con Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`) gồm `,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),` và `,c.jsx(n.code,{children:`timeoutMs`}),` trích xuất từ `,c.jsx(n.code,{children:`providerOptions.antigravity`}),`, đồng thời tạo mảng đối số CLI an toàn (`,c.jsx(n.code,{children:`toArgs`}),`).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gắn sẵn bộ mô tả Antigravity`}),` — sử dụng `,c.jsx(n.code,{children:`AI_ANTIGRAVITY_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'antigravity-cli'`}),`, `,c.jsx(n.code,{children:`optionsKey: 'antigravity'`}),`, `,c.jsx(n.code,{children:`defaultCommand: 'agy'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa tùy chọn an toàn`}),` — chuẩn hóa `,c.jsx(n.code,{children:`command`}),` (mặc định `,c.jsx(n.code,{children:`'agy'`}),`), `,c.jsx(n.code,{children:`cwd`}),` đã cắt khoảng trắng, mảng chuỗi `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),` gộp với `,c.jsx(n.code,{children:`process.env`}),` (lọc khóa prototype) và `,c.jsx(n.code,{children:`timeoutMs`}),` dương hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính bất biến phòng vệ`}),` — `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),` và `,c.jsx(n.code,{children:`getEnv()`}),` trả về bản sao nông để mọi thay đổi bên ngoài không ảnh hưởng trạng thái nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mảng đối số chống chèn lệnh`}),` — `,c.jsx(n.code,{children:`toArgs()`}),` tạo mảng `,c.jsx(n.code,{children:`string[]`}),` tường minh (`,c.jsx(n.code,{children:`--output-format`}),`, tùy chọn `,c.jsx(n.code,{children:`--model`}),`, `,c.jsx(n.code,{children:`args`}),` bổ sung, `,c.jsx(n.code,{children:`-p`}),`) cho `,c.jsx(n.code,{children:`spawn()`}),` không qua shell.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiAntigravityCliConfig(providerOptions?: AiCallOptions['providerOptions'])
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — tùy chọn nhà cung cấp Vercel AI SDK chứa khối cấu hình `,c.jsx(n.code,{children:`antigravity`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`đọc-cấu-hình`,children:`Đọc cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Trả về bản sao nông của các đối số CLI bổ sung nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Trả về lệnh hoặc đường dẫn thực thi `,c.jsx(n.code,{children:`agy`}),` (mặc định `,c.jsx(n.code,{children:`'agy'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Trả về thư mục làm việc đã chuẩn hóa của tiến trình CLI nếu đã đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Trả về bản sao nông của `,c.jsx(n.code,{children:`AI_ANTIGRAVITY_CLI_DESCRIPTOR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Trả về bản sao nông của biến môi trường tiến trình con nếu đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Trả về thời gian chờ thực thi dương hữu hạn (mili giây) nếu đã đặt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-cấu-hình`,children:`Cập nhật cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Trích xuất và áp dụng cấu hình từ `,c.jsx(n.code,{children:`providerOptions.antigravity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Đặt danh sách đối số CLI bổ sung (lọc bỏ phần tử không phải chuỗi) hoặc xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Đặt lệnh thực thi CLI (quay về `,c.jsx(n.code,{children:`'agy'`}),` nếu rỗng hoặc không hợp lệ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Đặt đường dẫn thư mục làm việc (cắt khoảng trắng và xóa nếu rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Gộp các biến môi trường chuỗi an toàn với `,c.jsx(n.code,{children:`process.env`}),` hoặc xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Đặt thời gian chờ thực thi dương hữu hạn (ms) hoặc xóa giá trị không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại toàn bộ thuộc tính cấu hình CLI về mặc định.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-mảng-đối-số`,children:`Tạo mảng đối số`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsxs(n.p,{children:[`Tạo mảng đối số dòng lệnh đầy đủ để gọi `,c.jsx(n.code,{children:`agy`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(n.code,{children:`'json'`}),` hoặc `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — mã định danh mô hình mục tiêu (bỏ qua `,c.jsx(n.code,{children:`--model`}),` khi rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa truyền sau cờ `,c.jsx(n.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`}),` — mảng đối số CLI theo đúng thứ tự.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiAntigravityCliConfig } from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig({
  antigravity: {
    command: '/usr/local/bin/agy',
    cwd: '/workspace/project',
    args: ['--no-color'],
    timeoutMs: 30000
  }
})

const argv = config.toArgs('json', 'gemini-4-hydrogen', 'Giải thích kiến trúc')
// ['--output-format', 'json', '--model', 'gemini-4-hydrogen', '--no-color', '-p', 'Giải thích kiến trúc']
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};