import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiCliGenerate - Bộ thực thi CLI không phát luồng`}),`
`,c.jsx(t.h1,{id:`lớp-aicligenerate`,children:`Lớp AiCliGenerate`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiCliGenerate`}),` thực thi các yêu cầu tạo văn bản không phát luồng qua CLI (`,c.jsx(t.code,{children:`--output-format json`}),`), giải mã UTF-8 đa byte theo luồng cho bộ đệm `,c.jsx(t.code,{children:`stdout`}),`/`,c.jsx(t.code,{children:`stderr`}),`, kiểm soát vòng đời hủy và hết thời gian chờ, đồng thời ủy quyền phân tích đầu ra cho lớp `,c.jsx(t.code,{children:`AiCliParser`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải mã UTF-8 theo luồng`}),` — sử dụng `,c.jsx(t.code,{children:`TextDecoder('utf-8')`}),` với `,c.jsx(t.code,{children:`{ stream: true }`}),` cho các chunk `,c.jsx(t.code,{children:`Buffer`}),`, `,c.jsx(t.code,{children:`Uint8Array`}),` và `,c.jsx(t.code,{children:`string`}),`, kèm bước xả bộ đệm khi `,c.jsx(t.code,{children:`close`}),` để ký tự tiếng Việt, Cyrillic, CJK và Emoji không bị lỗi khi bị cắt ngang giữa các chunk.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo vệ hủy trước khi chạy tiến trình`}),` — kiểm tra `,c.jsx(t.code,{children:`abortSignal`}),` cả trước và sau `,c.jsx(t.code,{children:`processManager.ensureSpawn()`}),` để không khởi chạy tiến trình con khi yêu cầu đã bị hủy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hoàn tất lũy đẳng & cách ly đồng thời`}),` — cấp phát trạng thái `,c.jsx(t.code,{children:`AiCliGenerateState`}),` riêng cho từng lượt gọi, dọn dẹp tài nguyên hủy/timeout khi kết thúc (`,c.jsx(t.code,{children:`close`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`abort`}),`, `,c.jsx(t.code,{children:`timeout`}),`), bỏ qua sự kiện đến muộn và chặn lỗi `,c.jsx(t.code,{children:`'error'`}),` chưa được xử lý khi tiến trình bị hủy đồng bộ ngay lúc khởi chạy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định tuyến lỗi ủy quyền`}),` — chuyển tiếp lỗi `,c.jsx(t.code,{children:`aborted`}),`, `,c.jsx(t.code,{children:`timeout`}),`, `,c.jsx(t.code,{children:`processError`}),` và `,c.jsx(t.code,{children:`exit`}),` qua `,c.jsx(t.code,{children:`AiCliProcess`}),`, cùng lỗi trạng thái qua `,c.jsx(t.code,{children:`AiCliParser`}),` vào `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiCliGenerate(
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
`,c.jsxs(t.p,{children:[`Thực thi một lượt tạo văn bản không phát luồng qua CLI `,c.jsx(t.code,{children:`--output-format json`}),` và trả về `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolvedModelId: string`}),` — mã định danh mô hình truyền cho `,c.jsx(t.code,{children:`--model`}),` (chuỗi rỗng dùng mô hình mặc định của CLI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — mã định danh mô hình ghi trong siêu dữ liệu phản hồi (ví dụ `,c.jsx(t.code,{children:`'default'`}),` khi gọi qua `,c.jsx(t.code,{children:`AiCli.createModel()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callOptions: AiCliCallOptions`}),` — tùy chọn gọi Vercel AI SDK v4 (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`abortSignal`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<AiCliGenerateResult>`}),` — kết quả tạo văn bản đã phân tích.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AI_ANTIGRAVITY_CLI_DESCRIPTOR,
  AiAntigravityCliConfig,
  AiAntigravityCliParser,
  AiCliGenerate,
  AiCliProcess,
  AiCliPrompt
} from '@dxtmisha/ai'

const config = new AiAntigravityCliConfig()
const generator = new AiCliGenerate(
  new AiCliPrompt(),
  new AiCliProcess(config),
  new AiAntigravityCliParser(),
  AI_ANTIGRAVITY_CLI_DESCRIPTOR
)

const result = await generator.execute('gemini-4-hydrogen', 'gemini-4-hydrogen', {
  prompt: [{ role: 'user', content: [{ type: 'text', text: 'Giải thích async iterator' }] }]
})
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`aicligeneratestate`,children:`AiCliGenerateState`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`displayModelId: string`}),` — mã định danh mô hình ghi trong siêu dữ liệu phản hồi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutText: string`}),` — dữ liệu `,c.jsx(t.code,{children:`stdout`}),` đã thu thập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrText: string`}),` — dữ liệu `,c.jsx(t.code,{children:`stderr`}),` đã thu thập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`settled: boolean`}),` — trạng thái cho biết promise tạo văn bản đã hoàn tất hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolve: (value: AiCliGenerateResult) => void`}),` — hàm callback hoàn tất promise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reject: (reason: Error) => void`}),` — hàm callback từ chối promise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stdoutDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 theo luồng cho chunk `,c.jsx(t.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stderrDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 theo luồng cho chunk `,c.jsx(t.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup?: () => void`}),` — hàm dọn dẹp trình lắng nghe hủy và bộ đếm thời gian chờ.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};