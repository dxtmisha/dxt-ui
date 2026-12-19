import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/Classes/AiTools - Trình quản lý công cụ & vòng lặp`}),`
`,c.jsx(n.h1,{id:`lớp-aitools`,children:`Lớp AiTools`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`AiTools`}),` quản lý `,c.jsxs(n.strong,{children:[`các công cụ Vercel AI SDK (`,c.jsx(n.code,{children:`ToolSet`}),`)`]}),`, `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`toolChoice`})}),` và `,c.jsxs(n.strong,{children:[`điều kiện dừng nhiều bước `,c.jsx(n.code,{children:`stopWhen`})]}),` cho cả client `,c.jsx(n.code,{children:`AiSingle`}),` và `,c.jsx(n.code,{children:`AiChat`}),`. Khi công cụ được đăng ký mà không chỉ định `,c.jsx(n.code,{children:`stopWhen`}),`, `,c.jsx(n.code,{children:`AiTools`}),` tự động áp dụng `,c.jsx(n.code,{children:`stepCountIs(5)`}),` để kết quả thực thi công cụ được gửi lại mô hình nhằm tạo câu trả lời hoàn chỉnh.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mặc định nhiều bước tự động`}),` — mặc định dùng `,c.jsx(n.code,{children:`stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`}),` (`,c.jsx(n.code,{children:`5`}),` bước) khi có công cụ hoạt động, ngăn việc dừng sớm ngay sau bước gọi hàm đầu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Đầu vào `,c.jsx(n.code,{children:`stopWhen`}),` linh hoạt`]}),` — chấp nhận số nguyên dương chỉ số bước (chuẩn hóa qua `,c.jsx(n.code,{children:`stepCountIs`}),`), một `,c.jsx(n.code,{children:`StopCondition`}),` hoặc `,c.jsx(n.code,{children:`ReadonlyArray<StopCondition>`}),` (hỗ trợ `,c.jsx(n.code,{children:`as const`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập trạng thái & chống ô nhiễm prototype`}),` — sao chép nông bộ công cụ, mảng `,c.jsx(n.code,{children:`stopWhen`}),` và đối tượng `,c.jsx(n.code,{children:`toolChoice`}),`, đồng thời chặn các khóa nguy hiểm (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truyền qua sạch khi rỗng`}),` — `,c.jsx(n.code,{children:`toCallParams()`}),` trả về `,c.jsx(n.code,{children:`{}`}),` khi chưa cấu hình công cụ hoặc điều kiện dừng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiTools(
  tools?: ToolSet,
  stopWhen?: AiStopWhen,
  toolChoice?: ToolChoice<ToolSet>
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tools?: ToolSet`}),` — tập hợp các định nghĩa công cụ Vercel AI SDK ban đầu (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stopWhen?: AiStopWhen`}),` — số bước nguyên dương, `,c.jsx(n.code,{children:`StopCondition`}),` hoặc `,c.jsx(n.code,{children:`StopCondition[]`}),` (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toolChoice?: ToolChoice<ToolSet>`}),` — chiến lược chọn công cụ (`,c.jsx(n.code,{children:`'auto'`}),`, `,c.jsx(n.code,{children:`'none'`}),`, `,c.jsx(n.code,{children:`'required'`}),` hoặc `,c.jsx(n.code,{children:`{ type: 'tool', toolName }`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEmpty(): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi chưa có công cụ nào được đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(name: string): boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` khi công cụ có tên `,c.jsx(n.code,{children:`name`}),` đã được đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-công-cụ--thiết-lập`,children:`Đọc công cụ & thiết lập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ToolSet`}),` — Trả về bản sao nông của toàn bộ các công cụ đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getNames(): string[]`}),` — Trả về mảng tên các công cụ đã đăng ký.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStopWhen(): AiStopWhen | undefined`}),` — Trả về giá trị `,c.jsx(n.code,{children:`stopWhen`}),` đã cấu hình (sao chép mảng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getToolChoice(): ToolChoice<ToolSet> | undefined`}),` — Trả về chiến lược `,c.jsx(n.code,{children:`toolChoice`}),` đã cấu hình (sao chép đối tượng).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cập-nhật-công-cụ--thiết-lập`,children:`Cập nhật công cụ & thiết lập`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(tools?: ToolSet): this`}),` — Thay thế toàn bộ công cụ bằng bản sao nông của `,c.jsx(n.code,{children:`tools`}),` (mặc định `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStopWhen(stopWhen?: AiStopWhen): this`}),` — Thiết lập hoặc xóa điều kiện dừng / giới hạn số bước.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setToolChoice(toolChoice?: ToolChoice<ToolSet>): this`}),` — Thiết lập hoặc xóa chiến lược chọn công cụ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(name: string, definition: ToolSet[string]): this`}),` — Đăng ký hoặc thay thế một công cụ theo tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(tools: ToolSet): this`}),` — Gộp nhiều định nghĩa công cụ vào bộ đăng ký hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(name: string): this`}),` — Xóa một công cụ theo tên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Xóa toàn bộ công cụ, `,c.jsx(n.code,{children:`stopWhen`}),` và `,c.jsx(n.code,{children:`toolChoice`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tuần-tự-hóa-cho-sdk`,children:`Tuần tự hóa cho SDK`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toCallParams(): AiToolCallParams`}),` — Tạo đối tượng `,c.jsx(n.code,{children:`{ tools?, toolChoice?, stopWhen? }`}),` sẵn sàng truyền vào `,c.jsx(n.code,{children:`generateText()`}),` hoặc `,c.jsx(n.code,{children:`streamText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { jsonSchema, tool } from 'ai'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};