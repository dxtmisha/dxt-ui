import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Composables/useAi - Получение экземпляра AI`}),`
`,c.jsx(t.h1,{id:`useai`,children:c.jsx(t.code,{children:`useAi`})}),`
`,c.jsx(t.p,{children:`Композабл для получения экземпляра AI-адаптера на основе текущей конфигурации проекта.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`AiAbstract | undefined`}),` — экземпляр класса AI-провайдера (например, `,c.jsx(t.code,{children:`AiGoogle`}),`, `,c.jsx(t.code,{children:`AiGoogleCli`}),`, `,c.jsx(t.code,{children:`AiClaude`}),`, `,c.jsx(t.code,{children:`AiClaudeAgent`}),`, `,c.jsx(t.code,{children:`AiClaudeCli`}),`, `,c.jsx(t.code,{children:`AiOpenAi`}),`, `,c.jsx(t.code,{children:`AiZAi`}),`) в зависимости от настроенного типа AI, или `,c.jsx(t.code,{children:`undefined`}),`, если тип не распознан или не настроен.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Композабл считывает тип AI из `,c.jsx(t.code,{children:`PropertiesConfig.getAiType()`}),` и возвращает новый экземпляр соответствующего класса:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude'`}),` — возвращает `,c.jsx(t.code,{children:`AiClaude`}),` (интеграция с Anthropic Claude API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude-agent'`}),` — возвращает `,c.jsx(t.code,{children:`AiClaudeAgent`}),` (Anthropic Claude Agent SDK).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'claude-cli'`}),` — возвращает `,c.jsx(t.code,{children:`AiClaudeCli`}),` (CLI-интерфейс Claude).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'deepseek'`}),` — возвращает `,c.jsx(t.code,{children:`AiSingle`}),`, настроенный с `,c.jsx(t.code,{children:`aiProviderDeepSeek`}),` (DeepSeek API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'gemini'`}),` — возвращает `,c.jsx(t.code,{children:`AiGoogle`}),` (Google Gemini API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'gemini-cli'`}),` — возвращает `,c.jsx(t.code,{children:`AiGoogleCli`}),` (CLI-интерфейс Google Gemini).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'openai'`}),` — возвращает `,c.jsx(t.code,{children:`AiOpenAi`}),` (OpenAI GPT API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'zai'`}),` — возвращает `,c.jsx(t.code,{children:`AiZAi`}),` (xAI / Grok API).`]}),`
`,c.jsxs(t.li,{children:[`Другие типы возвращают `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useAi } from '@dxtmisha/scripts'

const ai = useAi()

if (ai) {
  const response = await ai.generate('Привет, AI!')
  console.log(response)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};