import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/ai/1. Nhà cung cấp và cấu hình`}),`
`,c.jsx(n.h1,{id:`nhà-cung-cấp-và-cấu-hình`,children:`Nhà cung cấp và cấu hình`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` không tự động đóng gói hoặc đăng ký SDK của nhà cung cấp. Trước khi khởi tạo `,c.jsx(n.code,{children:`AiSingle`}),` hoặc `,c.jsx(n.code,{children:`AiChat`}),`, hãy đăng ký đúng các nhà cung cấp mà ứng dụng của bạn sử dụng vào `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsx(n.h2,{id:`đăng-ký-nhà-cung-cấp`,children:`Đăng ký nhà cung cấp`}),`
`,c.jsxs(n.p,{children:[`Gọi `,c.jsx(n.code,{children:`AiProviders.add(name, wrapper)`}),` một lần khi khởi động ứng dụng:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsxs(n.p,{children:[`Hoặc đăng ký nhiều nhà cung cấp cùng lúc bằng `,c.jsx(n.code,{children:`AiProviders.addList()`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderOpenAi, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.addList({
  openai: aiProviderOpenAi,
  claude: aiProviderClaude
})
`})}),`
`,c.jsx(n.h2,{id:`nhà-cung-cấp-api-đám-mây`,children:`Nhà cung cấp API đám mây`}),`
`,c.jsxs(n.p,{children:[`| Hàm | Peer Dependency | Base URL mặc định | Biến môi trường dự phòng |
| :--- | :--- | :--- | :--- |
| `,c.jsx(n.code,{children:`aiProviderOpenAi`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | Mặc định OpenAI | `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaude`}),` | `,c.jsx(n.code,{children:`@ai-sdk/anthropic`}),` | Mặc định Anthropic | `,c.jsx(n.code,{children:`ANTHROPIC_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderGoogle`}),` | `,c.jsx(n.code,{children:`@ai-sdk/google`}),` | Mặc định Google | `,c.jsx(n.code,{children:`GOOGLE_GENERATIVE_AI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderXai`}),` | `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` | Mặc định xAI | `,c.jsx(n.code,{children:`XAI_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderDeepSeek`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.deepseek.com`}),` | `,c.jsx(n.code,{children:`DEEPSEEK_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderGroq`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.groq.com/openai/v1`}),` | `,c.jsx(n.code,{children:`GROQ_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderOpenRouter`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://openrouter.ai/api/v1`}),` | `,c.jsx(n.code,{children:`OPENROUTER_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderQwen`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://dashscope-intl.aliyuncs.com/compatible-mode/v1`}),` | `,c.jsx(n.code,{children:`DASHSCOPE_API_KEY`}),` / `,c.jsx(n.code,{children:`QWEN_API_KEY`}),` |
| `,c.jsx(n.code,{children:`aiProviderZai`}),` | `,c.jsx(n.code,{children:`@ai-sdk/openai`}),` | `,c.jsx(n.code,{children:`https://api.z.ai/api/paas/v4`}),` | `,c.jsx(n.code,{children:`ZAI_API_KEY`}),` / `,c.jsx(n.code,{children:`ZHIPU_API_KEY`}),` |`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Các hàm bọc tương thích OpenAI (`,c.jsx(n.code,{children:`DeepSeek`}),`, `,c.jsx(n.code,{children:`Groq`}),`, `,c.jsx(n.code,{children:`OpenRouter`}),`, `,c.jsx(n.code,{children:`Qwen`}),`, `,c.jsx(n.code,{children:`Z.ai`}),`) cô lập hoàn toàn khóa API của riêng mình và `,c.jsx(n.strong,{children:`không bao giờ`}),` đọc dự phòng `,c.jsx(n.code,{children:`OPENAI_API_KEY`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`nhà-cung-cấp-cli--agent-cục-bộ-nodejs`,children:`Nhà cung cấp CLI & Agent cục bộ (Node.js)`}),`
`,c.jsxs(n.p,{children:[`Các nhà cung cấp này chạy tiến trình CLI cục bộ hoặc bọc `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` thành `,c.jsx(n.code,{children:`LanguageModel`}),` chuẩn Vercel AI SDK v4:`]}),`
`,c.jsxs(n.p,{children:[`| Hàm | Lệnh / SDK | Khóa trong `,c.jsx(n.code,{children:`providerOptions`}),` |
| :--- | :--- | :--- |
| `,c.jsx(n.code,{children:`aiProviderAntigravity`}),` | `,c.jsx(n.code,{children:`agy`}),` | `,c.jsx(n.code,{children:`antigravity`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaudeCli`}),` | `,c.jsx(n.code,{children:`claude`}),` | `,c.jsx(n.code,{children:`claudeCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderClaudeAgent`}),` | `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` | `,c.jsx(n.code,{children:`claudeAgent`}),` |
| `,c.jsx(n.code,{children:`aiProviderCodexCli`}),` | `,c.jsx(n.code,{children:`codex`}),` | `,c.jsx(n.code,{children:`codexCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderCopilotCli`}),` | `,c.jsx(n.code,{children:`copilot`}),` | `,c.jsx(n.code,{children:`copilotCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderCursorCli`}),` | `,c.jsx(n.code,{children:`agent`}),` | `,c.jsx(n.code,{children:`cursorCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderGeminiCli`}),` | `,c.jsx(n.code,{children:`gemini`}),` | `,c.jsx(n.code,{children:`geminiCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderOpenCodeCli`}),` | `,c.jsx(n.code,{children:`opencode`}),` | `,c.jsx(n.code,{children:`openCodeCli`}),` |
| `,c.jsx(n.code,{children:`aiProviderQwenCli`}),` | `,c.jsx(n.code,{children:`qwen`}),` | `,c.jsx(n.code,{children:`qwenCli`}),` |`]}),`
`,c.jsx(n.p,{children:`Ví dụ với nhà cung cấp CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`proxy-an-toàn-cho-trình-duyệt`,children:`Proxy an toàn cho trình duyệt`}),`
`,c.jsxs(n.p,{children:[`Trong ứng dụng trình duyệt, hãy dùng `,c.jsx(n.code,{children:`aiProviderEndpoint`}),` để gửi yêu cầu qua route backend `,c.jsx(n.code,{children:`/api/chat`}),` của bạn thay vì gọi thẳng tới nhà cung cấp LLM:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)
`})}),`
`,c.jsxs(n.h2,{id:`khởi-tạo-từ-designconfigjson-nodejs`,children:[`Khởi tạo từ `,c.jsx(n.code,{children:`design.config.json`}),` (Node.js)`]}),`
`,c.jsxs(n.p,{children:[`Trong các script Node.js sử dụng `,c.jsx(n.code,{children:`@dxtmisha/config`}),`, nhập `,c.jsx(n.code,{children:`createAiByConfig`}),` từ điểm vào riêng `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = createAiByConfig()
const reply = await ai.generate('Tóm tắt tệp này.', false)
`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`createAiByConfig()`}),` được tách khỏi điểm vào chính `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` để `,c.jsx(n.code,{children:`@dxtmisha/config`}),` (`,c.jsx(n.code,{children:`node:fs`}),`) không bị kéo vào bản dựng trình duyệt và không tự động đăng ký nhà cung cấp vào `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};