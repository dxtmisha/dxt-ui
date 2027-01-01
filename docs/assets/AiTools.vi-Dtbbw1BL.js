import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/Classes/AiTools - Trình quản lý công cụ & vòng lặp`}),`
`,c.jsx(t.h1,{id:`lớp-aitools`,children:`Lớp AiTools`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`AiTools`}),` quản lý `,c.jsxs(t.strong,{children:[`các công cụ Vercel AI SDK (`,c.jsx(t.code,{children:`ToolSet`}),`)`]}),`, `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`toolChoice`})}),` và `,c.jsxs(t.strong,{children:[`điều kiện dừng nhiều bước `,c.jsx(t.code,{children:`stopWhen`})]}),` cho cả client `,c.jsx(t.code,{children:`AiSingle`}),` và `,c.jsx(t.code,{children:`AiChat`}),`. Khi công cụ được đăng ký mà không chỉ định `,c.jsx(t.code,{children:`stopWhen`}),`, `,c.jsx(t.code,{children:`AiTools`}),` tự động áp dụng `,c.jsx(t.code,{children:`stepCountIs(5)`}),` để kết quả thực thi công cụ được gửi lại mô hình nhằm tạo câu trả lời hoàn chỉnh.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mặc định nhiều bước tự động`}),` — mặc định dùng `,c.jsx(t.code,{children:`stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`}),` (`,c.jsx(t.code,{children:`5`}),` bước) khi có công cụ hoạt động, ngăn việc dừng sớm ngay sau bước gọi hàm đầu tiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Đầu vào `,c.jsx(t.code,{children:`stopWhen`}),` linh hoạt`]}),` — chấp nhận số nguyên dương chỉ số bước (chuẩn hóa qua `,c.jsx(t.code,{children:`stepCountIs`}),`), một `,c.jsx(t.code,{children:`StopCondition`}),` hoặc `,c.jsx(t.code,{children:`ReadonlyArray<StopCondition>`}),` (hỗ trợ `,c.jsx(t.code,{children:`as const`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập trạng thái & chống ô nhiễm prototype`}),` — sao chép nông bộ công cụ, mảng `,c.jsx(t.code,{children:`stopWhen`}),` và đối tượng `,c.jsx(t.code,{children:`toolChoice`}),`, đồng thời chặn các khóa nguy hiểm (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truyền qua sạch khi rỗng`}),` — `,c.jsx(t.code,{children:`toCallParams()`}),` trả về `,c.jsx(t.code,{children:`{}`}),` khi chưa cấu hình công cụ hoặc điều kiện dừng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiTools(
  tools?: ToolSet,
  stopWhen?: AiStopWhen,
  toolChoice?: ToolChoice<ToolSet>
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tools?: ToolSet`}),` — tập hợp các định nghĩa công cụ Vercel AI SDK ban đầu (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stopWhen?: AiStopWhen`}),` — số bước nguyên dương, `,c.jsx(t.code,{children:`StopCondition`}),` hoặc `,c.jsx(t.code,{children:`StopCondition[]`}),` (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — chiến lược chọn công cụ (`,c.jsx(t.code,{children:`'auto'`}),`, `,c.jsx(t.code,{children:`'none'`}),`, `,c.jsx(t.code,{children:`'required'`}),` hoặc `,c.jsx(t.code,{children:`{ type: 'tool', toolName }`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEmpty(): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi chưa có công cụ nào được đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(name: string): boolean`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` khi công cụ có tên `,c.jsx(t.code,{children:`name`}),` đã được đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-công-cụ--thiết-lập`,children:`Đọc công cụ & thiết lập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ToolSet`}),` — Trả về bản sao nông của toàn bộ các công cụ đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getNames(): string[]`}),` — Trả về mảng tên các công cụ đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStopWhen(): AiStopWhen | undefined`}),` — Trả về giá trị `,c.jsx(t.code,{children:`stopWhen`}),` đã cấu hình (sao chép mảng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getToolChoice(): ToolChoice<ToolSet> | undefined`}),` — Trả về chiến lược `,c.jsx(t.code,{children:`toolChoice`}),` đã cấu hình (sao chép đối tượng).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-công-cụ--thiết-lập`,children:`Cập nhật công cụ & thiết lập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(tools?: ToolSet): this`}),` — Thay thế toàn bộ công cụ bằng bản sao nông của `,c.jsx(t.code,{children:`tools`}),` (mặc định `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStopWhen(stopWhen?: AiStopWhen): this`}),` — Thiết lập hoặc xóa điều kiện dừng / giới hạn số bước.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setToolChoice(toolChoice?: ToolChoice<ToolSet>): this`}),` — Thiết lập hoặc xóa chiến lược chọn công cụ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(name: string, definition: ToolSet[string]): this`}),` — Đăng ký hoặc thay thế một công cụ theo tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(tools: ToolSet): this`}),` — Gộp nhiều định nghĩa công cụ vào bộ đăng ký hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(name: string): this`}),` — Xóa một công cụ theo tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa toàn bộ công cụ, `,c.jsx(t.code,{children:`stopWhen`}),` và `,c.jsx(t.code,{children:`toolChoice`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`tuần-tự-hóa-cho-sdk`,children:`Tuần tự hóa cho SDK`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCallParams(): AiToolCallParams`}),` — Tạo đối tượng `,c.jsx(t.code,{children:`{ tools?, toolChoice?, stopWhen? }`}),` sẵn sàng truyền vào `,c.jsx(t.code,{children:`generateText()`}),` hoặc `,c.jsx(t.code,{children:`streamText()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { jsonSchema, tool } from 'ai'
import { AiChat, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const chat = new AiChat({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o'
})

chat.getTools()
  .add('checkOrder', tool({
    description: 'Kiểm tra trạng thái giao hàng theo mã đơn',
    inputSchema: jsonSchema<{ orderId: string }>({
      type: 'object',
      properties: { orderId: { type: 'string' } },
      required: ['orderId']
    }),
    execute: async ({ orderId }) => ({ orderId, status: 'shipped' })
  }))
  .setStopWhen(4)

const answer = await chat.send('Đơn hàng #1042 đang ở đâu?')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};