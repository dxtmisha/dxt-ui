import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCliStream - Bộ thực thi CLI phát luồng NDJSON`}),`
`,c.jsx(n.h1,{id:`lớp-aiclistream`,children:`Lớp AiCliStream`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCliStream`}),` thực thi các yêu cầu phát luồng qua CLI (`,c.jsx(n.code,{children:`--output-format stream-json`}),`), giải mã các chunk UTF-8 của `,c.jsx(n.code,{children:`stdout`}),` và `,c.jsx(n.code,{children:`stderr`}),` thành từng dòng NDJSON, chuyển đổi sự kiện `,c.jsx(n.code,{children:`AiCliStreamAction`}),` sang `,c.jsx(n.code,{children:`ReadableStream<AiCliStreamPart>`}),` chuẩn Vercel AI SDK v4 và dừng tiến trình con sạch sẽ khi người dùng hủy, ngắt qua tín hiệu, quá giờ hoặc xảy ra lỗi phân tích/tiến trình.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giao thức luồng Vercel AI SDK v4`}),` — phát tuần tự các phần `,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),` (bỏ qua `,c.jsx(n.code,{children:`id`}),` rỗng), `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),` và `,c.jsx(n.code,{children:`finish`}),` (kèm `,c.jsx(n.code,{children:`usage`}),` và `,c.jsx(n.code,{children:`finishReason`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Đệm dòng & giải mã UTF-8 đa byte`}),` — dùng bộ giải mã `,c.jsx(n.code,{children:`TextDecoder('utf-8')`}),` có trạng thái cho cả `,c.jsx(n.code,{children:`stdout`}),` và `,c.jsx(n.code,{children:`stderr`}),` kết hợp bộ đệm dòng để tránh hỏng ký tự đa byte hoặc dòng NDJSON bị cắt ngang giữa các chunk `,c.jsx(n.code,{children:`Buffer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ văn bản thuần, dự phòng & bảo toàn nội dung từng phần`}),` — xử lý dòng không phải JSON như đoạn văn bản thuần, dùng `,c.jsx(n.code,{children:`result.response`}),` nếu chưa có delta tăng dần và giữ lại văn bản đã phát nếu sự kiện `,c.jsx(n.code,{children:`result`}),` cuối cùng báo lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập lỗi & dọn dẹp không rò rỉ`}),` — bọc `,c.jsx(n.code,{children:`parser.parseStreamLine()`}),` bằng khối bắt lỗi, dừng duyệt các dòng còn lại ngay khi luồng đóng, dọn dẹp lũy đẳng các hook hủy/quá giờ, giải phóng tham chiếu tiến trình, gửi `,c.jsx(n.code,{children:`SIGTERM`}),` cho tiến trình con và bỏ qua sự kiện đến muộn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliStream(
  prompt: AiCliPrompt,
  processManager: AiCliProcess,
  parser: AiCliParser,
  descriptor: AiCliDescriptor
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt: AiCliPrompt`}),` — bộ tuần tự hóa prompt CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`processManager: AiCliProcess`}),` — trình quản lý vòng đời tiến trình con CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parser: AiCliParser`}),` — trình phân tích đầu ra CLI theo nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — bộ mô tả siêu dữ liệu nhà cung cấp CLI.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`execute`,children:c.jsx(n.code,{children:`execute`})}),`
`,c.jsxs(n.p,{children:[`Thực thi một lượt tạo văn bản phát luồng qua CLI `,c.jsx(n.code,{children:`--output-format stream-json`}),`, kiểm tra `,c.jsx(n.code,{children:`abortSignal`}),` trước và sau khi tải lười `,c.jsx(n.code,{children:`spawn`}),`, rồi trả về `,c.jsx(n.code,{children:`ReadableStream<AiCliStreamPart>`}),` trong `,c.jsx(n.code,{children:`AiCliStreamResult`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolvedModelId: string`}),` — mã định danh mô hình truyền cho `,c.jsx(n.code,{children:`--model`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — mã định danh mô hình báo cáo trong `,c.jsx(n.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callOptions: AiCliCallOptions`}),` — tùy chọn gọi Vercel AI SDK v4 (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiCliStreamResult>`}),` — kết quả luồng gồm `,c.jsx(n.code,{children:`{ stream }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aiclistreamresult`,children:`AiCliStreamResult`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stream: ReadableStream<AiCliStreamPart>`}),` — luồng Web phát các phần tử chuẩn Vercel AI SDK v4.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Hợp kiểu các đối tượng phần tử luồng `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK v4 trả về bởi `,c.jsx(n.code,{children:`doStream()`}),` (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, `,c.jsx(n.code,{children:`finish`}),` và các phần tử liên quan).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclistreamstate`,children:`AiCliStreamState`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — bộ điều khiển luồng Web đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — mã định danh mô hình báo cáo trong `,c.jsx(n.code,{children:`response-metadata`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textBlockId: string`}),` — mã định danh khối văn bản (`,c.jsx(n.code,{children:`'text-0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lineBuffer: string`}),` — bộ đệm dòng NDJSON chưa hoàn chỉnh đang chờ ký tự xuống dòng hoặc sự kiện đóng tiến trình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText: string`}),` — nội dung `,c.jsx(n.code,{children:`stderr`}),` UTF-8 đã thu thập để tạo thông báo lỗi khi mã thoát khác `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textStarted: boolean`}),` — đã phát `,c.jsx(n.code,{children:`text-start`}),` hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEmittedText: boolean`}),` — đã phát ít nhất một đoạn văn bản không rỗng hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closed: boolean`}),` — luồng đã đóng, bị hủy hoặc kết thúc với lỗi hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 có trạng thái cho các chunk `,c.jsx(n.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 có trạng thái cho các chunk `,c.jsx(n.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishStatus?: string`}),` — trạng thái kết thúc thô lấy từ sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCliUsage`}),` — số liệu token đã chuẩn hóa lấy từ sự kiện `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeProcess?: ChildProcess`}),` — tham chiếu đến tiến trình con đang chạy (được giải phóng khi dọn dẹp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeCleanup?: () => void`}),` — hàm dọn dẹp trình lắng nghe hủy và bộ đếm quá giờ (được giải phóng khi dọn dẹp).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};