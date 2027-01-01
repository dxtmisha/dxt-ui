import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/2. AI/10. Конфигурация (design.config.json)`}),`
`,c.jsx(t.h1,{id:`конфигурация-designconfigjson-для-ai-и-генерации-типов`,children:`Конфигурация design.config.json для AI и генерации типов`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`design.config.json`}),` является единым центром управления параметрами генерации AI-документации, компиляции типов TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`), сканирования исходников и подключения языковых моделей.`]}),`
`,c.jsxs(t.p,{children:[`Конфигурационный файл размещается в корне монорепозитория или в корне отдельного пакета библиотеки. Пакеты могут переопределять базовые настройки и наследовать их через механизм `,c.jsx(t.code,{children:`"extends"`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-минимального-конфига-для-ai`,children:`Пример минимального конфига для AI`}),`
`,c.jsxs(t.p,{children:[`Для работы ИИ-генератора `,c.jsx(t.code,{children:`dxt-types`}),` и сборщика системного промпта `,c.jsx(t.code,{children:`dxt-prompt`}),` достаточно указать параметры выбранного провайдера:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(t.h2,{id:`полный-пример-конфигурации-для-генерации-dts-и-ai-типов`,children:`Полный пример конфигурации для генерации .d.ts и AI-типов`}),`
`,c.jsx(t.p,{children:`Ниже приведен пример конфига со всеми параметрами, регулирующими компиляцию деклараций и сборку AI-контекста:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "extends": "../../design.config.json",
  "packagePrefix": "@dxtmisha",
  "typesPaths": [
    "src"
  ],
  "typesMatch": [
    "Button",
    "Input"
  ],
  "typesExclude": [
    "\\\\.wiki\\\\.(d\\\\.)?ts$",
    "wiki/",
    "library/"
  ],
  "typesWithoutVue": false,
  "typesDir": "ai-types-temp",
  "distDir": "dist",
  "aiResourcesDir": "ai-resources",
  "promptScanDepth": 6,
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  },
  "aiTypesConcurrency": 8
}
`})}),`
`,c.jsx(t.h2,{id:`описание-параметров-для-ai-и-генерации-типов`,children:`Описание параметров для AI и генерации типов`}),`
`,c.jsx(t.h3,{id:`1-настройки-подключения-к-ии-провайдеру`,children:`1. Настройки подключения к ИИ-провайдеру`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiType`})}),` (`,c.jsx(t.code,{children:`string`}),`, по умолчанию: `,c.jsx(t.code,{children:`'gemini'`}),`) — провайдер искусственного интеллекта для оптимизации JSDoc и генерации описаний (подробный обзор см. в разделе `,c.jsx(t.em,{children:`«11. Поддерживаемые AI-провайдеры»`}),`). Поддерживаются:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gemini`}),` — официальный Google Gemini API (через `,c.jsx(t.code,{children:`@google/genai`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gemini-cli`}),` — вызовы через локальный интерфейс Gemini CLI (`,c.jsx(t.code,{children:`gemini`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`antigravity-cli`}),` — вызовы через консольный интерфейс Google Antigravity CLI (`,c.jsx(t.code,{children:`agy`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`claude`}),` — официальный Anthropic Claude API (через `,c.jsx(t.code,{children:`@anthropic-ai/sdk`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`claude-cli`}),` — вызовы через терминальную утилиту Claude Code CLI (`,c.jsx(t.code,{children:`claude`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`claude-agent`}),` — автономный режим через Anthropic Claude Agent SDK (`,c.jsx(t.code,{children:`@anthropic-ai/claude-agent-sdk`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`openai`}),` — модели OpenAI (GPT-4o, GPT-4o-mini и любые совместимые эндпоинты).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`zai`}),` — модели xAI Grok (через `,c.jsx(t.code,{children:`@ai-sdk/xai`}),` и Vercel AI SDK).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiModel`})}),` (`,c.jsx(t.code,{children:`string`}),`) — точный идентификатор модели нейросети (например: `,c.jsx(t.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(t.code,{children:`gpt-4o`}),`, `,c.jsx(t.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(t.code,{children:`grok-4.5`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiKey`})}),` (`,c.jsx(t.code,{children:`string`}),`) — API-ключ для авторизации в сервисе выбранного провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiConfig`})}),` (`,c.jsx(t.code,{children:`object`}),`) — объект тонких настроек генерации (например, температура генерации `,c.jsx(t.code,{children:`temperature: 0.2`}),`, лимиты токенов и кастомные заголовки).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiTypesConcurrency`})}),` (`,c.jsx(t.code,{children:`number`}),`, по умолчанию: `,c.jsx(t.code,{children:`8`}),`) — максимальное количество файлов типов, обрабатываемых моделью параллельно во время работы команды `,c.jsx(t.code,{children:`dxt-types`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-параметры-сканирования-и-компиляции-dts`,children:`2. Параметры сканирования и компиляции .d.ts`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesPaths`})}),` (`,c.jsx(t.code,{children:`string[]`}),`, по умолчанию: `,c.jsx(t.code,{children:`['src']`}),`) — массив путей к директориям с исходным кодом, которые сканируются для извлечения TypeScript-деклараций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesMatch`})}),` (`,c.jsx(t.code,{children:`string | string[]`}),`) — строковые шаблоны или регулярные выражения для включения в сборку только определенных файлов/компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesExclude`})}),` (`,c.jsx(t.code,{children:`string | string[]`}),`) — массив регулярных выражений или путей для исключения вспомогательных файлов, тестовых утилит и внутренней wiki из анализа типов (например: `,c.jsx(t.code,{children:`["\\\\.wiki\\\\.(d\\\\.)?ts$", "wiki/", "library/"]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesWithoutVue`})}),` (`,c.jsx(t.code,{children:`boolean`}),`, по умолчанию: `,c.jsx(t.code,{children:`false`}),`) — флаг режима компиляции. Установите `,c.jsx(t.code,{children:`true`}),` для чисто TypeScript/JavaScript пакетов без `,c.jsx(t.code,{children:`.vue`}),` компонентов: скрипт отключит вызовы `,c.jsx(t.code,{children:`vue-tsc`}),` и применит стандартный компилятор `,c.jsx(t.code,{children:`tsc`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`typesDir`})}),` (`,c.jsx(t.code,{children:`string`}),`, по умолчанию: `,c.jsx(t.code,{children:`'ai-types-temp'`}),`) — имя временной директории, в которую `,c.jsx(t.code,{children:`dxt-types`}),` извлекает сырые `,c.jsx(t.code,{children:`.d.ts`}),` файлы перед очисткой и удалением приватных сущностей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`distDir`})}),` (`,c.jsx(t.code,{children:`string`}),`, по умолчанию: `,c.jsx(t.code,{children:`'dist'`}),`) — директория со скомпилированным бандлом пакета, используемая генератором для сопоставления экспортов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-интеграция-в-системный-промпт`,children:`3. Интеграция в системный промпт`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`aiResourcesDir`})}),` (`,c.jsx(t.code,{children:`string`}),`, по умолчанию: `,c.jsx(t.code,{children:`'ai-resources'`}),`) — папка с узкопрофильными руководствами и стандартами. `,c.jsx(t.code,{children:`dxt-types`}),` сканирует её и формирует блок `,c.jsx(t.code,{children:`## Mandatory Rules`}),` в `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`promptScanDepth`})}),` (`,c.jsx(t.code,{children:`number`}),`, по умолчанию: `,c.jsx(t.code,{children:`6`}),`) — максимальная глубина рекурсивного обхода каталогов при поиске пакетов и сборе сводного `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`packagePrefix`})}),` (`,c.jsx(t.code,{children:`string`}),`) — префикс пакетов монорепозитория (например, `,c.jsx(t.code,{children:`@dxtmisha`}),` или `,c.jsx(t.code,{children:`@my-org`}),`), используемый для корректного формирования путей импорта в промптах.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`наследование-и-безопасность-api-ключей-local`,children:`Наследование и безопасность API-ключей (.local)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Наследование (`,c.jsx(t.code,{children:`extends`}),`):`]}),`
В монорепозиториях базовый конфиг размещается в корне, а пакеты внутри `,c.jsx(t.code,{children:`packages/*`}),` наследуют его через `,c.jsx(t.code,{children:`"extends": "../../design.config.json"`}),`, переопределяя только специфичные для себя параметры (`,c.jsx(t.code,{children:`typesWithoutVue`}),`, `,c.jsx(t.code,{children:`typesPaths`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Локальные ключи (`,c.jsx(t.code,{children:`design.config.local.json`}),`):`]}),`
Чтобы не коммитить персональные API-ключи (`,c.jsx(t.code,{children:`aiKey`}),`) в Git, создайте файл `,c.jsx(t.code,{children:`design.config.local.json`}),` рядом с основным конфигом. Скрипты автоматически подхватят локальные параметры поверх базовых. Сам файл `,c.jsx(t.code,{children:`*.local.json`}),` должен быть внесен в `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};