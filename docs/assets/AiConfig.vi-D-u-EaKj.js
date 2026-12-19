import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiConfig - Trình quản lý cấu hình client`}),`
`,c.jsx(n.h1,{id:`lớp-aiconfig`,children:`Lớp AiConfig`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiConfig`}),` quản lý cấu hình thời gian chạy cho client `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`id`}),`, nén hình ảnh, giới hạn thử lại, ghi nhật ký và các tùy chọn gọi Vercel AI SDK). Lớp cô lập trạng thái nội bộ thông qua sao chép nông và thông báo cho các trình quản lý phụ thuộc (như `,c.jsx(n.code,{children:`AiModel`}),`) qua `,c.jsx(n.code,{children:`onInvalidate`}),` mỗi khi thiết lập thay đổi.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập bản sao cấu hình`}),` — sao chép các đối tượng đầu vào và đầu ra (`,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`options`}),`, bao gồm `,c.jsx(n.code,{children:`stopSequences`}),` và các khóa cấp cao nhất của `,c.jsx(n.code,{children:`providerOptions`}),`) để các thay đổi bên ngoài không làm biến đổi âm thầm trạng thái nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hủy bộ nhớ đệm theo mức độ`}),` — gọi `,c.jsx(n.code,{children:`onInvalidate(true)`}),` khi thay đổi thông số kết nối (`,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`set`}),`) và `,c.jsx(n.code,{children:`onInvalidate(false)`}),` cho các cập nhật nhẹ (`,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị mặc định số học & ghi nhật ký an toàn`}),` — chuẩn hóa `,c.jsx(n.code,{children:`maxRetries`}),` và `,c.jsx(n.code,{children:`timeoutMs`}),` trước các giá trị âm, thập phân, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),` và định dạng chuỗi `,c.jsx(n.code,{children:`getDetails()`}),` an toàn mà không làm lộ `,c.jsx(n.code,{children:`key`}),` hay `,c.jsx(n.code,{children:`headers`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gọi nối tiếp & xóa giá trị`}),` — mọi setter đều trả về `,c.jsx(n.code,{children:`this`}),`, và các trường kết nối tùy chọn có thể được xóa bằng cách gọi setter không có tham số.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiConfig(
  config?: AiConfigOptions,
  onInvalidate?: (resetClient?: boolean) => void
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfigOptions = {}`}),` — các tùy chọn cấu hình ban đầu cho AI client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onInvalidate?: (resetClient?: boolean) => void`}),` — hàm callback tùy chọn được gọi sau khi cập nhật (`,c.jsx(n.code,{children:`true`}),` yêu cầu khởi tạo lại provider client; `,c.jsx(n.code,{children:`false`}),` cho phép tái sử dụng).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCompress(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi tính năng nén hình ảnh đang được bật (`,c.jsx(n.code,{children:`compress`}),` khác `,c.jsx(n.code,{children:`undefined`}),` và `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLogger(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi ghi nhật ký chẩn đoán đang được bật (`,c.jsx(n.code,{children:`logger !== false`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-cấu-hình`,children:`Đọc cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): AiConfigOptions`}),` — Trả về bản sao nông độc lập của đối tượng cấu hình hiện tại kèm bản sao của `,c.jsx(n.code,{children:`options`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBaseURL(): string | undefined`}),` — Trả về URL gốc tùy chỉnh của nhà cung cấp nếu đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCompress(): AiImageCompressOptions`}),` — Trả về bản sao nông của tùy chọn nén hình ảnh, hoặc `,c.jsx(n.code,{children:`{}`}),` khi bị tắt hoặc đặt dạng boolean.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetails(): string`}),` — Trả về chuỗi `,c.jsx(n.code,{children:`options`}),` đã định dạng (ví dụ: `,c.jsx(n.code,{children:`' (temperature: 0.3)'`}),`) cho ghi nhật ký chẩn đoán, bỏ qua các mục `,c.jsx(n.code,{children:`undefined`}),` và xử lý an toàn các giá trị không thể tuần tự hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHeaders(): Record<string, string> | undefined`}),` — Trả về bản sao nông của các HTTP header tùy chỉnh nếu đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getId(): string | undefined`}),` — Trả về mã định danh bộ nhớ đệm nhà cung cấp duy nhất nếu đã đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKey(): string | undefined`}),` — Trả về khóa API của nhà cung cấp nếu đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLoggerOption`}),` — Trả về thiết lập logger hiện hành (`,c.jsx(n.code,{children:`true`}),`, `,c.jsx(n.code,{children:`false`}),` hoặc hàm xử lý tùy chỉnh; mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxRetries(): number`}),` — Trả về số lần thử lại nguyên không âm đã chuẩn hóa (`,c.jsx(n.code,{children:`0`}),` cho giá trị âm, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),` hoặc chưa thiết lập).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): string | undefined`}),` — Trả về mã định danh mô hình nếu đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): AiCallOptions`}),` — Trả về bản sao nông của các tùy chọn gọi và `,c.jsx(n.code,{children:`providerOptions`}),` bổ sung cho Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProvider(): string | undefined`}),` — Trả về tên nhà cung cấp đã đăng ký trong `,c.jsx(n.code,{children:`AiProviders`}),` nếu đã đặt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Trả về thời gian chờ yêu cầu nguyên dương đã chuẩn hóa theo mili-giây, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu chưa đặt hoặc không dương.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-cấu-hình`,children:`Cập nhật cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(config?: AiConfigOptions): this`}),` — Thay thế toàn bộ cấu hình (mặc định `,c.jsx(n.code,{children:`{}`}),`) và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setBaseURL(baseURL?: string): this`}),` — Đặt hoặc xóa URL gốc tùy chỉnh của nhà cung cấp và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCompress(compress?: AiImageCompressOptions | boolean): this`}),` — Bật (mặc định `,c.jsx(n.code,{children:`true`}),`), cấu hình hoặc tắt (`,c.jsx(n.code,{children:`false`}),`) nén hình ảnh và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers?: Record<string, string>): this`}),` — Đặt hoặc xóa các HTTP header tùy chỉnh (có sao chép) và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setId(id?: string): this`}),` — Đặt hoặc xóa mã định danh bộ nhớ đệm nhà cung cấp duy nhất và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key?: string): this`}),` — Đặt hoặc xóa khóa API của nhà cung cấp và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLogger(logger?: AiLoggerOption): this`}),` — Bật (mặc định `,c.jsx(n.code,{children:`true`}),`), tắt (`,c.jsx(n.code,{children:`false`}),`) hoặc thay thế hàm xử lý ghi nhật ký và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMaxRetries(maxRetries?: number): this`}),` — Đặt hoặc đặt lại (mặc định `,c.jsx(n.code,{children:`0`}),`) số lần thử lại tối đa khi tạo nội dung thất bại và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model?: string): this`}),` — Đặt hoặc xóa mã định danh mô hình mục tiêu và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: AiCallOptions): this`}),` — Thay thế các tùy chọn tạo nội dung và nhà cung cấp bổ sung (mặc định `,c.jsx(n.code,{children:`{}`}),`) và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setProvider(provider?: string): this`}),` — Đặt hoặc xóa tên nhà cung cấp đang hoạt động và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: number): this`}),` — Đặt hoặc xóa thời gian chờ yêu cầu theo mili-giây mà không đặt lại client và kích hoạt `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig } from '@dxtmisha/ai'

const config = new AiConfig(
  {
    provider: 'openai',
    key: process.env.OPENAI_API_KEY,
    model: 'gpt-4o',
    maxRetries: 2,
    options: { temperature: 0.3 }
  },
  (resetClient) => {
    console.log('Cấu hình đã cập nhật, đặt lại client:', resetClient)
  }
)

config
  .setModel('gpt-4.1')
  .setCompress({ maxSize: 1280, mime: 'image/webp' })

console.log(config.getModel())   // 'gpt-4.1'
console.log(config.getDetails()) // ' (temperature: 0.3)'
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiconfigoptions`,children:`AiConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Mã định danh duy nhất tùy chọn để lưu bộ nhớ đệm thực thể nhà cung cấp trong `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — Tên nhà cung cấp đã đăng ký trong `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — Khóa API của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Mã định danh mô hình mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — URL gốc API tùy chỉnh của nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Các HTTP header tùy chỉnh cho yêu cầu tới nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Tùy chọn hoặc công tắc nén hình ảnh (`,c.jsx(n.code,{children:`true`}),` cho mặc định, `,c.jsx(n.code,{children:`false`}),` để tắt).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxRetries?: number`}),` — Số lần thử lại tối đa khi tạo nội dung thất bại (mặc định `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Thời gian chờ yêu cầu tùy chọn theo mili-giây.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger?: AiLoggerOption`}),` — Công tắc logger (`,c.jsx(n.code,{children:`true`}),` / `,c.jsx(n.code,{children:`false`}),`) hoặc hàm xử lý tùy chỉnh (mặc định `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Các tùy chọn bổ sung của Vercel AI SDK và `,c.jsx(n.code,{children:`providerOptions`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};