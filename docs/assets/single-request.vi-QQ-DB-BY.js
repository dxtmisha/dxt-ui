import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/2. Yêu cầu đơn lẻ (Ai)`}),`
`,c.jsxs(t.h1,{id:`yêu-cầu-đơn-lẻ-aisingle`,children:[`Yêu cầu đơn lẻ (`,c.jsx(t.code,{children:`AiSingle`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Sử dụng lớp `,c.jsx(t.code,{children:`AiSingle`}),` cho các yêu cầu độc lập không lưu lịch sử hội thoại: tạo văn bản, phát luồng (streaming), xuất JSON có cấu trúc theo lược đồ, phân tích đa phương thức (hình ảnh/tệp) và gọi công cụ (tools).`]}),`
`,c.jsx(t.h2,{id:`tạo-văn-bản-cơ-bản`,children:`Tạo văn bản cơ bản`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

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
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Mặc định `,c.jsx(t.code,{children:`generate(prompt, exitOnError = true)`}),` kết thúc tiến trình Node.js khi gặp lỗi không thể khôi phục (phù hợp cho CLI script). Trong ứng dụng web, máy chủ hoặc thư viện, hãy truyền `,c.jsx(t.code,{children:`false`}),` ở tham số thứ hai hoặc dùng `,c.jsx(t.code,{children:`generateResult()`}),`.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`kết-quả-đầy-đủ-và-thống-kê-token-generateresult`,children:[`Kết quả đầy đủ và thống kê token (`,c.jsx(t.code,{children:`generateResult`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = await ai.generateResult('Tóm tắt đoạn văn này.', false)

if (result.status === 'success') {
  console.log(result.text)
  console.log(result.usage)        // { inputTokens, outputTokens, totalTokens, ... }
  console.log(result.finishReason) // 'stop' | 'length' | 'tool-calls' | ...
} else {
  console.error(result.status, result.error)
}
`})}),`
`,c.jsxs(t.h2,{id:`phát-luồng-generatestream-và-generatefullstream`,children:[`Phát luồng (`,c.jsx(t.code,{children:`generateStream`}),` và `,c.jsx(t.code,{children:`generateFullStream`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Đọc từng đoạn văn bản bằng `,c.jsx(t.code,{children:`generateStream()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of ai.generateStream('Viết một bài haiku về TypeScript.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsxs(t.p,{children:[`Đọc các sự kiện có kiểu dữ liệu (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`tool-call`}),`, `,c.jsx(t.code,{children:`tool-result`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`) bằng `,c.jsx(t.code,{children:`generateFullStream()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of ai.generateFullStream('Giải 17 * 24 từng bước.')) {
  if (event.type === 'reasoning') {
    console.log('[suy luận]', event.text)
  } else if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('\\nHoàn tất:', event.result.usage)
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`đầu-ra-json-có-cấu-trúc-generateobject`,children:[`Đầu ra JSON có cấu trúc (`,c.jsx(t.code,{children:`generateObject`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Truyền lược đồ `,c.jsx(t.strong,{children:`Zod`}),`, `,c.jsx(t.strong,{children:`Standard Schema`}),`, `,c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Schema`}),` của Vercel AI SDK`]}),` hoặc `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`JSONSchema7`})}),` để nhận đối tượng đã xác thực kiểu:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { z } from 'zod'

const ReviewSchema = z.object({
  score: z.number(),
  summary: z.string(),
  issues: z.array(z.string())
})

const review = await ai.generateObject(ReviewSchema, 'Đánh giá pull request này...')
// review có kiểu { score: number; summary: string; issues: string[] } | undefined
`})}),`
`,c.jsxs(t.p,{children:[`Dùng `,c.jsx(t.code,{children:`generateObjectResult(schema, prompt)`}),` khi cần thêm `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`usage`}),`, `,c.jsx(t.code,{children:`text`}),` thô hoặc `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsx(t.h2,{id:`system-prompt-ngữ-cảnh-hình-ảnh-và-tệp`,children:`System prompt, ngữ cảnh, hình ảnh và tệp`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ai.getPrompt().set('Bạn là một kỹ sư review mã ngắn gọn, súc tích.')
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
`,c.jsxs(t.h2,{id:`gọi-công-cụ-gettools`,children:[`Gọi công cụ (`,c.jsx(t.code,{children:`getTools`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { tool } from 'ai'
import { z } from 'zod'

ai.getTools().add('getWeather', tool({
  description: 'Lấy thời tiết hiện tại của thành phố',
  inputSchema: z.object({ city: z.string() }),
  execute: async ({ city }) => ({ city, temperatureC: 28, condition: 'sunny' })
}))

const answer = await ai.generate('Thời tiết ở TP. Hồ Chí Minh thế nào?', false)
`})}),`
`,c.jsxs(t.h2,{id:`hủy-yêu-cầu-abortsignal`,children:[`Hủy yêu cầu (`,c.jsx(t.code,{children:`AbortSignal`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const controller = new AbortController()
setTimeout(() => controller.abort(new Error('Người dùng đã hủy')), 5000)

const result = await ai.generateResult('Phân tích dài...', false, controller.signal)
// result.status === 'aborted'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};