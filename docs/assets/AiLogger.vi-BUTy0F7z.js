import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiLogger - Trình ghi nhật ký chẩn đoán`}),`
`,c.jsx(t.h1,{id:`lớp-ailogger`,children:`Lớp AiLogger`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiLogger`}),` quản lý việc ghi nhật ký chẩn đoán (`,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`log`}),`) cho `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` dựa trên cấu hình `,c.jsx(t.code,{children:`logger`}),` hiện hành trong `,c.jsx(t.code,{children:`AiConfig`}),`. Lớp tự động thêm tiền tố `,c.jsx(t.code,{children:`[Ai]`}),` và chuyển tiếp bản ghi tới `,c.jsx(t.code,{children:`console`}),`, hàm xử lý tùy chỉnh `,c.jsx(t.code,{children:`AiLoggerHandler`}),` hoặc tắt đầu ra khi bị vô hiệu hóa.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Liên kết cấu hình động`}),` — đọc `,c.jsx(t.code,{children:`config.getLogger()`}),` ở mỗi lần gọi nên việc bật/tắt `,c.jsx(t.code,{children:`logger`}),` lúc chạy có hiệu lực ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình xử lý đầu ra linh hoạt`}),` — hỗ trợ `,c.jsx(t.code,{children:`true`}),` (`,c.jsx(t.code,{children:`console.log`}),` / `,c.jsx(t.code,{children:`console.error`}),` mặc định), `,c.jsx(t.code,{children:`false`}),` (im lặng) hoặc hàm tùy chỉnh `,c.jsx(t.code,{children:`(level, message, ...args) => void`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiền tố nhất quán`}),` — tự động thêm `,c.jsx(t.code,{children:`[Ai]`}),` vào mọi thông điệp chẩn đoán và giữ nguyên các tham số bổ sung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn SSR`}),` — không phụ thuộc API trình duyệt, không có listener hay trạng thái toàn cục.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiLogger(config: AiConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình AI client cung cấp thiết lập `,c.jsx(t.code,{children:`logger`}),` đang hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error(message: string, ...args: unknown[]): void`}),` — Ghi thông điệp lỗi (mức `,c.jsx(t.code,{children:`'error'`}),`) khi ghi nhật ký đang bật.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`log(message: string, ...args: unknown[]): void`}),` — Ghi thông điệp thông tin (mức `,c.jsx(t.code,{children:`'log'`}),`) khi ghi nhật ký đang bật.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger } from '@dxtmisha/ai'

const config = new AiConfig({
  logger: (level, message, ...args) => {
    console[level](\`[Custom:\${level}] \${message}\`, ...args)
  }
})

const logger = new AiLogger(config)
logger.log('Đã khởi tạo client')
logger.error('Yêu cầu thất bại', { status: 500 })

config.setLogger(false)
logger.log('Thông điệp này sẽ bị ẩn')
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`ailoglevel`,children:`AiLogLevel`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'log' | 'error'`}),` — Các mức ghi nhật ký chẩn đoán được hỗ trợ.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailoggerhandler`,children:`AiLoggerHandler`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(level: AiLogLevel, message: string, ...args: unknown[]) => void`}),` — Chữ ký hàm xử lý nhật ký tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailoggeroption`,children:`AiLoggerOption`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`boolean | AiLoggerHandler`}),` — Bật ghi ra console mặc định (`,c.jsx(t.code,{children:`true`}),`), tắt ghi nhật ký (`,c.jsx(t.code,{children:`false`}),`) hoặc chỉ định hàm xử lý tùy chỉnh.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};