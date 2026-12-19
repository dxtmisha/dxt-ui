import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiLogger - Trình ghi nhật ký chẩn đoán`}),`
`,c.jsx(n.h1,{id:`lớp-ailogger`,children:`Lớp AiLogger`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiLogger`}),` quản lý việc ghi nhật ký chẩn đoán (`,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`log`}),`) cho `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` dựa trên cấu hình `,c.jsx(n.code,{children:`logger`}),` hiện hành trong `,c.jsx(n.code,{children:`AiConfig`}),`. Lớp tự động thêm tiền tố `,c.jsx(n.code,{children:`[Ai]`}),` và chuyển tiếp bản ghi tới `,c.jsx(n.code,{children:`console`}),`, hàm xử lý tùy chỉnh `,c.jsx(n.code,{children:`AiLoggerHandler`}),` hoặc tắt đầu ra khi bị vô hiệu hóa.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Liên kết cấu hình động`}),` — đọc `,c.jsx(n.code,{children:`config.getLogger()`}),` ở mỗi lần gọi nên việc bật/tắt `,c.jsx(n.code,{children:`logger`}),` lúc chạy có hiệu lực ngay lập tức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình xử lý đầu ra linh hoạt`}),` — hỗ trợ `,c.jsx(n.code,{children:`true`}),` (`,c.jsx(n.code,{children:`console.log`}),` / `,c.jsx(n.code,{children:`console.error`}),` mặc định), `,c.jsx(n.code,{children:`false`}),` (im lặng) hoặc hàm tùy chỉnh `,c.jsx(n.code,{children:`(level, message, ...args) => void`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiền tố nhất quán`}),` — tự động thêm `,c.jsx(n.code,{children:`[Ai]`}),` vào mọi thông điệp chẩn đoán và giữ nguyên các tham số bổ sung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn SSR`}),` — không phụ thuộc API trình duyệt, không có listener hay trạng thái toàn cục.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiLogger(config: AiConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — trình quản lý cấu hình AI client cung cấp thiết lập `,c.jsx(n.code,{children:`logger`}),` đang hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error(message: string, ...args: unknown[]): void`}),` — Ghi thông điệp lỗi (mức `,c.jsx(n.code,{children:`'error'`}),`) khi ghi nhật ký đang bật.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`log(message: string, ...args: unknown[]): void`}),` — Ghi thông điệp thông tin (mức `,c.jsx(n.code,{children:`'log'`}),`) khi ghi nhật ký đang bật.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiLogger } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`ailoglevel`,children:`AiLogLevel`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'log' | 'error'`}),` — Các mức ghi nhật ký chẩn đoán được hỗ trợ.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailoggerhandler`,children:`AiLoggerHandler`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(level: AiLogLevel, message: string, ...args: unknown[]) => void`}),` — Chữ ký hàm xử lý nhật ký tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailoggeroption`,children:`AiLoggerOption`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean | AiLoggerHandler`}),` — Bật ghi ra console mặc định (`,c.jsx(n.code,{children:`true`}),`), tắt ghi nhật ký (`,c.jsx(n.code,{children:`false`}),`) hoặc chỉ định hàm xử lý tùy chỉnh.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};