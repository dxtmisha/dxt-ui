import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`dxtmishaai`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`@dxtmisha/ai`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` — модульная TypeScript-библиотека для работы с ИИ-моделями поверх `,c.jsx(t.strong,{children:`Vercel AI SDK`}),` (`,c.jsx(t.code,{children:`ai`}),`). Она предоставляет единый API для одиночных запросов, многошаговых чатов, структурированного JSON-вывода, вызова инструментов (tools), мультимодальных вложений, локальных CLI/Agent-провайдеров и безопасного проксирования через собственный сервер.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(t.p,{children:`Установите базовый пакет и только те SDK провайдеров, которые действительно используются в проекте:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/ai ai
`})}),`
`,c.jsx(t.p,{children:`Опциональные SDK провайдеров (устанавливаются по необходимости):`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`# Облачные API-провайдеры
npm i @ai-sdk/openai
npm i @ai-sdk/anthropic
npm i @ai-sdk/google
npm i @ai-sdk/xai

# Claude Agent SDK (Node.js)
npm i @anthropic-ai/claude-agent-sdk

# Опциональная инициализация из design.config.json (Node.js, через @dxtmisha/ai/config)
npm i @dxtmisha/config
`})}),`
`,c.jsx(t.h2,{id:`для-чего-эта-библиотека`,children:`Для чего эта библиотека?`}),`
`,c.jsx(t.p,{children:`При работе с разными LLM-провайдерами постоянно приходится повторять один и тот же код: переключение SDK, нормализацию токенов, хранение истории диалога, защиту от гонок параллельных запросов, сжатие изображений или скрытие API-ключей за бэкенд-прокси.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/ai`}),` объединяет эти задачи в предсказуемые, строго типизированные классы, оставляя загрузку всех SDK ленивой и совместимой с tree-shaking.`]}),`
`,c.jsx(t.h2,{id:`что-внутри`,children:`Что внутри?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Одиночные запросы (`,c.jsx(t.code,{children:`AiSingle`}),`)`]}),` — генерация текста, потоковый вывод, структурированный JSON по схеме (`,c.jsx(t.code,{children:`Output.object()`}),`), вызов инструментов, сборка промптов/контекста и автоматическое сжатие изображений.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Диалоги и чаты (`,c.jsx(t.code,{children:`AiChat`}),`)`]}),` — управление историей сообщений, ограничение глубины истории, потоковые ответы, отмена запросов и политики конкурентности (`,c.jsx(t.code,{children:`reject`}),`, `,c.jsx(t.code,{children:`queue`}),`, `,c.jsx(t.code,{children:`abort-previous`}),`, `,c.jsx(t.code,{children:`allow`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Ленивый реестр провайдеров (`,c.jsx(t.code,{children:`AiProviders`}),`)`]}),` — регистрация только нужных провайдеров со встроенным LRU-кэшированием инициализированных клиентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Облачные API-провайдеры`}),` — OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Groq, OpenRouter, Qwen (DashScope), xAI (Grok) и Z.ai (GLM) с изолированными переменными окружения для ключей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локальные CLI- и Agent-провайдеры (Node.js)`}),` — интеграция локальных CLI (`,c.jsx(t.code,{children:`agy`}),`, `,c.jsx(t.code,{children:`claude`}),`, `,c.jsx(t.code,{children:`codex`}),`, `,c.jsx(t.code,{children:`copilot`}),`, `,c.jsx(t.code,{children:`agent`}),`, `,c.jsx(t.code,{children:`gemini`}),`, `,c.jsx(t.code,{children:`opencode`}),`, `,c.jsx(t.code,{children:`qwen`}),`) и `,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),` как нативных провайдеров `,c.jsx(t.code,{children:`LanguageModel`}),` стандарта Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасный браузерный прокси (`,c.jsx(t.code,{children:`AiEndpoint`}),` / `,c.jsx(t.code,{children:`aiProviderEndpoint`}),`)`]}),` — отправка запросов `,c.jsx(t.code,{children:`AiSingle`}),` и `,c.jsx(t.code,{children:`AiChat`}),` через собственный JSON/SSE эндпоинт (`,c.jsx(t.code,{children:`/api/chat`}),`), чтобы API-ключи никогда не попадали в клиентский бандл.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Точка входа конфигурации (`,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`)`]}),` — отдельный Node-вход с `,c.jsx(t.code,{children:`createAiByConfig()`}),` для инициализации `,c.jsx(t.code,{children:`AiSingle`}),` из `,c.jsx(t.code,{children:`design.config.json`}),` без попадания `,c.jsx(t.code,{children:`node:fs`}),` в браузерный бандл.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`принципы`,children:`Принципы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Независимость от провайдера`}),` — переключайтесь между OpenAI, Claude, Gemini, OpenAI-совместимыми API, локальными CLI или собственным бэкендом без переписывания бизнес-логики.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгий TypeScript`}),` — полная типизация конфигураций, потоковых событий, структурированных ответов, инструментов и статистики токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность для SSR и браузера`}),` — базовые клиенты (`,c.jsx(t.code,{children:`AiSingle`}),`, `,c.jsx(t.code,{children:`AiChat`}),`, `,c.jsx(t.code,{children:`AiEndpoint`}),`) работают в браузере, Edge и Node.js SSR без утечки состояния между запросами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая загрузка SDK`}),` — пакеты провайдеров импортируются динамически только при фактическом вызове.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/ai`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};