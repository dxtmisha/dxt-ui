import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/11. Поддерживаемые AI-провайдеры`}),`
`,c.jsx(n.h1,{id:`поддерживаемые-ai-провайдеры`,children:`Поддерживаемые AI-провайдеры`}),`
`,c.jsxs(n.p,{children:[`Справочник параметров подключения и поддерживаемых провайдеров искусственного интеллекта для настройки в `,c.jsx(n.code,{children:`design.config.json`}),` или `,c.jsx(n.code,{children:`design.config.local.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`параметры-конфигурации`,children:`Параметры конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiType`})}),` — тип провайдера или CLI-раннера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiModel`})}),` — идентификатор модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiKey`})}),` — API-ключ для авторизации (не требуется для CLI-инструментов, если они уже авторизованы в системе).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiConfig`})}),` — дополнительные параметры генерации (температура, токены, заголовки).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`список-провайдеров-aitype`,children:`Список провайдеров (aiType)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`gemini`}),` (Google Gemini API)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiGoogle`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакет`}),`: `,c.jsx(n.code,{children:`@google/genai`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gemini-2.5-pro`}),`, `,c.jsx(n.code,{children:`gemini-2.5-flash`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: API-ключ Google AI в `,c.jsx(n.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`gemini-cli`}),` (Google Gemini CLI)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiGoogleCli`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: Установленная в системе утилита `,c.jsx(n.code,{children:`gemini`}),` в PATH.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`antigravity-cli`}),` (Google Antigravity CLI)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiAntigravityCli`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: Установленная в системе утилита `,c.jsx(n.code,{children:`agy`}),` в PATH.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`claude`}),` (Anthropic Claude API)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiClaude`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакет`}),`: `,c.jsx(n.code,{children:`@anthropic-ai/sdk`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`claude-3-7-sonnet-20250219`}),`, `,c.jsx(n.code,{children:`claude-3-5-sonnet-20241022`}),`, `,c.jsx(n.code,{children:`claude-3-5-haiku-20241022`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: API-ключ Anthropic в `,c.jsx(n.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`claude-cli`}),` (Anthropic Claude CLI)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiClaudeCli`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: Установленная в системе утилита `,c.jsx(n.code,{children:`claude`}),` в PATH.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(n.code,{children:`claude-3-5-sonnet`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`claude-agent`}),` (Anthropic Claude Agent SDK)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiClaudeAgent`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакет`}),`: `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: API-ключ Anthropic в `,c.jsx(n.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`openai`}),` (OpenAI API)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiOpenAi`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакет`}),`: `,c.jsx(n.code,{children:`openai`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`gpt-4o`}),`, `,c.jsx(n.code,{children:`gpt-4o-mini`}),`, `,c.jsx(n.code,{children:`o3-mini`}),`, `,c.jsx(n.code,{children:`o1`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: API-ключ OpenAI в `,c.jsx(n.code,{children:`aiKey`}),`. Поддерживает совместимые эндпоинты через `,c.jsx(n.code,{children:`aiConfig.baseURL`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`zai`}),` (xAI Grok)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Класс`}),`: `,c.jsx(n.code,{children:`AiZAi`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакеты`}),`: `,c.jsx(n.code,{children:`@ai-sdk/xai`}),`, `,c.jsx(n.code,{children:`ai`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`grok-4.5`}),`, `,c.jsx(n.code,{children:`grok-2`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: API-ключ xAI в `,c.jsx(n.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`deepseek`}),` (DeepSeek API)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Провайдер`}),`: `,c.jsx(n.code,{children:`aiProviderDeepSeek`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакеты`}),`: `,c.jsx(n.code,{children:`@ai-sdk/openai`}),`, `,c.jsx(n.code,{children:`ai`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модели`}),`: `,c.jsx(n.code,{children:`deepseek-chat`}),`, `,c.jsx(n.code,{children:`deepseek-reasoner`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Требуется`}),`: API-ключ DeepSeek в `,c.jsx(n.code,{children:`aiKey`}),` (или переменная окружения `,c.jsx(n.code,{children:`DEEPSEEK_API_KEY`}),`). По умолчанию `,c.jsx(n.code,{children:`baseURL`}),` — `,c.jsx(n.code,{children:`https://api.deepseek.com`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-настройки-в-designconfigjson`,children:`Пример настройки в design.config.json`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsxs(n.p,{children:[`Для локальной разработки без коммита ключей в Git создайте `,c.jsx(n.code,{children:`design.config.local.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy..."
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};