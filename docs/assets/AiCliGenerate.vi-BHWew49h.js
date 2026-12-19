import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiCliGenerate - Bộ thực thi CLI không phát luồng`}),`
`,c.jsx(n.h1,{id:`lớp-aicligenerate`,children:`Lớp AiCliGenerate`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiCliGenerate`}),` thực thi các yêu cầu tạo văn bản không phát luồng qua CLI (`,c.jsx(n.code,{children:`--output-format json`}),`), giải mã UTF-8 đa byte theo luồng cho bộ đệm `,c.jsx(n.code,{children:`stdout`}),`/`,c.jsx(n.code,{children:`stderr`}),`, kiểm soát vòng đời hủy và hết thời gian chờ, đồng thời ủy quyền phân tích đầu ra cho lớp `,c.jsx(n.code,{children:`AiCliParser`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải mã UTF-8 theo luồng`}),` — sử dụng `,c.jsx(n.code,{children:`TextDecoder('utf-8')`}),` với `,c.jsx(n.code,{children:`{ stream: true }`}),` cho các chunk `,c.jsx(n.code,{children:`Buffer`}),`, `,c.jsx(n.code,{children:`Uint8Array`}),` và `,c.jsx(n.code,{children:`string`}),`, kèm bước xả bộ đệm khi `,c.jsx(n.code,{children:`close`}),` để ký tự tiếng Việt, Cyrillic, CJK và Emoji không bị lỗi khi bị cắt ngang giữa các chunk.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo vệ hủy trước khi chạy tiến trình`}),` — kiểm tra `,c.jsx(n.code,{children:`abortSignal`}),` cả trước và sau `,c.jsx(n.code,{children:`processManager.ensureSpawn()`}),` để không khởi chạy tiến trình con khi yêu cầu đã bị hủy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hoàn tất lũy đẳng & cách ly đồng thời`}),` — cấp phát trạng thái `,c.jsx(n.code,{children:`AiCliGenerateState`}),` riêng cho từng lượt gọi, dọn dẹp tài nguyên hủy/timeout khi kết thúc (`,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`abort`}),`, `,c.jsx(n.code,{children:`timeout`}),`), bỏ qua sự kiện đến muộn và chặn lỗi `,c.jsx(n.code,{children:`'error'`}),` chưa được xử lý khi tiến trình bị hủy đồng bộ ngay lúc khởi chạy.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến lỗi ủy quyền`}),` — chuyển tiếp lỗi `,c.jsx(n.code,{children:`aborted`}),`, `,c.jsx(n.code,{children:`timeout`}),`, `,c.jsx(n.code,{children:`processError`}),` và `,c.jsx(n.code,{children:`exit`}),` qua `,c.jsx(n.code,{children:`AiCliProcess`}),`, cùng lỗi trạng thái qua `,c.jsx(n.code,{children:`AiCliParser`}),` vào `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiCliGenerate(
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
`,c.jsxs(n.p,{children:[`Thực thi một lượt tạo văn bản không phát luồng qua CLI `,c.jsx(n.code,{children:`--output-format json`}),` và trả về `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` chuẩn Vercel AI SDK v4.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolvedModelId: string`}),` — mã định danh mô hình truyền cho `,c.jsx(n.code,{children:`--model`}),` (chuỗi rỗng dùng mô hình mặc định của CLI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — mã định danh mô hình ghi trong siêu dữ liệu phản hồi (ví dụ `,c.jsx(n.code,{children:`'default'`}),` khi gọi qua `,c.jsx(n.code,{children:`AiCli.createModel()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callOptions: AiCliCallOptions`}),` — tùy chọn gọi Vercel AI SDK v4 (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`abortSignal`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<AiCliGenerateResult>`}),` — kết quả tạo văn bản đã phân tích.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`aicligeneratestate`,children:`AiCliGenerateState`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`displayModelId: string`}),` — mã định danh mô hình ghi trong siêu dữ liệu phản hồi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutText: string`}),` — dữ liệu `,c.jsx(n.code,{children:`stdout`}),` đã thu thập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrText: string`}),` — dữ liệu `,c.jsx(n.code,{children:`stderr`}),` đã thu thập.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`settled: boolean`}),` — trạng thái cho biết promise tạo văn bản đã hoàn tất hay chưa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolve: (value: AiCliGenerateResult) => void`}),` — hàm callback hoàn tất promise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reject: (reason: Error) => void`}),` — hàm callback từ chối promise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stdoutDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 theo luồng cho chunk `,c.jsx(n.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stderrDecoder?: TextDecoder`}),` — bộ giải mã UTF-8 theo luồng cho chunk `,c.jsx(n.code,{children:`stderr`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup?: () => void`}),` — hàm dọn dẹp trình lắng nghe hủy và bộ đếm thời gian chờ.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};