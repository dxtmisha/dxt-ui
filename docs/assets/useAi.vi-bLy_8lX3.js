import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Composables/useAi - Nhận phiên bản AI`}),`
`,c.jsx(t.h1,{id:`useai`,children:c.jsx(t.code,{children:`useAi`})}),`
`,c.jsx(t.p,{children:`Composable để nhận phiên bản adapter AI dựa trên cấu hình hiện tại của dự án.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`AiAbstract | undefined`}),` — Một phiên bản của lớp nhà cung cấp AI (như `,c.jsx(t.code,{children:`AiGoogle`}),`, `,c.jsx(t.code,{children:`AiGoogleCli`}),`, `,c.jsx(t.code,{children:`AiClaude`}),`, `,c.jsx(t.code,{children:`AiClaudeAgent`}),`, `,c.jsx(t.code,{children:`AiClaudeCli`}),`, `,c.jsx(t.code,{children:`AiOpenAi`}),`, `,c.jsx(t.code,{children:`AiZAi`}),`) tùy thuộc vào loại AI được cấu hình, hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu loại không được nhận dạng hoặc chưa được cấu hình.`]}),`
`,c.jsx(t.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(t.p,{children:[`Composable đọc loại AI từ `,c.jsx(t.code,{children:`PropertiesConfig.getAiType()`}),` và khởi tạo lớp tương ứng:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude'`}),` — trả về `,c.jsx(t.code,{children:`AiClaude`}),` (Anthropic Claude API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude-agent'`}),` — trả về `,c.jsx(t.code,{children:`AiClaudeAgent`}),` (Anthropic Claude Agent SDK).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude-cli'`}),` — trả về `,c.jsx(t.code,{children:`AiClaudeCli`}),` (Giao diện dòng lệnh Claude CLI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'deepseek'`}),` — trả về `,c.jsx(t.code,{children:`AiSingle`}),` được cấu hình với `,c.jsx(t.code,{children:`aiProviderDeepSeek`}),` (DeepSeek API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'gemini'`}),` — trả về `,c.jsx(t.code,{children:`AiGoogle`}),` (Google Gemini API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'gemini-cli'`}),` — trả về `,c.jsx(t.code,{children:`AiGoogleCli`}),` (Giao diện dòng lệnh Google Gemini CLI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'openai'`}),` — trả về `,c.jsx(t.code,{children:`AiOpenAi`}),` (OpenAI GPT API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'zai'`}),` — trả về `,c.jsx(t.code,{children:`AiZAi`}),` (xAI / Grok API).`]}),`
`,c.jsxs(t.li,{children:[`Các loại khác trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useAi } from '@dxtmisha/scripts'

const ai = useAi()

if (ai) {
  const response = await ai.generate('Xin chào, AI!')
  console.log(response)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};