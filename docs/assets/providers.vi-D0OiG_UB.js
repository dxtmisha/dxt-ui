import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/ai/1. Nhà cung cấp và cấu hình`}),`
`,c.jsx(t.h1,{id:`nhà-cung-cấp-và-cấu-hình`,children:`Nhà cung cấp và cấu hình`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` không tự động đóng gói hoặc đăng ký SDK của nhà cung cấp. Trước khi khởi tạo `,c.jsx(t.code,{children:`AiSingle`}),` hoặc `,c.jsx(t.code,{children:`AiChat`}),`, hãy đăng ký đúng các nhà cung cấp mà ứng dụng của bạn sử dụng vào `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(t.h2,{id:`đăng-ký-nhà-cung-cấp`,children:`Đăng ký nhà cung cấp`}),`
`,c.jsxs(t.p,{children:[`Gọi `,c.jsx(t.code,{children:`AiProviders.add(name, wrapper)`}),` một lần khi khởi động ứng dụng:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AiProviders,
  aiProviderOpenAi,
  aiProviderClaude,
  aiProviderGoogle,
  aiProviderDeepSeek
} from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)
AiProviders.add('claude', aiProviderClaude)
AiProviders.add('gemini', aiProviderGoogle)
AiProviders.add('deepseek', aiProviderDeepSeek)
`})}),`
`,c.jsxs(t.p,{children:[`Hoặc đăng ký nhiều nhà cung cấp cùng lúc bằng `,c.jsx(t.code,{children:`AiProviders.addList()`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(t.h2,{id:`nhà-cung-cấp-api-đám-mây`,children:`Nhà cung cấp API đám mây`}),`
`,c.jsxs(t.p,{children:[`| Hàm | Peer Dependency | Base URL mặc định | Biến môi trường dự phòng |
| :--- | :--- | :--- | :--- |
| `,c.jsx(t.code,{children:`aiProviderOpenAi`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | Mặc định OpenAI | `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaude`}),` | `,c.jsx(t.code,{children:`@ai-sdk/anthropic`}),` | Mặc định Anthropic | `,c.jsx(t.code,{children:`ANTHROPIC_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderGoogle`}),` | `,c.jsx(t.code,{children:`@ai-sdk/google`}),` | Mặc định Google | `,c.jsx(t.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderXai`}),` | `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` | Mặc định xAI | `,c.jsx(t.code,{children:`XAI_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderDeepSeek`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.deepseek.com`}),` | `,c.jsx(t.code,{children:`DEEPSEEK_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderGroq`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.groq.com/openai/v1`}),` | `,c.jsx(t.code,{children:`GROQ_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderOpenRouter`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://openrouter.ai/api/v1`}),` | `,c.jsx(t.code,{children:`OPENROUTER_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderQwen`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://dashscope-intl.aliyuncs.com/compatible-mode/v1`}),` | `,c.jsx(t.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(t.code,{children:`QWEN_API_KEY`}),` |
| `,c.jsx(t.code,{children:`aiProviderZai`}),` | `,c.jsx(t.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(t.code,{children:`https://api.z.ai/api/paas/v4`}),` | `,c.jsx(t.code,{children:`ZAI_API_KEY`}),` / `,c.jsx(t.code,{children:`ZHIPU_API_KEY`}),` |`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Các hàm bọc tương thích OpenAI (`,c.jsx(t.code,{children:`DeepSeek`}),`, `,c.jsx(t.code,{children:`Groq`}),`, `,c.jsx(t.code,{children:`OpenRouter`}),`, `,c.jsx(t.code,{children:`Qwen`}),`, `,c.jsx(t.code,{children:`Z.ai`}),`) cô lập hoàn toàn khóa API của riêng mình và `,c.jsx(t.strong,{children:`không bao giờ`}),` đọc dự phòng `,c.jsx(t.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`nhà-cung-cấp-cli--agent-cục-bộ-nodejs`,children:`Nhà cung cấp CLI & Agent cục bộ (Node.js)`}),`
`,c.jsxs(t.p,{children:[`Các nhà cung cấp này chạy tiến trình CLI cục bộ hoặc bọc `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` thành `,c.jsx(t.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4:`]}),`
`,c.jsxs(t.p,{children:[`| Hàm | Lệnh / SDK | Khóa trong `,c.jsx(t.code,{children:`providerOptions`}),` |
| :--- | :--- | :--- |
| `,c.jsx(t.code,{children:`aiProviderAntigravity`}),` | `,c.jsx(t.code,{children:`agy`}),` | `,c.jsx(t.code,{children:`antigravity`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaudeCli`}),` | `,c.jsx(t.code,{children:`claude`}),` | `,c.jsx(t.code,{children:`claudeCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderClaudeAgent`}),` | `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` | `,c.jsx(t.code,{children:`claudeAgent`}),` |
| `,c.jsx(t.code,{children:`aiProviderCodexCli`}),` | `,c.jsx(t.code,{children:`codex`}),` | `,c.jsx(t.code,{children:`codexCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderCopilotCli`}),` | `,c.jsx(t.code,{children:`copilot`}),` | `,c.jsx(t.code,{children:`copilotCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderCursorCli`}),` | `,c.jsx(t.code,{children:`agent`}),` | `,c.jsx(t.code,{children:`cursorCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderGeminiCli`}),` | `,c.jsx(t.code,{children:`gemini`}),` | `,c.jsx(t.code,{children:`geminiCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderOpenCodeCli`}),` | `,c.jsx(t.code,{children:`opencode`}),` | `,c.jsx(t.code,{children:`openCodeCli`}),` |
| `,c.jsx(t.code,{children:`aiProviderQwenCli`}),` | `,c.jsx(t.code,{children:`qwen`}),` | `,c.jsx(t.code,{children:`qwenCli`}),` |`]}),`
`,c.jsx(t.p,{children:`Ví dụ với nhà cung cấp CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = new AiSingle({
  provider: 'claude-cli',
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeCli: {
        cwd: process.cwd(),
        timeoutMs: 60000
      }
    }
  }
})
`})}),`
`,c.jsx(t.h2,{id:`proxy-an-toàn-cho-trình-duyệt`,children:`Proxy an toàn cho trình duyệt`}),`
`,c.jsxs(t.p,{children:[`Trong ứng dụng trình duyệt, hãy dùng `,c.jsx(t.code,{children:`aiProviderEndpoint`}),` để gửi yêu cầu qua route backend `,c.jsx(t.code,{children:`/api/chat`}),` của bạn thay vì gọi thẳng tới nhà cung cấp LLM:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)
`})}),`
`,c.jsxs(t.h2,{id:`khởi-tạo-từ-designconfigjson-nodejs`,children:[`Khởi tạo từ `,c.jsx(t.code,{children:`design.config.json`}),` (Node.js)`]}),`
`,c.jsxs(t.p,{children:[`Trong các script Node.js sử dụng `,c.jsx(t.code,{children:`@dxtmisha/config`}),`, nhập `,c.jsx(t.code,{children:`createAiByConfig`}),` từ điểm vào riêng `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = createAiByConfig()
const reply = await ai.generate('Tóm tắt tệp này.', false)
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`createAiByConfig()`}),` được tách khỏi điểm vào chính `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` để `,c.jsx(t.code,{children:`@dxtmisha/config`}),` (`,c.jsx(t.code,{children:`node:fs`}),`) không bị kéo vào bản dựng trình duyệt và không tự động đăng ký nhà cung cấp vào `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};