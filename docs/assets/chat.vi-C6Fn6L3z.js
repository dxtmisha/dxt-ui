import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/3. Trò chuyện nhiều lượt (AiChat)`}),`
`,c.jsxs(t.h1,{id:`trò-chuyện-nhiều-lượt-aichat`,children:[`Trò chuyện nhiều lượt (`,c.jsx(t.code,{children:`AiChat`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Sử dụng `,c.jsx(t.code,{children:`AiChat`}),` cho các cuộc hội thoại nhiều lượt có lưu trạng thái. Lớp tự động lưu tin nhắn người dùng và trợ lý vào lịch sử, hỗ trợ phát luồng từng lượt, kiểm soát chính sách đồng thời và dọn dẹp an toàn khi lượt bị hủy hoặc lỗi.`]}),`
`,c.jsx(t.h2,{id:`hội-thoại-nhiều-lượt-cơ-bản`,children:`Hội thoại nhiều lượt cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  maxMessages: 40,
  concurrency: 'queue',
  logger: false
})

chat.getPrompt().add('Bạn là trợ lý lập trình hữu ích.')

const first = await chat.send('Xin chào! Tôi tên là Alex.')
const second = await chat.send('Tôi tên là gì?') // Ghi nhớ "Alex"
`})}),`
`,c.jsxs(t.h2,{id:`phát-luồng-trong-hội-thoại-sendstream-và-sendfullstream`,children:[`Phát luồng trong hội thoại (`,c.jsx(t.code,{children:`sendStream`}),` và `,c.jsx(t.code,{children:`sendFullStream`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Viết hàm debounce ngắn gọn bằng TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(t.p,{children:[`Để nhận đầy đủ các sự kiện có kiểu dữ liệu (`,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`finish`}),`, `,c.jsx(t.code,{children:`error`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Bổ sung hỗ trợ AbortSignal.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'tool-call') {
    console.log('Đã gọi công cụ:', event.toolName)
  } else if (event.type === 'finish') {
    console.log('\\nToken của lượt:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`chính-sách-đồng-thời-concurrency`,children:[`Chính sách đồng thời (`,c.jsx(t.code,{children:`concurrency`}),`)`]}),`
`,c.jsx(t.p,{children:`Kiểm soát hành vi khi một lượt mới được gọi trong lúc lượt trước chưa hoàn tất:`}),`
`,c.jsxs(t.p,{children:[`| Chính sách | Hành vi |
| :--- | :--- |
| `,c.jsx(t.code,{children:`'reject'`}),` `,c.jsx(t.em,{children:`(mặc định)`}),` | Từ chối ngay lập tức lượt chồng chéo (`,c.jsx(t.code,{children:`status: 'error'`}),`). |
| `,c.jsx(t.code,{children:`'queue'`}),` | Xếp hàng tuần tự FIFO; lượt sau chờ lượt trước hoàn thành. |
| `,c.jsx(t.code,{children:`'abort-previous'`}),` | Hủy lượt đang chạy và bắt đầu ngay lượt mới. |
| `,c.jsx(t.code,{children:`'allow'`}),` | Cho phép chạy song song (mỗi luồng theo dõi kết quả riêng). |`]}),`
`,c.jsxs(t.h2,{id:`hủy-lượt-đang-chạy-và-đang-chờ-abort`,children:[`Hủy lượt đang chạy và đang chờ (`,c.jsx(t.code,{children:`abort`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Gọi `,c.jsx(t.code,{children:`chat.abort()`}),` để hủy yêu cầu đang chạy cùng tất cả các lượt đang chờ trong hàng đợi `,c.jsx(t.code,{children:`'queue'`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pending = chat.sendResult('Tạo một báo cáo rất dài...')

// Người dùng bấm "Dừng"
chat.abort()

const result = await pending
// result.status === 'aborted'
`})}),`
`,c.jsx(t.h2,{id:`quản-lý-và-lưu-trữ-lịch-sử`,children:`Quản lý và lưu trữ lịch sử`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Đọc lịch sử hội thoại hiện tại (ModelMessage[])
const history = chat.getMessages().getList()

// Lưu vào cơ sở dữ liệu hoặc localStorage
const serialized = JSON.stringify(history)

// Khôi phục trong phiên mới
const restoredChat = new AiChat({
  provider: 'claude',
  model: 'claude-sonnet-4-5',
  history: JSON.parse(serialized),
  logger: false
})

// Chỉ xóa lịch sử tin nhắn (giữ nguyên system prompt và công cụ)
restoredChat.clearHistory()

// Đặt lại toàn bộ (lịch sử, tệp đính kèm, prompt và ngữ cảnh)
restoredChat.reset()
`})}),`
`,c.jsx(t.h2,{id:`tệp-đính-kèm-theo-từng-lượt`,children:`Tệp đính kèm theo từng lượt`}),`
`,c.jsxs(t.p,{children:[`Hình ảnh hoặc tệp thêm qua `,c.jsx(t.code,{children:`getImages()`}),` / `,c.jsx(t.code,{children:`getFiles()`}),` trước `,c.jsx(t.code,{children:`send()`}),` hoặc `,c.jsx(t.code,{children:`sendStream()`}),` sẽ được gửi kèm lượt hiện tại và tự động xóa sau đó để không bị gửi lặp lại ở các lượt kế tiếp:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`chat.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/error-dialog.png'
})

const diagnosis = await chat.send('Tại sao hộp thoại này bị lệch?')
// Lượt tiếp theo chỉ gửi văn bản; hình ảnh đã nằm trong lịch sử
const followUp = await chat.send('Cho tôi đoạn CSS sửa lỗi.')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};