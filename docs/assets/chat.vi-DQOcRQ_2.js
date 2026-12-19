import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/3. Trò chuyện nhiều lượt (AiChat)`}),`
`,c.jsxs(n.h1,{id:`trò-chuyện-nhiều-lượt-aichat`,children:[`Trò chuyện nhiều lượt (`,c.jsx(n.code,{children:`AiChat`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Sử dụng `,c.jsx(n.code,{children:`AiChat`}),` cho các cuộc hội thoại nhiều lượt có lưu trạng thái. Lớp tự động lưu tin nhắn người dùng và trợ lý vào lịch sử, hỗ trợ phát luồng từng lượt, kiểm soát chính sách đồng thời và dọn dẹp an toàn khi lượt bị hủy hoặc lỗi.`]}),`
`,c.jsx(n.h2,{id:`hội-thoại-nhiều-lượt-cơ-bản`,children:`Hội thoại nhiều lượt cơ bản`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  system: 'Bạn là trợ lý lập trình hữu ích.',
  maxMessages: 40,
  concurrency: 'queue',
  logger: false
})

const first = await chat.send('Xin chào! Tôi tên là Alex.')
const second = await chat.send('Tôi tên là gì?') // Ghi nhớ "Alex"
`})}),`
`,c.jsxs(n.h2,{id:`phát-luồng-trong-hội-thoại-sendstream-và-sendfullstream`,children:[`Phát luồng trong hội thoại (`,c.jsx(n.code,{children:`sendStream`}),` và `,c.jsx(n.code,{children:`sendFullStream`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Viết hàm debounce ngắn gọn bằng TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(n.p,{children:[`Để nhận đầy đủ các sự kiện có kiểu dữ liệu (`,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`finish`}),`, `,c.jsx(n.code,{children:`error`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Bổ sung hỗ trợ AbortSignal.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'tool-call') {
    console.log('Đã gọi công cụ:', event.toolName)
  } else if (event.type === 'finish') {
    console.log('\\nToken của lượt:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`chính-sách-đồng-thời-concurrency`,children:[`Chính sách đồng thời (`,c.jsx(n.code,{children:`concurrency`}),`)`]}),`
`,c.jsx(n.p,{children:`Kiểm soát hành vi khi một lượt mới được gọi trong lúc lượt trước chưa hoàn tất:`}),`
`,c.jsxs(n.p,{children:[`| Chính sách | Hành vi |
| :--- | :--- |
| `,c.jsx(n.code,{children:`'reject'`}),` `,c.jsx(n.em,{children:`(mặc định)`}),` | Từ chối ngay lập tức lượt chồng chéo (`,c.jsx(n.code,{children:`status: 'error'`}),`). |
| `,c.jsx(n.code,{children:`'queue'`}),` | Xếp hàng tuần tự FIFO; lượt sau chờ lượt trước hoàn thành. |
| `,c.jsx(n.code,{children:`'abort-previous'`}),` | Hủy lượt đang chạy và bắt đầu ngay lượt mới. |
| `,c.jsx(n.code,{children:`'allow'`}),` | Cho phép chạy song song (mỗi luồng theo dõi kết quả riêng). |`]}),`
`,c.jsxs(n.h2,{id:`hủy-lượt-đang-chạy-và-đang-chờ-abort`,children:[`Hủy lượt đang chạy và đang chờ (`,c.jsx(n.code,{children:`abort`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Gọi `,c.jsx(n.code,{children:`chat.abort()`}),` để hủy yêu cầu đang chạy cùng tất cả các lượt đang chờ trong hàng đợi `,c.jsx(n.code,{children:`'queue'`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pending = chat.sendResult('Tạo một báo cáo rất dài...')

// Người dùng bấm "Dừng"
chat.abort()

const result = await pending
// result.status === 'aborted'
`})}),`
`,c.jsx(n.h2,{id:`quản-lý-và-lưu-trữ-lịch-sử`,children:`Quản lý và lưu trữ lịch sử`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Đọc lịch sử hội thoại hiện tại (ModelMessage[])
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
`,c.jsx(n.h2,{id:`tệp-đính-kèm-theo-từng-lượt`,children:`Tệp đính kèm theo từng lượt`}),`
`,c.jsxs(n.p,{children:[`Hình ảnh hoặc tệp thêm qua `,c.jsx(n.code,{children:`getImages()`}),` / `,c.jsx(n.code,{children:`getFiles()`}),` trước `,c.jsx(n.code,{children:`send()`}),` hoặc `,c.jsx(n.code,{children:`sendStream()`}),` sẽ được gửi kèm lượt hiện tại và tự động xóa sau đó để không bị gửi lặp lại ở các lượt kế tiếp:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`chat.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/error-dialog.png'
})

const diagnosis = await chat.send('Tại sao hộp thoại này bị lệch?')
// Lượt tiếp theo chỉ gửi văn bản; hình ảnh đã nằm trong lịch sử
const followUp = await chat.send('Cho tôi đoạn CSS sửa lỗi.')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};