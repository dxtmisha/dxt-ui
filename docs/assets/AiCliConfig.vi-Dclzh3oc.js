import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCliConfig - Trình quản lý cấu hình CLI cơ sở`}),`
`,c.jsx(t.h1,{id:`lớp-aicliconfig`,children:`Lớp AiCliConfig`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCliConfig`}),` là `,c.jsx(t.strong,{children:`trình quản lý cấu hình cơ sở`}),` cho các nhà cung cấp AI chạy qua CLI. Lớp trích xuất `,c.jsx(t.code,{children:`command`}),`, `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`args`}),`, `,c.jsx(t.code,{children:`env`}),` và `,c.jsx(t.code,{children:`timeoutMs`}),` từ `,c.jsx(t.code,{children:`providerOptions[descriptor.optionsKey]`}),`, bảo vệ trạng thái khỏi dữ liệu không hợp lệ hoặc đột biến từ bên ngoài và xây dựng mảng đối số an toàn (`,c.jsx(t.code,{children:`toArgs`}),`) cho `,c.jsx(t.code,{children:`node:child_process`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trích xuất theo bộ mô tả`}),` — đọc cấu hình theo khóa `,c.jsx(t.code,{children:`descriptor.optionsKey`}),` và quay về `,c.jsx(t.code,{children:`descriptor.defaultCommand`}),` khi `,c.jsx(t.code,{children:`command`}),` trống.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính bất biến phòng vệ`}),` — `,c.jsx(t.code,{children:`getArgs()`}),`, `,c.jsx(t.code,{children:`getDescriptor()`}),` và `,c.jsx(t.code,{children:`getEnv()`}),` trả về bản sao nông để ngăn thay đổi ngoài ý muốn lên trạng thái nội bộ hoặc hằng số dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa & bảo mật an toàn`}),` — cắt bỏ khoảng trắng/rỗng ở `,c.jsx(t.code,{children:`command`}),` và `,c.jsx(t.code,{children:`cwd`}),`, kiểm tra `,c.jsx(t.code,{children:`timeoutMs`}),` dương hữu hạn, lọc khóa prototype (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) trong `,c.jsx(t.code,{children:`env`}),` và tạo mảng `,c.jsx(t.code,{children:`string[]`}),` không qua shell.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Điểm mở rộng cờ lệnh`}),` — lớp con có thể ghi đè `,c.jsx(t.code,{children:`protected toFormatArgs(outputFormat)`}),` hoặc `,c.jsx(t.code,{children:`toArgs(...)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliConfig(
  descriptor: AiCliDescriptor,
  providerOptions?: AiCallOptions['providerOptions']
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — bộ mô tả siêu dữ liệu CLI (`,c.jsx(t.code,{children:`providerId`}),`, `,c.jsx(t.code,{children:`displayName`}),`, `,c.jsx(t.code,{children:`optionsKey`}),`, `,c.jsx(t.code,{children:`defaultCommand`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — đối tượng tùy chọn nhà cung cấp Vercel AI SDK tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`đọc-cấu-hình`,children:`Đọc cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getArgs(): string[] | undefined`}),` — Trả về bản sao nông của các đối số CLI bổ sung nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCommand(): string`}),` — Trả về lệnh hoặc đường dẫn thực thi CLI đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCwd(): string | undefined`}),` — Trả về thư mục làm việc đã chuẩn hóa cho tiến trình CLI nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Trả về bản sao nông của bộ mô tả siêu dữ liệu nhà cung cấp CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Trả về bản sao nông của biến môi trường tiến trình con nếu có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Trả về thời gian chờ dương hữu hạn (mili giây) nếu đã đặt.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-cấu-hình`,children:`Cập nhật cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Trích xuất và áp dụng cấu hình từ `,c.jsx(t.code,{children:`providerOptions[descriptor.optionsKey]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setArgs(args?: unknown): this`}),` — Đặt đối số CLI bổ sung (lọc bỏ phần tử không phải chuỗi) hoặc xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCommand(command?: unknown): this`}),` — Đặt lệnh thực thi CLI (quay về `,c.jsx(t.code,{children:`descriptor.defaultCommand`}),` khi rỗng hoặc không phải chuỗi).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCwd(cwd?: unknown): this`}),` — Đặt thư mục làm việc (cắt khoảng trắng và xóa nếu rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEnv(env?: unknown): this`}),` — Gộp biến môi trường chuỗi an toàn với `,c.jsx(t.code,{children:`process.env`}),` hoặc xóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Đặt thời gian chờ dương hữu hạn (ms) hoặc xóa giá trị không hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Đặt lại toàn bộ thuộc tính cấu hình CLI về mặc định.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tạo-mảng-đối-số`,children:`Tạo mảng đối số`}),`
`,c.jsx(t.h4,{id:`toargs`,children:c.jsx(t.code,{children:`toArgs`})}),`
`,c.jsx(t.p,{children:`Xây dựng mảng đối số CLI theo thứ tự để gọi tệp thực thi CLI đã cấu hình.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(t.code,{children:`'json'`}),` hoặc `,c.jsx(t.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`modelId: string`}),` — mã định danh mô hình mục tiêu (bỏ qua `,c.jsx(t.code,{children:`--model`}),` khi rỗng hoặc chỉ gồm khoảng trắng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa truyền sau cờ `,c.jsx(t.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string[]`}),` — mảng đối số CLI theo đúng thứ tự.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliConfig } from '@dxtmisha/ai'

const config = new AiCliConfig(
  {
    providerId: 'custom-cli',
    displayName: 'Custom CLI',
    optionsKey: 'customCli',
    defaultCommand: 'custom-cli'
  },
  {
    customCli: {
      cwd: '/workspace/app',
      args: ['--no-color'],
      timeoutMs: 30000
    }
  }
)

const argv = config.toArgs('json', 'model-v1', 'Tóm tắt thay đổi')
// ['--output-format', 'json', '--model', 'model-v1', '--no-color', '-p', 'Tóm tắt thay đổi']
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiclidescriptor`,children:`AiCliDescriptor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`providerId: string`}),` — mã định danh nhà cung cấp trong siêu dữ liệu Vercel AI SDK v4 và nhóm `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayName: string`}),` — tên hiển thị dễ đọc của CLI dùng trong thông báo lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`optionsKey: string`}),` — khóa trong `,c.jsx(t.code,{children:`providerOptions`}),` chứa cài đặt riêng của CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultCommand: string`}),` — lệnh thực thi CLI mặc định.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};