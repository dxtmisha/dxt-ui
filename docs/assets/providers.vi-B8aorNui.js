import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/2. AI/11. Các nhà cung cấp AI được hỗ trợ`}),`
`,c.jsx(t.h1,{id:`các-nhà-cung-cấp-ai-được-hỗ-trợ`,children:`Các nhà cung cấp AI được hỗ trợ`}),`
`,c.jsxs(t.p,{children:[`Tài liệu tham khảo nhanh các thông số cấu hình và danh sách các nhà cung cấp AI được hỗ trợ trong `,c.jsx(t.code,{children:`design.config.json`}),` hoặc `,c.jsx(t.code,{children:`design.config.local.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tham-số-cấu-hình`,children:`Các tham số cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiType`})}),` — Loại nhà cung cấp hoặc công cụ chạy CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiModel`})}),` — Mã định danh mô hình mục tiêu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiKey`})}),` — Khóa API để xác thực (không bắt buộc đối với công cụ CLI nếu đã xác thực trong hệ thống).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiConfig`})}),` — Các tùy chọn tạo bổ sung (nhiệt độ, giới hạn token, tiêu đề tùy chỉnh).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`danh-sách-nhà-cung-cấp-aitype`,children:`Danh sách nhà cung cấp (aiType)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`gemini`}),` (Google Gemini API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiGoogle`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`@google/genai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-pro`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Khóa Google AI API trong `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`gemini-cli`}),` (Google Gemini CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiGoogleCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Tiện ích `,c.jsx(t.code,{children:`gemini`}),` CLI được cài đặt trong PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`antigravity-cli`}),` (Google Antigravity CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiAntigravityCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Tiện ích `,c.jsx(t.code,{children:`agy`}),` CLI được cài đặt trong PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude`}),` (Anthropic Claude API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiClaude`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`@anthropic-ai/sdk`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`claude-3-7-sonnet-20250219`}),`, `,c.jsx(t.code,{children:`claude-3-5-sonnet-20241022`}),`, `,c.jsx(t.code,{children:`claude-3-5-haiku-20241022`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Khóa Anthropic API trong `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude-cli`}),` (Anthropic Claude CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiClaudeCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Tiện ích `,c.jsx(t.code,{children:`claude`}),` CLI được cài đặt trong PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(t.code,{children:`claude-3-5-sonnet`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude-agent`}),` (Anthropic Claude Agent SDK)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiClaudeAgent`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Khóa Anthropic API trong `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`openai`}),` (OpenAI API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiOpenAi`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`openai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`gpt-4o`}),`, `,c.jsx(t.code,{children:`gpt-4o-mini`}),`, `,c.jsx(t.code,{children:`o3-mini`}),`, `,c.jsx(t.code,{children:`o1`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Khóa OpenAI API trong `,c.jsx(t.code,{children:`aiKey`}),`. Hỗ trợ các điểm cuối tương thích qua `,c.jsx(t.code,{children:`aiConfig.baseURL`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`zai`}),` (xAI Grok)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lớp`}),`: `,c.jsx(t.code,{children:`AiZAi`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDKs`}),`: `,c.jsx(t.code,{children:`@ai-sdk/xai`}),`, `,c.jsx(t.code,{children:`ai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`grok-4.5`}),`, `,c.jsx(t.code,{children:`grok-2`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Khóa xAI API trong `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`deepseek`}),` (DeepSeek API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Provider`}),`: `,c.jsx(t.code,{children:`aiProviderDeepSeek`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDKs`}),`: `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`, `,c.jsx(t.code,{children:`ai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mô hình`}),`: `,c.jsx(t.code,{children:`deepseek-chat`}),`, `,c.jsx(t.code,{children:`deepseek-reasoner`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Yêu cầu`}),`: Khóa DeepSeek API trong `,c.jsx(t.code,{children:`aiKey`}),` (hoặc biến môi trường `,c.jsx(t.code,{children:`DEEPSEEK_API_KEY`}),`). Mặc định `,c.jsx(t.code,{children:`baseURL`}),` là `,c.jsx(t.code,{children:`https://api.deepseek.com`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ-cấu-hình-designconfigjson`,children:`Ví dụ cấu hình (design.config.json)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsxs(t.p,{children:[`Để phát triển cục bộ mà không commit khóa lên Git, hãy sử dụng `,c.jsx(t.code,{children:`design.config.local.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy..."
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};