import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/4. Sử dụng phía máy chủ và proxy`}),`
`,c.jsx(t.h1,{id:`sử-dụng-phía-máy-chủ--proxy-trình-duyệt`,children:`Sử dụng phía máy chủ & Proxy trình duyệt`}),`
`,c.jsxs(t.p,{children:[`Không bao giờ đặt khóa API của LLM (`,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`, `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),`, v.v.) hoặc system prompt nội bộ trong gói mã trình duyệt. Hãy giữ khóa API hoàn toàn ở phía máy chủ và kết nối client trình duyệt (`,c.jsx(t.code,{children:`AiSingle`}),` / `,c.jsx(t.code,{children:`AiChat`}),`) thông qua `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` (`,c.jsx(t.code,{children:`AiEndpoint`}),`).`]}),`
`,c.jsx(t.h2,{id:`1-cô-lập-theo-từng-yêu-cầu-trên-máy-chủ`,children:`1. Cô lập theo từng yêu cầu trên máy chủ`}),`
`,c.jsxs(t.p,{children:[`Đăng ký các hàm bọc nhà cung cấp `,c.jsx(t.strong,{children:`một lần`}),` khi khởi động máy chủ, sau đó tạo thực thể `,c.jsx(t.code,{children:`AiSingle`}),` hoặc `,c.jsx(t.code,{children:`AiChat`}),` mới `,c.jsx(t.strong,{children:`cho từng yêu cầu HTTP`}),` để các người dùng đồng thời không dùng chung lịch sử, prompt hoặc tệp đính kèm:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/ai.ts (chạy một lần khi khởi động)
import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(t.h2,{id:`2-route-api-phía-máy-chủ-json--sse-streaming`,children:`2. Route API phía máy chủ (JSON + SSE Streaming)`}),`
`,c.jsxs(t.p,{children:[`Ví dụ dưới đây hoạt động với Nitro, H3 hoặc bất kỳ handler chuẩn Web Fetch (`,c.jsx(t.code,{children:`Request`}),`/`,c.jsx(t.code,{children:`Response`}),`) nào và tương thích trực tiếp với giao thức mặc định của `,c.jsx(t.code,{children:`AiEndpoint`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/api/chat.post.ts
import { AiSingle } from '@dxtmisha/ai'
import type { AiEndpointRequestPayload } from '@dxtmisha/ai'

export default async function handler(request: Request): Promise<Response> {
  const payload = await request.json() as AiEndpointRequestPayload

  const ai = new AiSingle({
    provider: 'openai',
    key: process.env.OPENAI_API_KEY,
    model: payload.model && payload.model !== 'default' ? payload.model : 'gpt-4o-mini',
    logger: false
  })

  ai.getPrompt().add('Bạn là trợ lý sản phẩm hữu ích.')

  // Chuyển tiếp nội dung prompt (hoặc chuẩn hóa payload.prompt theo định dạng của bạn)
  const userText = JSON.stringify(payload.prompt)

  // Phản hồi JSON không phát luồng
  if (!payload.stream) {
    const result = await ai.generateResult(userText, false, request.signal)

    if (result.status !== 'success') {
      return Response.json({ error: String(result.error ?? 'Lỗi tạo phản hồi') }, { status: 500 })
    }

    return Response.json({
      text: result.text,
      finishReason: result.finishReason,
      usage: result.usage
    })
  }

  // Phản hồi phát luồng SSE (\`text/event-stream\`)
  const encoder = new TextEncoder()
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        for await (const event of ai.generateFullStream(userText, request.signal)) {
          if (event.type === 'text') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ type: 'text', text: event.text })}\\n\\n\`))
          } else if (event.type === 'reasoning') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({ type: 'reasoning', text: event.text })}\\n\\n\`))
          } else if (event.type === 'finish') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({
              type: 'finish',
              finishReason: event.result.finishReason,
              usage: event.result.usage
            })}\\n\\n\`))
          } else if (event.type === 'error') {
            controller.enqueue(encoder.encode(\`data: \${JSON.stringify({
              type: 'error',
              error: String(event.error)
            })}\\n\\n\`))
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\\n\\n'))
      } finally {
        controller.close()
      }
    }
  })

  return new Response(stream, {
    headers: {
      'content-type': 'text/event-stream; charset=utf-8',
      'cache-control': 'no-cache, no-transform'
    }
  })
}
`})}),`
`,c.jsxs(t.h2,{id:`3-kết-nối-client-trình-duyệt-aiproviderendpoint`,children:[`3. Kết nối client trình duyệt (`,c.jsx(t.code,{children:`aiProviderEndpoint`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Ở phía frontend, đăng ký `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` và trỏ `,c.jsx(t.code,{children:`AiSingle`}),` hoặc `,c.jsx(t.code,{children:`AiChat`}),` tới `,c.jsx(t.code,{children:`/api/chat`}),`. Không có bất kỳ khóa API nào xuất hiện trên trình duyệt:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// client/chat.ts
import { AiChat, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)

const chat = new AiChat({
  provider: 'endpoint',
  model: 'gpt-4o-mini',
  baseURL: '/api/chat',
  logger: false,
  options: {
    providerOptions: {
      endpoint: {
        credentials: 'include',
        headers: { 'x-client-version': '1.0.0' }
      }
    }
  }
})

for await (const chunk of chat.sendStream('Xin chào từ trình duyệt!')) {
  // Nối chunk vào trạng thái UI phản ứng
  console.log(chunk)
}
`})}),`
`,c.jsxs(t.h2,{id:`4-nodejs-cli-agent-sdk-và-designconfigjson`,children:[`4. Node.js CLI, Agent SDK và `,c.jsx(t.code,{children:`design.config.json`})]}),`
`,c.jsx(t.p,{children:`Đối với script build, trình sinh mã hoặc worker chạy trong Node.js:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nhà cung cấp CLI cục bộ`}),` (`,c.jsx(t.code,{children:`aiProviderClaudeCli`}),`, `,c.jsx(t.code,{children:`aiProviderAntigravity`}),`, `,c.jsx(t.code,{children:`aiProviderCodexCli`}),`, `,c.jsx(t.code,{children:`aiProviderGeminiCli`}),`, v.v.) chạy tiến trình cục bộ qua `,c.jsx(t.code,{children:`node:child_process`}),` với `,c.jsx(t.code,{children:`timeoutMs`}),` và dọn dẹp theo `,c.jsx(t.code,{children:`AbortSignal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Claude Agent SDK`}),` (`,c.jsx(t.code,{children:`aiProviderClaudeAgent`}),`) chạy `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` với cấu hình sandbox `,c.jsx(t.code,{children:`cwd`}),`, `,c.jsx(t.code,{children:`permissionMode`}),` và `,c.jsx(t.code,{children:`disallowedTools`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo từ cấu hình dự án`}),` (`,c.jsx(t.code,{children:`createAiByConfig()`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`) đọc `,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),` và `,c.jsx(t.code,{children:`aiConfig`}),` từ `,c.jsx(t.code,{children:`design.config.json`}),`:`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('antigravity-cli', aiProviderAntigravity)

const ai = createAiByConfig()
const result = await ai.generateResult('Tạo ghi chú phát hành từ git log.', false)
`})}),`
`,c.jsx(t.h2,{id:`danh-sách-kiểm-tra-bảo-mật-phía-máy-chủ`,children:`Danh sách kiểm tra bảo mật phía máy chủ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giữ khóa bí mật trên máy chủ`}),` — chỉ truyền khóa API qua biến môi trường ở backend; dùng `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` trên trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập thực thể theo yêu cầu`}),` — không lưu chung một `,c.jsx(t.code,{children:`AiChat`}),` ở biến toàn cục cấp mô-đun trên máy chủ SSR/API.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Chuyển tiếp `,c.jsx(t.code,{children:`request.signal`})]}),` — truyền `,c.jsx(t.code,{children:`request.signal`}),` vào `,c.jsx(t.code,{children:`generateResult`}),` / `,c.jsx(t.code,{children:`generateFullStream`}),` để khi kết nối HTTP bị ngắt, luồng LLM hoặc tiến trình CLI được hủy ngay lập tức.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Truyền `,c.jsx(t.code,{children:`exitOnError: false`})]}),` — tránh để lỗi nhà cung cấp làm dừng tiến trình máy chủ qua `,c.jsx(t.code,{children:`process.exit()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};