import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Composables/useAi - Получение экземпляра AI`}),`
`,c.jsx(n.h1,{id:`useai`,children:c.jsx(n.code,{children:`useAi`})}),`
`,c.jsx(n.p,{children:`Композабл для получения экземпляра AI-адаптера на основе текущей конфигурации проекта.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`AiAbstract | undefined`}),` — экземпляр класса AI-провайдера (например, `,c.jsx(n.code,{children:`AiGoogle`}),`, `,c.jsx(n.code,{children:`AiGoogleCli`}),`, `,c.jsx(n.code,{children:`AiClaude`}),`, `,c.jsx(n.code,{children:`AiClaudeAgent`}),`, `,c.jsx(n.code,{children:`AiClaudeCli`}),`, `,c.jsx(n.code,{children:`AiOpenAi`}),`, `,c.jsx(n.code,{children:`AiZAi`}),`) в зависимости от настроенного типа AI, или `,c.jsx(n.code,{children:`undefined`}),`, если тип не распознан или не настроен.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Композабл считывает тип AI из `,c.jsx(n.code,{children:`PropertiesConfig.getAiType()`}),` и возвращает новый экземпляр соответствующего класса:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude'`}),` — возвращает `,c.jsx(n.code,{children:`AiClaude`}),` (интеграция с Anthropic Claude API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude-agent'`}),` — возвращает `,c.jsx(n.code,{children:`AiClaudeAgent`}),` (Anthropic Claude Agent SDK).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'claude-cli'`}),` — возвращает `,c.jsx(n.code,{children:`AiClaudeCli`}),` (CLI-интерфейс Claude).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'deepseek'`}),` — возвращает `,c.jsx(n.code,{children:`AiSingle`}),`, настроенный с `,c.jsx(n.code,{children:`aiProviderDeepSeek`}),` (DeepSeek API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'gemini'`}),` — возвращает `,c.jsx(n.code,{children:`AiGoogle`}),` (Google Gemini API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'gemini-cli'`}),` — возвращает `,c.jsx(n.code,{children:`AiGoogleCli`}),` (CLI-интерфейс Google Gemini).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'openai'`}),` — возвращает `,c.jsx(n.code,{children:`AiOpenAi`}),` (OpenAI GPT API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'zai'`}),` — возвращает `,c.jsx(n.code,{children:`AiZAi`}),` (xAI / Grok API).`]}),`
`,c.jsxs(n.li,{children:[`Другие типы возвращают `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useAi } from '@dxtmisha/scripts'

const ai = useAi()

if (ai) {
  const response = await ai.generate('Привет, AI!')
  console.log(response)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};