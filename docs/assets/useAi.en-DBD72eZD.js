import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Composables/useAi - Get AI Instance`}),`
`,c.jsx(t.h1,{id:`useai`,children:c.jsx(t.code,{children:`useAi`})}),`
`,c.jsx(t.p,{children:`Composable to obtain an AI adapter instance based on the current project configuration.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`AiAbstract | undefined`}),` — An instance of the configured AI provider class (such as `,c.jsx(t.code,{children:`AiGoogle`}),`, `,c.jsx(t.code,{children:`AiGoogleCli`}),`, `,c.jsx(t.code,{children:`AiClaude`}),`, `,c.jsx(t.code,{children:`AiClaudeAgent`}),`, `,c.jsx(t.code,{children:`AiClaudeCli`}),`, `,c.jsx(t.code,{children:`AiOpenAi`}),`, `,c.jsx(t.code,{children:`AiZAi`}),`) depending on the configured AI type, or `,c.jsx(t.code,{children:`undefined`}),` if the type is unrecognized or unconfigured.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.p,{children:[`The composable reads the AI type from `,c.jsx(t.code,{children:`PropertiesConfig.getAiType()`}),` and instantiates the corresponding class:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude'`}),` — returns `,c.jsx(t.code,{children:`AiClaude`}),` (Anthropic Claude API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude-agent'`}),` — returns `,c.jsx(t.code,{children:`AiClaudeAgent`}),` (Anthropic Claude Agent SDK).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude-cli'`}),` — returns `,c.jsx(t.code,{children:`AiClaudeCli`}),` (Claude CLI interface).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'deepseek'`}),` — returns `,c.jsx(t.code,{children:`AiSingle`}),` configured with `,c.jsx(t.code,{children:`aiProviderDeepSeek`}),` (DeepSeek API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'gemini'`}),` — returns `,c.jsx(t.code,{children:`AiGoogle`}),` (Google Gemini API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'gemini-cli'`}),` — returns `,c.jsx(t.code,{children:`AiGoogleCli`}),` (Google Gemini CLI interface).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'openai'`}),` — returns `,c.jsx(t.code,{children:`AiOpenAi`}),` (OpenAI GPT API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'zai'`}),` — returns `,c.jsx(t.code,{children:`AiZAi`}),` (xAI / Grok API).`]}),`
`,c.jsxs(t.li,{children:[`Other types return `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useAi } from '@dxtmisha/scripts'

const ai = useAi()

if (ai) {
  const response = await ai.generate('Hello, AI!')
  console.log(response)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};