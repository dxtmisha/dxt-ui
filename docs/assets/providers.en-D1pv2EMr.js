import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/2. AI/11. Supported AI Providers`}),`
`,c.jsx(t.h1,{id:`supported-ai-providers`,children:`Supported AI Providers`}),`
`,c.jsxs(t.p,{children:[`Quick configuration reference of supported AI providers and models for `,c.jsx(t.code,{children:`design.config.json`}),` or `,c.jsx(t.code,{children:`design.config.local.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`configuration-keys`,children:`Configuration Keys`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiType`})}),` — Provider identifier or CLI runner type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiModel`})}),` — Target model identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiKey`})}),` — API authentication key (not required for CLI tools if already authenticated in the system).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiConfig`})}),` — Optional generation parameters (temperature, token limits, headers).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`provider-list-aitype`,children:`Provider List (aiType)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`gemini`}),` (Google Gemini API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiGoogle`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`@google/genai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-pro`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: Google AI API key in `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`gemini-cli`}),` (Google Gemini CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiGoogleCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: System `,c.jsx(t.code,{children:`gemini`}),` CLI installed in PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`antigravity-cli`}),` (Google Antigravity CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiAntigravityCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: System `,c.jsx(t.code,{children:`agy`}),` CLI installed in PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude`}),` (Anthropic Claude API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiClaude`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`@anthropic-ai/sdk`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`claude-3-7-sonnet-20250219`}),`, `,c.jsx(t.code,{children:`claude-3-5-sonnet-20241022`}),`, `,c.jsx(t.code,{children:`claude-3-5-haiku-20241022`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: Anthropic API key in `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude-cli`}),` (Anthropic Claude CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiClaudeCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: System `,c.jsx(t.code,{children:`claude`}),` CLI installed in PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(t.code,{children:`claude-3-5-sonnet`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude-agent`}),` (Anthropic Claude Agent SDK)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiClaudeAgent`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: Anthropic API key in `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`openai`}),` (OpenAI API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiOpenAi`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDK`}),`: `,c.jsx(t.code,{children:`openai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`gpt-4o`}),`, `,c.jsx(t.code,{children:`gpt-4o-mini`}),`, `,c.jsx(t.code,{children:`o3-mini`}),`, `,c.jsx(t.code,{children:`o1`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: OpenAI API key in `,c.jsx(t.code,{children:`aiKey`}),`. Supports compatible endpoints via `,c.jsx(t.code,{children:`aiConfig.baseURL`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`zai`}),` (xAI Grok)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Class`}),`: `,c.jsx(t.code,{children:`AiZAi`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDKs`}),`: `,c.jsx(t.code,{children:`@ai-sdk/xai`}),`, `,c.jsx(t.code,{children:`ai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`grok-4.5`}),`, `,c.jsx(t.code,{children:`grok-2`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: xAI API key in `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`deepseek`}),` (DeepSeek API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Provider`}),`: `,c.jsx(t.code,{children:`aiProviderDeepSeek`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SDKs`}),`: `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`, `,c.jsx(t.code,{children:`ai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Models`}),`: `,c.jsx(t.code,{children:`deepseek-chat`}),`, `,c.jsx(t.code,{children:`deepseek-reasoner`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Requires`}),`: DeepSeek API key in `,c.jsx(t.code,{children:`aiKey`}),` (or `,c.jsx(t.code,{children:`DEEPSEEK_API_KEY`}),` env variable). Defaults `,c.jsx(t.code,{children:`baseURL`}),` to `,c.jsx(t.code,{children:`https://api.deepseek.com`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`configuration-example-designconfigjson`,children:`Configuration Example (design.config.json)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsxs(t.p,{children:[`For local development without committing keys to Git, use `,c.jsx(t.code,{children:`design.config.local.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy..."
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};