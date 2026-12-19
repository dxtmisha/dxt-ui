import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`dxtmishaai`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`@dxtmisha/ai`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` — модульная TypeScript-библиотека для работы с ИИ-моделями поверх `,c.jsx(n.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(n.code,{children:`ai`}),`). Она предоставляет единый API для одиночных запросов, многошаговых чатов, структурированного JSON-вывода, вызова инструментов (tools), мультимодальных вложений, локальных CLI/Agent-провайдеров и безопасного проксирования через собственный сервер.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(n.p,{children:`Установите базовый пакет и только те SDK провайдеров, которые действительно используются в проекте:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/ai ai
`})}),`
`,c.jsx(n.p,{children:`Опциональные SDK провайдеров (устанавливаются по необходимости):`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`# Облачные API-провайдеры
npm i @ai-sdk/openai
npm i @ai-sdk/anthropic
npm i @ai-sdk/google
npm i @ai-sdk/xai

# Claude Agent SDK (Node.js)
npm i @anthropic-ai/claude-agent-sdk

# Опциональная инициализация из design.config.json (Node.js, через @dxtmisha/ai/config)
npm i @dxtmisha/config
`})}),`
`,c.jsx(n.h2,{id:`для-чего-эта-библиотека`,children:`Для чего эта библиотека?`}),`
`,c.jsx(n.p,{children:`При работе с разными LLM-провайдерами постоянно приходится повторять один и тот же код: переключение SDK, нормализацию токенов, хранение истории диалога, защиту от гонок параллельных запросов, сжатие изображений или скрытие API-ключей за бэкенд-прокси.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/ai`}),` объединяет эти задачи в предсказуемые, строго типизированные классы, оставляя загрузку всех SDK ленивой и совместимой с tree-shaking.`]}),`
`,c.jsx(n.h2,{id:`что-внутри`,children:`Что внутри?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Одиночные запросы (`,c.jsx(n.code,{children:`AiSingle`}),`)`]}),` — генерация текста, потоковый вывод, структурированный JSON по схеме (`,c.jsx(n.code,{children:`Output.object()`}),`), вызов инструментов, сборка промптов/контекста и автоматическое сжатие изображений.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Диалоги и чаты (`,c.jsx(n.code,{children:`AiChat`}),`)`]}),` — управление историей сообщений, ограничение глубины истории, потоковые ответы, отмена запросов и политики конкурентности (`,c.jsx(n.code,{children:`reject`}),`, `,c.jsx(n.code,{children:`queue`}),`, `,c.jsx(n.code,{children:`abort-previous`}),`, `,c.jsx(n.code,{children:`allow`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Ленивый реестр провайдеров (`,c.jsx(n.code,{children:`AiProviders`}),`)`]}),` — регистрация только нужных провайдеров со встроенным LRU-кэшированием инициализированных клиентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Облачные API-провайдеры`}),` — OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Groq, OpenRouter, Qwen (DashScope), xAI (Grok) и Z.ai (GLM) с изолированными переменными окружения для ключей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локальные CLI- и Agent-провайдеры (Node.js)`}),` — интеграция локальных CLI (`,c.jsx(n.code,{children:`agy`}),`, `,c.jsx(n.code,{children:`claude`}),`, `,c.jsx(n.code,{children:`codex`}),`, `,c.jsx(n.code,{children:`copilot`}),`, `,c.jsx(n.code,{children:`agent`}),`, `,c.jsx(n.code,{children:`gemini`}),`, `,c.jsx(n.code,{children:`opencode`}),`, `,c.jsx(n.code,{children:`qwen`}),`) и `,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),` как нативных провайдеров `,c.jsx(n.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасный браузерный прокси (`,c.jsx(n.code,{children:`AiEndpoint`}),` / `,c.jsx(n.code,{children:`aiProviderEndpoint`}),`)`]}),` — отправка запросов `,c.jsx(n.code,{children:`AiSingle`}),` и `,c.jsx(n.code,{children:`AiChat`}),` через собственный JSON/SSE эндпоинт (`,c.jsx(n.code,{children:`/api/chat`}),`), чтобы API-ключи никогда не попадали в клиентский бандл.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Точка входа конфигурации (`,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`)`]}),` — отдельный Node-вход с `,c.jsx(n.code,{children:`createAiByConfig()`}),` для инициализации `,c.jsx(n.code,{children:`AiSingle`}),` из `,c.jsx(n.code,{children:`design.config.json`}),` без попадания `,c.jsx(n.code,{children:`node:fs`}),` в браузерный бандл.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`принципы`,children:`Принципы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Независимость от провайдера`}),` — переключайтесь между OpenAI, Claude, Gemini, OpenAI-совместимыми API, локальными CLI или собственным бэкендом без переписывания бизнес-логики.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгий TypeScript`}),` — полная типизация конфигураций, потоковых событий, структурированных ответов, инструментов и статистики токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность для SSR и браузера`}),` — базовые клиенты (`,c.jsx(n.code,{children:`AiSingle`}),`, `,c.jsx(n.code,{children:`AiChat`}),`, `,c.jsx(n.code,{children:`AiEndpoint`}),`) работают в браузере, Edge и Node.js SSR без утечки состояния между запросами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая загрузка SDK`}),` — пакеты провайдеров импортируются динамически только при фактическом вызове.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};