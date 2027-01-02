import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/2. AI/11. Поддерживаемые AI-провайдеры`}),`
`,c.jsx(t.h1,{id:`поддерживаемые-ai-провайдеры`,children:`Поддерживаемые AI-провайдеры`}),`
`,c.jsxs(t.p,{children:[`Справочник параметров подключения и поддерживаемых провайдеров искусственного интеллекта для настройки в `,c.jsx(t.code,{children:`design.config.json`}),` или `,c.jsx(t.code,{children:`design.config.local.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`параметры-конфигурации`,children:`Параметры конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiType`})}),` — тип провайдера или CLI-раннера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiModel`})}),` — идентификатор модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiKey`})}),` — API-ключ для авторизации (не требуется для CLI-инструментов, если они уже авторизованы в системе).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiConfig`})}),` — дополнительные параметры генерации (температура, токены, заголовки).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`список-провайдеров-aitype`,children:`Список провайдеров (aiType)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`gemini`}),` (Google Gemini API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiGoogle`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакет`}),`: `,c.jsx(t.code,{children:`@google/genai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-pro`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: API-ключ Google AI в `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`gemini-cli`}),` (Google Gemini CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiGoogleCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: Установленная в системе утилита `,c.jsx(t.code,{children:`gemini`}),` в PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`antigravity-cli`}),` (Google Antigravity CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiAntigravityCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: Установленная в системе утилита `,c.jsx(t.code,{children:`agy`}),` в PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gemini-2.5-flash`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude`}),` (Anthropic Claude API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiClaude`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакет`}),`: `,c.jsx(t.code,{children:`@anthropic-ai/sdk`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`claude-3-7-sonnet-20250219`}),`, `,c.jsx(t.code,{children:`claude-3-5-sonnet-20241022`}),`, `,c.jsx(t.code,{children:`claude-3-5-haiku-20241022`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: API-ключ Anthropic в `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude-cli`}),` (Anthropic Claude CLI)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiClaudeCli`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: Установленная в системе утилита `,c.jsx(t.code,{children:`claude`}),` в PATH.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(t.code,{children:`claude-3-5-sonnet`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`claude-agent`}),` (Anthropic Claude Agent SDK)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiClaudeAgent`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакет`}),`: `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: API-ключ Anthropic в `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`openai`}),` (OpenAI API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiOpenAi`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакет`}),`: `,c.jsx(t.code,{children:`openai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`gpt-4o`}),`, `,c.jsx(t.code,{children:`gpt-4o-mini`}),`, `,c.jsx(t.code,{children:`o3-mini`}),`, `,c.jsx(t.code,{children:`o1`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: API-ключ OpenAI в `,c.jsx(t.code,{children:`aiKey`}),`. Поддерживает совместимые эндпоинты через `,c.jsx(t.code,{children:`aiConfig.baseURL`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`zai`}),` (xAI Grok)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Класс`}),`: `,c.jsx(t.code,{children:`AiZAi`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакеты`}),`: `,c.jsx(t.code,{children:`@ai-sdk/xai`}),`, `,c.jsx(t.code,{children:`ai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`grok-4.5`}),`, `,c.jsx(t.code,{children:`grok-2`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: API-ключ xAI в `,c.jsx(t.code,{children:`aiKey`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`deepseek`}),` (DeepSeek API)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Провайдер`}),`: `,c.jsx(t.code,{children:`aiProviderDeepSeek`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакеты`}),`: `,c.jsx(t.code,{children:`@ai-sdk/openai`}),`, `,c.jsx(t.code,{children:`ai`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модели`}),`: `,c.jsx(t.code,{children:`deepseek-chat`}),`, `,c.jsx(t.code,{children:`deepseek-reasoner`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Требуется`}),`: API-ключ DeepSeek в `,c.jsx(t.code,{children:`aiKey`}),` (или переменная окружения `,c.jsx(t.code,{children:`DEEPSEEK_API_KEY`}),`). По умолчанию `,c.jsx(t.code,{children:`baseURL`}),` — `,c.jsx(t.code,{children:`https://api.deepseek.com`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-настройки-в-designconfigjson`,children:`Пример настройки в design.config.json`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsxs(t.p,{children:[`Для локальной разработки без коммита ключей в Git создайте `,c.jsx(t.code,{children:`design.config.local.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy..."
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};