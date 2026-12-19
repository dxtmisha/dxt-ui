import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Composables/useAi - Nhận phiên bản AI`}),`
`,c.jsx(n.h1,{id:`useai`,children:c.jsx(n.code,{children:`useAi`})}),`
`,c.jsx(n.p,{children:`Composable để nhận phiên bản adapter AI dựa trên cấu hình hiện tại của dự án.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`AiAbstract | undefined`}),` — Một phiên bản của lớp nhà cung cấp AI (như `,c.jsx(n.code,{children:`AiGoogle`}),`, `,c.jsx(n.code,{children:`AiGoogleCli`}),`, `,c.jsx(n.code,{children:`AiClaude`}),`, `,c.jsx(n.code,{children:`AiClaudeAgent`}),`, `,c.jsx(n.code,{children:`AiClaudeCli`}),`, `,c.jsx(n.code,{children:`AiOpenAi`}),`, `,c.jsx(n.code,{children:`AiZAi`}),`) tùy thuộc vào loại AI được cấu hình, hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu loại không được nhận dạng hoặc chưa được cấu hình.`]}),`
`,c.jsx(n.h2,{id:`cách-hoạt-động`,children:`Cách hoạt động`}),`
`,c.jsxs(n.p,{children:[`Composable đọc loại AI từ `,c.jsx(n.code,{children:`PropertiesConfig.getAiType()`}),` và khởi tạo lớp tương ứng:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude'`}),` — trả về `,c.jsx(n.code,{children:`AiClaude`}),` (Anthropic Claude API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude-agent'`}),` — trả về `,c.jsx(n.code,{children:`AiClaudeAgent`}),` (Anthropic Claude Agent SDK).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude-cli'`}),` — trả về `,c.jsx(n.code,{children:`AiClaudeCli`}),` (Giao diện dòng lệnh Claude CLI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'deepseek'`}),` — trả về `,c.jsx(n.code,{children:`AiSingle`}),` được cấu hình với `,c.jsx(n.code,{children:`aiProviderDeepSeek`}),` (DeepSeek API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'gemini'`}),` — trả về `,c.jsx(n.code,{children:`AiGoogle`}),` (Google Gemini API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'gemini-cli'`}),` — trả về `,c.jsx(n.code,{children:`AiGoogleCli`}),` (Giao diện dòng lệnh Google Gemini CLI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'openai'`}),` — trả về `,c.jsx(n.code,{children:`AiOpenAi`}),` (OpenAI GPT API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'zai'`}),` — trả về `,c.jsx(n.code,{children:`AiZAi`}),` (xAI / Grok API).`]}),`
`,c.jsxs(n.li,{children:[`Các loại khác trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useAi } from '@dxtmisha/scripts'

const ai = useAi()

if (ai) {
  const response = await ai.generate('Xin chào, AI!')
  console.log(response)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};