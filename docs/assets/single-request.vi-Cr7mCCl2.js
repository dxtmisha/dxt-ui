import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/2. Yêu cầu đơn lẻ (Ai)`}),`
`,c.jsxs(n.h1,{id:`yêu-cầu-đơn-lẻ-aisingle`,children:[`Yêu cầu đơn lẻ (`,c.jsx(n.code,{children:`AiSingle`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Sử dụng lớp `,c.jsx(n.code,{children:`AiSingle`}),` cho các yêu cầu độc lập không lưu lịch sử hội thoại: tạo văn bản, phát luồng (streaming), xuất JSON có cấu trúc theo lược đồ, phân tích đa phương thức (hình ảnh/tệp) và gọi công cụ (tools).`]}),`
`,c.jsx(n.h2,{id:`tạo-văn-bản-cơ-bản`,children:`Tạo văn bản cơ bản`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const ai = new AiSingle({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o-mini',
  maxRetries: 2,
  timeoutMs: 30000,
  logger: false
})

const text = await ai.generate('Giải thích generics trong TypeScript trong hai câu.', false)
`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Mặc định `,c.jsx(n.code,{children:`generate(prompt, exitOnError = true)`}),` kết thúc tiến trình Node.js khi gặp lỗi không thể khôi phục (phù hợp cho CLI script). Trong ứng dụng web, máy chủ hoặc thư viện, hãy truyền `,c.jsx(n.code,{children:`false`}),` ở tham số thứ hai hoặc dùng `,c.jsx(n.code,{children:`generateResult()`}),`.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`kết-quả-đầy-đủ-và-thống-kê-token-generateresult`,children:[`Kết quả đầy đủ và thống kê token (`,c.jsx(n.code,{children:`generateResult`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Tóm tắt đoạn văn này.', false)

if (result.status === 'success') {
  console.log(result.text)
  console.log(result.usage)        // { inputTokens, outputTokens, totalTokens, ... }
  console.log(result.finishReason) // 'stop' | 'length' | 'tool-calls' | ...
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsxs(n.h2,{id:`phát-luồng-generatestream-và-generatefullstream`,children:[`Phát luồng (`,c.jsx(n.code,{children:`generateStream`}),` và `,c.jsx(n.code,{children:`generateFullStream`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Đọc từng đoạn văn bản bằng `,c.jsx(n.code,{children:`generateStream()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Viết một bài haiku về TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(n.p,{children:[`Đọc các sự kiện có kiểu dữ liệu (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`tool-call`}),`, `,c.jsx(n.code,{children:`tool-result`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`) bằng `,c.jsx(n.code,{children:`generateFullStream()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Giải 17 * 24 từng bước.')) {
  if (event.type === 'reasoning') {
    console.log('[suy luận]', event.text)
  } else if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('\\nHoàn tất:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(n.h2,{id:`đầu-ra-json-có-cấu-trúc-generateobject`,children:[`Đầu ra JSON có cấu trúc (`,c.jsx(n.code,{children:`generateObject`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Truyền lược đồ `,c.jsx(n.strong,{children:`Zod`}),`, `,c.jsx(n.strong,{children:`Standard Schema`}),`, `,c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Schema`}),` của Vercel AI SDK`]}),` hoặc `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`JSONSchema7`})}),` để nhận đối tượng đã xác thực kiểu:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { z } from 'zod'

const ReviewSchema = z.object({
  score: z.number(),
  summary: z.string(),
  issues: z.array(z.string())
})

const review = await ai.generateObject(ReviewSchema, 'Đánh giá pull request này...')
// review có kiểu { score: number; summary: string; issues: string[] } | undefined
`})}),`
`,c.jsxs(n.p,{children:[`Dùng `,c.jsx(n.code,{children:`generateObjectResult(schema, prompt)`}),` khi cần thêm `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`usage`}),`, `,c.jsx(n.code,{children:`text`}),` thô hoặc `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsx(n.h2,{id:`system-prompt-ngữ-cảnh-hình-ảnh-và-tệp`,children:`System prompt, ngữ cảnh, hình ảnh và tệp`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ai.getPrompt().set('Bạn là một kỹ sư review mã ngắn gọn, súc tích.')
ai.getContents().add('Mô-đun: src/auth.ts')

// Đính kèm hình ảnh (tự động nén khi bật \`compress: true\` hoặc có tùy chọn nén)
ai.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/ui-screenshot.png'
})

// Đính kèm tài liệu (PDF, CSV, Markdown, v.v.)
ai.getFiles().add({
  mime: 'application/pdf',
  url: 'https://example.com/spec.pdf'
})

const reply = await ai.generate('Kiểm tra bố cục so với đặc tả.', false)

// Xóa ngữ cảnh và tệp đính kèm trước khi tái sử dụng thực thể
ai.reset()
`})}),`
`,c.jsxs(n.h2,{id:`gọi-công-cụ-gettools`,children:[`Gọi công cụ (`,c.jsx(n.code,{children:`getTools`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { tool } from 'ai'
import { z } from 'zod'

ai.getTools().add('getWeather', tool({
  description: 'Lấy thời tiết hiện tại của thành phố',
  inputSchema: z.object({ city: z.string() }),
  execute: async ({ city }) => ({ city, temperatureC: 28, condition: 'sunny' })
}))

const answer = await ai.generate('Thời tiết ở TP. Hồ Chí Minh thế nào?', false)
`})}),`
`,c.jsxs(n.h2,{id:`hủy-yêu-cầu-abortsignal`,children:[`Hủy yêu cầu (`,c.jsx(n.code,{children:`AbortSignal`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const controller = new AbortController()
setTimeout(() => controller.abort(new Error('Người dùng đã hủy')), 5000)

const result = await ai.generateResult('Phân tích dài...', false, controller.signal)
// result.status === 'aborted'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};