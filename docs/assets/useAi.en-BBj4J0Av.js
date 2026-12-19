import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Composables/useAi - Get AI Instance`}),`
`,c.jsx(n.h1,{id:`useai`,children:c.jsx(n.code,{children:`useAi`})}),`
`,c.jsx(n.p,{children:`Composable to obtain an AI adapter instance based on the current project configuration.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`AiAbstract | undefined`}),` — An instance of the configured AI provider class (such as `,c.jsx(n.code,{children:`AiGoogle`}),`, `,c.jsx(n.code,{children:`AiGoogleCli`}),`, `,c.jsx(n.code,{children:`AiClaude`}),`, `,c.jsx(n.code,{children:`AiClaudeAgent`}),`, `,c.jsx(n.code,{children:`AiClaudeCli`}),`, `,c.jsx(n.code,{children:`AiOpenAi`}),`, `,c.jsx(n.code,{children:`AiZAi`}),`) depending on the configured AI type, or `,c.jsx(n.code,{children:`undefined`}),` if the type is unrecognized or unconfigured.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.p,{children:[`The composable reads the AI type from `,c.jsx(n.code,{children:`PropertiesConfig.getAiType()`}),` and instantiates the corresponding class:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude'`}),` — returns `,c.jsx(n.code,{children:`AiClaude`}),` (Anthropic Claude API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude-agent'`}),` — returns `,c.jsx(n.code,{children:`AiClaudeAgent`}),` (Anthropic Claude Agent SDK).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude-cli'`}),` — returns `,c.jsx(n.code,{children:`AiClaudeCli`}),` (Claude CLI interface).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'deepseek'`}),` — returns `,c.jsx(n.code,{children:`AiSingle`}),` configured with `,c.jsx(n.code,{children:`aiProviderDeepSeek`}),` (DeepSeek API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'gemini'`}),` — returns `,c.jsx(n.code,{children:`AiGoogle`}),` (Google Gemini API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'gemini-cli'`}),` — returns `,c.jsx(n.code,{children:`AiGoogleCli`}),` (Google Gemini CLI interface).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'openai'`}),` — returns `,c.jsx(n.code,{children:`AiOpenAi`}),` (OpenAI GPT API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'zai'`}),` — returns `,c.jsx(n.code,{children:`AiZAi`}),` (xAI / Grok API).`]}),`
`,c.jsxs(n.li,{children:[`Other types return `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useAi } from '@dxtmisha/scripts'

const ai = useAi()

if (ai) {
  const response = await ai.generate('Hello, AI!')
  console.log(response)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};