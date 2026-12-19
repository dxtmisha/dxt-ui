import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCliConfig - Trình quản lý cấu hình CLI cơ sở`}),`
`,c.jsx(n.h1,{id:`lớp-aicliconfig`,children:`Lớp AiCliConfig`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCliConfig`}),` là `,c.jsx(n.strong,{children:`trình quản lý cấu hình cơ sở`}),` cho các nhà cung cấp AI chạy qua CLI. Lớp trích xuất `,c.jsx(n.code,{children:`command`}),`, `,c.jsx(n.code,{children:`cwd`}),`, `,c.jsx(n.code,{children:`args`}),`, `,c.jsx(n.code,{children:`env`}),` và `,c.jsx(n.code,{children:`timeoutMs`}),` từ `,c.jsx(n.code,{children:`providerOptions[descriptor.optionsKey]`}),`, bảo vệ trạng thái khỏi dữ liệu không hợp lệ hoặc đột biến từ bên ngoài và xây dựng mảng đối số an toàn (`,c.jsx(n.code,{children:`toArgs`}),`) cho `,c.jsx(n.code,{children:`node:child_process`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trích xuất theo bộ mô tả`}),` — đọc cấu hình theo khóa `,c.jsx(n.code,{children:`descriptor.optionsKey`}),` và quay về `,c.jsx(n.code,{children:`descriptor.defaultCommand`}),` khi `,c.jsx(n.code,{children:`command`}),` trống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính bất biến phòng vệ`}),` — `,c.jsx(n.code,{children:`getArgs()`}),`, `,c.jsx(n.code,{children:`getDescriptor()`}),` và `,c.jsx(n.code,{children:`getEnv()`}),` trả về bản sao nông để ngăn thay đổi ngoài ý muốn lên trạng thái nội bộ hoặc hằng số dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa & bảo mật an toàn`}),` — cắt bỏ khoảng trắng/rỗng ở `,c.jsx(n.code,{children:`command`}),` và `,c.jsx(n.code,{children:`cwd`}),`, kiểm tra `,c.jsx(n.code,{children:`timeoutMs`}),` dương hữu hạn, lọc khóa prototype (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) trong `,c.jsx(n.code,{children:`env`}),` và tạo mảng `,c.jsx(n.code,{children:`string[]`}),` không qua shell.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Điểm mở rộng cờ lệnh`}),` — lớp con có thể ghi đè `,c.jsx(n.code,{children:`protected toFormatArgs(outputFormat)`}),` hoặc `,c.jsx(n.code,{children:`toArgs(...)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliConfig(
  descriptor: AiCliDescriptor,
  providerOptions?: AiCallOptions['providerOptions']
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — bộ mô tả siêu dữ liệu CLI (`,c.jsx(n.code,{children:`providerId`}),`, `,c.jsx(n.code,{children:`displayName`}),`, `,c.jsx(n.code,{children:`optionsKey`}),`, `,c.jsx(n.code,{children:`defaultCommand`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerOptions?: AiCallOptions['providerOptions']`}),` — đối tượng tùy chọn nhà cung cấp Vercel AI SDK tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`đọc-cấu-hình`,children:`Đọc cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getArgs(): string[] | undefined`}),` — Trả về bản sao nông của các đối số CLI bổ sung nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCommand(): string`}),` — Trả về lệnh hoặc đường dẫn thực thi CLI đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCwd(): string | undefined`}),` — Trả về thư mục làm việc đã chuẩn hóa cho tiến trình CLI nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDescriptor(): AiCliDescriptor`}),` — Trả về bản sao nông của bộ mô tả siêu dữ liệu nhà cung cấp CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEnv(): NodeJS.ProcessEnv | undefined`}),` — Trả về bản sao nông của biến môi trường tiến trình con nếu có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Trả về thời gian chờ dương hữu hạn (mili giây) nếu đã đặt.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-cấu-hình`,children:`Cập nhật cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(providerOptions?: AiCallOptions['providerOptions']): this`}),` — Trích xuất và áp dụng cấu hình từ `,c.jsx(n.code,{children:`providerOptions[descriptor.optionsKey]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setArgs(args?: unknown): this`}),` — Đặt đối số CLI bổ sung (lọc bỏ phần tử không phải chuỗi) hoặc xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCommand(command?: unknown): this`}),` — Đặt lệnh thực thi CLI (quay về `,c.jsx(n.code,{children:`descriptor.defaultCommand`}),` khi rỗng hoặc không phải chuỗi).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCwd(cwd?: unknown): this`}),` — Đặt thư mục làm việc (cắt khoảng trắng và xóa nếu rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEnv(env?: unknown): this`}),` — Gộp biến môi trường chuỗi an toàn với `,c.jsx(n.code,{children:`process.env`}),` hoặc xóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: unknown): this`}),` — Đặt thời gian chờ dương hữu hạn (ms) hoặc xóa giá trị không hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Đặt lại toàn bộ thuộc tính cấu hình CLI về mặc định.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tạo-mảng-đối-số`,children:`Tạo mảng đối số`}),`
`,c.jsx(n.h4,{id:`toargs`,children:c.jsx(n.code,{children:`toArgs`})}),`
`,c.jsx(n.p,{children:`Xây dựng mảng đối số CLI theo thứ tự để gọi tệp thực thi CLI đã cấu hình.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputFormat: AiCliOutputFormat`}),` — định dạng đầu ra CLI (`,c.jsx(n.code,{children:`'json'`}),` hoặc `,c.jsx(n.code,{children:`'stream-json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`modelId: string`}),` — mã định danh mô hình mục tiêu (bỏ qua `,c.jsx(n.code,{children:`--model`}),` khi rỗng hoặc chỉ gồm khoảng trắng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptText: string`}),` — chuỗi prompt đã tuần tự hóa truyền sau cờ `,c.jsx(n.code,{children:`-p`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string[]`}),` — mảng đối số CLI theo đúng thứ tự.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliConfig } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiclidescriptor`,children:`AiCliDescriptor`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`providerId: string`}),` — mã định danh nhà cung cấp trong siêu dữ liệu Vercel AI SDK v4 và nhóm `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayName: string`}),` — tên hiển thị dễ đọc của CLI dùng trong thông báo lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`optionsKey: string`}),` — khóa trong `,c.jsx(n.code,{children:`providerOptions`}),` chứa cài đặt riêng của CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultCommand: string`}),` — lệnh thực thi CLI mặc định.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};