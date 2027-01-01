import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCliStream - Bộ thực thi CLI phát luồng NDJSON`}),`
`,c.jsx(t.h1,{id:`lớp-aiclistream`,children:`Lớp AiCliStream`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCliStream`}),` thực thi các yêu cầu phát luồng qua CLI (`,c.jsx(t.code,{children:`--output-format stream-json`}),`), giải mã các chunk UTF-8 của `,c.jsx(t.code,{children:`stdout`}),` và `,c.jsx(t.code,{children:`stderr`}),` thành từng dòng NDJSON, chuyển đổi sự kiện `,c.jsx(t.code,{children:`AiCliStreamAction`}),` sang `,c.jsx(t.code,{children:`ReadableStream<AiCliStreamPart>`}),` chuẩn Vercel AI SDK v4 và dừng tiến trình con sạch sẽ khi người dùng hủy, ngắt qua tín hiệu, quá giờ hoặc xảy ra lỗi phân tích/tiến trình.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao thức luồng Vercel AI SDK v4`}),` — phát tuần tự các phần `,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),` (bỏ qua `,c.jsx(t.code,{children:`id`}),` rỗng), `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),` và `,c.jsx(t.code,{children:`finish`}),` (kèm `,c.jsx(t.code,{children:`usage`}),` và `,c.jsx(t.code,{children:`finishReason`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đệm dòng & giải mã UTF-8 đa byte`}),` — dùng bộ giải mã `,c.jsx(t.code,{children:`TextDecoder('utf-8')`}),` có trạng thái cho cả `,c.jsx(t.code,{children:`stdout`}),` và `,c.jsx(t.code,{children:`stderr`}),` kết hợp bộ đệm dòng để tránh hỏng ký tự đa byte hoặc dòng NDJSON bị cắt ngang giữa các chunk `,c.jsx(t.code,{children:`Buffer`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ văn bản thuần, dự phòng & bảo toàn nội dung từng phần`}),` — xử lý dòng không phải JSON như đoạn văn bản thuần, dùng `,c.jsx(t.code,{children:`result.response`}),` nếu chưa có delta tăng dần và giữ lại văn bản đã phát nếu sự kiện `,c.jsx(t.code,{children:`result`}),` cuối cùng báo lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập lỗi & dọn dẹp không rò rỉ`}),` — bọc `,c.jsx(t.code,{children:`parser.parseStreamLine()`}),` bằng khối bắt lỗi, dừng duyệt các dòng còn lại ngay khi luồng đóng, dọn dẹp lũy đẳng các hook hủy/quá giờ, giải phóng tham chiếu tiến trình, gửi `,c.jsx(t.code,{children:`SIGTERM`}),` cho tiến trình con và bỏ qua sự kiện đến muộn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliStream(
  prompt: AiCliPrompt,
  processManager: AiCliProcess,
  parser: AiCliParser,
  descriptor: AiCliDescriptor
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt: AiCliPrompt`}),` — bộ tuần tự hóa prompt CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`processManager: AiCliProcess`}),` — trình quản lý vòng đời tiến trình con CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parser: AiCliParser`}),` — trình phân tích đầu ra CLI theo nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — bộ mô tả siêu dữ liệu nhà cung cấp CLI.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`execute`,children:c.jsx(t.code,{children:`execute`})}),`
`,c.jsxs(t.p,{children:[`Thực thi một lượt tạo văn bản phát luồng qua CLI `,c.jsx(t.code,{children:`--output-format stream-json`}),`, kiểm tra `,c.jsx(t.code,{children:`abortSignal`}),` trước và sau khi tải lười `,c.jsx(t.code,{children:`spawn`}),`, rồi trả về `,c.jsx(t.code,{children:`ReadableStream<AiCliStreamPart>`}),` trong `,c.jsx(t.code,{children:`AiCliStreamResult`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolvedModelId: string`}),` — mã định danh mô hình truyền cho `,c.jsx(t.code,{children:`--model`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — mã định danh mô hình báo cáo trong `,c.jsx(t.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callOptions: AiCliCallOptions`}),` — tùy chọn gọi Vercel AI SDK v4 (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiCliStreamResult>`}),` — kết quả luồng gồm `,c.jsx(t.code,{children:`{ stream }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  AiAntigravityCliConfig,
  AiAntigravityCliParser,
  AiCliProcess,
  AiCliPrompt,
  AiCliStream
} from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig()
const streamer = new AiCliStream(
  new AiCliPrompt(),
  new AiCliProcess(config),
  new AiAntigravityCliParser(),
  AI_ANTIGRAVITY_CLI_DESCRIPTOR
)

const { stream } = await streamer.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Phát luồng tóm tắt kiến trúc' }] }]
})
`})}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aiclistreamresult`,children:`AiCliStreamResult`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stream: ReadableStream<AiCliStreamPart>`}),` — luồng Web phát các phần tử chuẩn Vercel AI SDK v4.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Hợp kiểu các đối tượng phần tử luồng `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK v4 trả về bởi `,c.jsx(t.code,{children:`doStream()`}),` (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`finish`}),` và các phần tử liên quan).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclistreamstate`,children:`AiCliStreamState`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — bộ điều khiển luồng Web đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — mã định danh mô hình báo cáo trong `,c.jsx(t.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textBlockId: string`}),` — mã định danh khối văn bản (`,c.jsx(t.code,{children:`'text-0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`lineBuffer: string`}),` — bộ đệm dòng NDJSON chưa hoàn chỉnh đang chờ ký tự xuống dòng hoặc sự kiện đóng tiến trình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText: string`}),` — nội dung `,c.jsx(t.code,{children:`stderr`}),` UTF-8 đã thu thập để tạo thông báo lỗi khi mã thoát khác `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textStarted: boolean`}),` — đã phát `,c.jsx(t.code,{children:`text-start`}),` hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEmittedText: boolean`}),` — đã phát ít nhất một đoạn văn bản không rỗng hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closed: boolean`}),` — luồng đã đóng, bị hủy hoặc kết thúc với lỗi hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 có trạng thái cho các chunk `,c.jsx(t.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 có trạng thái cho các chunk `,c.jsx(t.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishStatus?: string`}),` — trạng thái kết thúc thô lấy từ sự kiện `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCliUsage`}),` — số liệu token đã chuẩn hóa lấy từ sự kiện `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeProcess?: ChildProcess`}),` — tham chiếu đến tiến trình con đang chạy (được giải phóng khi dọn dẹp).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeCleanup?: () => void`}),` — hàm dọn dẹp trình lắng nghe hủy và bộ đếm quá giờ (được giải phóng khi dọn dẹp).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};