import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/10. Конфигурация (design.config.json)`}),`
`,c.jsx(n.h1,{id:`конфигурация-designconfigjson-для-ai-и-генерации-типов`,children:`Конфигурация design.config.json для AI и генерации типов`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`design.config.json`}),` является единым центром управления параметрами генерации AI-документации, компиляции типов TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`), сканирования исходников и подключения языковых моделей.`]}),`
`,c.jsxs(n.p,{children:[`Конфигурационный файл размещается в корне монорепозитория или в корне отдельного пакета библиотеки. Пакеты могут переопределять базовые настройки и наследовать их через механизм `,c.jsx(n.code,{children:`"extends"`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-минимального-конфига-для-ai`,children:`Пример минимального конфига для AI`}),`
`,c.jsxs(n.p,{children:[`Для работы ИИ-генератора `,c.jsx(n.code,{children:`dxt-types`}),` и сборщика системного промпта `,c.jsx(n.code,{children:`dxt-prompt`}),` достаточно указать параметры выбранного провайдера:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(n.h2,{id:`полный-пример-конфигурации-для-генерации-dts-и-ai-типов`,children:`Полный пример конфигурации для генерации .d.ts и AI-типов`}),`
`,c.jsx(n.p,{children:`Ниже приведен пример конфига со всеми параметрами, регулирующими компиляцию деклараций и сборку AI-контекста:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsx(n.h2,{id:`описание-параметров-для-ai-и-генерации-типов`,children:`Описание параметров для AI и генерации типов`}),`
`,c.jsx(n.h3,{id:`1-настройки-подключения-к-ии-провайдеру`,children:`1. Настройки подключения к ИИ-провайдеру`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiType`})}),` (`,c.jsx(n.code,{children:`string`}),`, по умолчанию: `,c.jsx(n.code,{children:`'gemini'`}),`) — провайдер искусственного интеллекта для оптимизации JSDoc и генерации описаний (подробный обзор см. в разделе `,c.jsx(n.em,{children:`«11. Поддерживаемые AI-провайдеры»`}),`). Поддерживаются:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gemini`}),` — официальный Google Gemini API (через `,c.jsx(n.code,{children:`@google/genai`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gemini-cli`}),` — вызовы через локальный интерфейс Gemini CLI (`,c.jsx(n.code,{children:`gemini`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`antigravity-cli`}),` — вызовы через консольный интерфейс Google Antigravity CLI (`,c.jsx(n.code,{children:`agy`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude`}),` — официальный Anthropic Claude API (через `,c.jsx(n.code,{children:`@anthropic-ai/sdk`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude-cli`}),` — вызовы через терминальную утилиту Claude Code CLI (`,c.jsx(n.code,{children:`claude`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`claude-agent`}),` — автономный режим через Anthropic Claude Agent SDK (`,c.jsx(n.code,{children:`@anthropic-ai/claude-agent-sdk`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`openai`}),` — модели OpenAI (GPT-4o, GPT-4o-mini и любые совместимые эндпоинты).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`zai`}),` — модели xAI Grok (через `,c.jsx(n.code,{children:`@ai-sdk/xai`}),` и Vercel AI SDK).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiModel`})}),` (`,c.jsx(n.code,{children:`string`}),`) — точный идентификатор модели нейросети (например: `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gpt-4o`}),`, `,c.jsx(n.code,{children:`claude-3-7-sonnet`}),`, `,c.jsx(n.code,{children:`grok-4.5`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiKey`})}),` (`,c.jsx(n.code,{children:`string`}),`) — API-ключ для авторизации в сервисе выбранного провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiConfig`})}),` (`,c.jsx(n.code,{children:`object`}),`) — объект тонких настроек генерации (например, температура генерации `,c.jsx(n.code,{children:`temperature: 0.2`}),`, лимиты токенов и кастомные заголовки).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiTypesConcurrency`})}),` (`,c.jsx(n.code,{children:`number`}),`, по умолчанию: `,c.jsx(n.code,{children:`8`}),`) — максимальное количество файлов типов, обрабатываемых моделью параллельно во время работы команды `,c.jsx(n.code,{children:`dxt-types`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-параметры-сканирования-и-компиляции-dts`,children:`2. Параметры сканирования и компиляции .d.ts`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesPaths`})}),` (`,c.jsx(n.code,{children:`string[]`}),`, по умолчанию: `,c.jsx(n.code,{children:`['src']`}),`) — массив путей к директориям с исходным кодом, которые сканируются для извлечения TypeScript-деклараций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesMatch`})}),` (`,c.jsx(n.code,{children:`string | string[]`}),`) — строковые шаблоны или регулярные выражения для включения в сборку только определенных файлов/компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesExclude`})}),` (`,c.jsx(n.code,{children:`string | string[]`}),`) — массив регулярных выражений или путей для исключения вспомогательных файлов, тестовых утилит и внутренней wiki из анализа типов (например: `,c.jsx(n.code,{children:`["\\\\.wiki\\\\.(d\\\\.)?ts$", "wiki/", "library/"]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesWithoutVue`})}),` (`,c.jsx(n.code,{children:`boolean`}),`, по умолчанию: `,c.jsx(n.code,{children:`false`}),`) — флаг режима компиляции. Установите `,c.jsx(n.code,{children:`true`}),` для чисто TypeScript/JavaScript пакетов без `,c.jsx(n.code,{children:`.vue`}),` компонентов: скрипт отключит вызовы `,c.jsx(n.code,{children:`vue-tsc`}),` и применит стандартный компилятор `,c.jsx(n.code,{children:`tsc`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`typesDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, по умолчанию: `,c.jsx(n.code,{children:`'ai-types-temp'`}),`) — имя временной директории, в которую `,c.jsx(n.code,{children:`dxt-types`}),` извлекает сырые `,c.jsx(n.code,{children:`.d.ts`}),` файлы перед очисткой и удалением приватных сущностей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`distDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, по умолчанию: `,c.jsx(n.code,{children:`'dist'`}),`) — директория со скомпилированным бандлом пакета, используемая генератором для сопоставления экспортов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-интеграция-в-системный-промпт`,children:`3. Интеграция в системный промпт`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiResourcesDir`})}),` (`,c.jsx(n.code,{children:`string`}),`, по умолчанию: `,c.jsx(n.code,{children:`'ai-resources'`}),`) — папка с узкопрофильными руководствами и стандартами. `,c.jsx(n.code,{children:`dxt-types`}),` сканирует её и формирует блок `,c.jsx(n.code,{children:`## Mandatory Rules`}),` в `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`promptScanDepth`})}),` (`,c.jsx(n.code,{children:`number`}),`, по умолчанию: `,c.jsx(n.code,{children:`6`}),`) — максимальная глубина рекурсивного обхода каталогов при поиске пакетов и сборе сводного `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`packagePrefix`})}),` (`,c.jsx(n.code,{children:`string`}),`) — префикс пакетов монорепозитория (например, `,c.jsx(n.code,{children:`@dxtmisha`}),` или `,c.jsx(n.code,{children:`@my-org`}),`), используемый для корректного формирования путей импорта в промптах.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`наследование-и-безопасность-api-ключей-local`,children:`Наследование и безопасность API-ключей (.local)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Наследование (`,c.jsx(n.code,{children:`extends`}),`):`]}),`
В монорепозиториях базовый конфиг размещается в корне, а пакеты внутри `,c.jsx(n.code,{children:`packages/*`}),` наследуют его через `,c.jsx(n.code,{children:`"extends": "../../design.config.json"`}),`, переопределяя только специфичные для себя параметры (`,c.jsx(n.code,{children:`typesWithoutVue`}),`, `,c.jsx(n.code,{children:`typesPaths`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Локальные ключи (`,c.jsx(n.code,{children:`design.config.local.json`}),`):`]}),`
Чтобы не коммитить персональные API-ключи (`,c.jsx(n.code,{children:`aiKey`}),`) в Git, создайте файл `,c.jsx(n.code,{children:`design.config.local.json`}),` рядом с основным конфигом. Скрипты автоматически подхватят локальные параметры поверх базовых. Сам файл `,c.jsx(n.code,{children:`*.local.json`}),` должен быть внесен в `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};