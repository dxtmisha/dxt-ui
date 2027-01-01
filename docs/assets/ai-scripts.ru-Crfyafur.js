import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/2. Генерация AI-типов и промптов`}),`
`,c.jsx(t.h1,{id:`генерация-ai-типов-и-системного-промпта`,children:`Генерация AI-типов и системного промпта`}),`
`,c.jsxs(t.p,{children:[`В экосистеме `,c.jsx(t.strong,{children:`DXT UI`}),` процессы подготовки машиночитаемого контекста и обучения AI-ассистентов полностью автоматизированы с помощью двух взаимосвязанных CLI-команд: `,c.jsx(t.code,{children:`dxt-types`}),` (`,c.jsx(t.code,{children:`design-types.ts`}),`) и `,c.jsx(t.code,{children:`dxt-prompt`}),` (`,c.jsx(t.code,{children:`design-prompt.ts`}),`).`]}),`
`,c.jsx(t.p,{children:`Эти инструменты избавляют разработчика от ручного копирования документации и формируют строгие, оптимизированные по токенам кодовые контракты и консолидированные файлы системных правил.`}),`
`,c.jsx(t.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(t.h3,{id:`1-нулевая-толерантность-к-галлюцинациям-zero-hallucinations`,children:`1. Нулевая толерантность к галлюцинациям (Zero Hallucinations)`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-types`}),` извлекает TypeScript-декларации (`,c.jsx(t.code,{children:`.d.ts`}),`), очищает их от приватных полей и внутренней реализации, сохраняя только публичный интерфейс. ИИ-ассистент опирается исключительно на реальные экспорты библиотеки.`]}),`
`,c.jsx(t.h3,{id:`2-единый-источник-истины-single-source-of-truth`,children:`2. Единый источник истины (Single Source of Truth)`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-prompt`}),` рекурсивно обходит локальные пакеты и установленные зависимости `,c.jsx(t.code,{children:`node_modules`}),`, собирает метаданные и формирует в корне монорепозитория файл `,c.jsx(t.code,{children:`ai-prompt.md`}),`, который автоматически инициализирует контекст при старте любой AI-сессии.`]}),`
`,c.jsx(t.h3,{id:`3-нативная-поддержка-model-context-protocol-mcp`,children:`3. Нативная поддержка Model Context Protocol (MCP)`}),`
`,c.jsxs(t.p,{children:[`Оба скрипта автоматически генерируют ресурсные манифесты `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),` и `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`, позволяя современным AI-агентам подключаться к кодовой базе через протокол MCP.`]}),`
`,c.jsx(t.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsxs(t.h3,{id:`часть-1-генерация-типов-и-профиля-пакета-dxt-types`,children:[`Часть 1. Генерация типов и профиля пакета (`,c.jsx(t.code,{children:`dxt-types`}),`)`]}),`
`,c.jsx(t.h4,{id:`шаг-11-запустите-генерацию-типов-в-директории-пакета`,children:`Шаг 1.1. Запустите генерацию типов в директории пакета`}),`
`,c.jsx(t.p,{children:`После добавления или изменения функций, компонентов или интерфейсов выполните в папке пакета:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(t.p,{children:`Скрипт автоматически выполнит следующие действия:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Скомпилирует декларации TypeScript во временную изолированную директорию.`}),`
`,c.jsxs(t.li,{children:[`Удалит внутренние детали реализации, приватные (`,c.jsx(t.code,{children:`private`}),`) и защищенные (`,c.jsx(t.code,{children:`protected`}),`) свойства.`]}),`
`,c.jsxs(t.li,{children:[`Оптимизирует JSDoc-описания с помощью ИИ, сохранив критические архитектурные теги (`,c.jsx(t.code,{children:`@example`}),`, `,c.jsx(t.code,{children:`@note`}),`, `,c.jsx(t.code,{children:`@warning`}),`, `,c.jsx(t.code,{children:`@remarks`}),`, `,c.jsx(t.code,{children:`@keywords`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Создаст файл `,c.jsx(t.code,{children:`ai-types.md`}),` со сжатыми спецификациями типов.`]}),`
`,c.jsxs(t.li,{children:[`Сформирует профиль библиотеки `,c.jsx(t.code,{children:`ai-description.md`}),` с блоком `,c.jsx(t.code,{children:`## Mandatory Rules`}),` из папки `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Запишет ресурсный файл `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`DesignTypes: making AI types...
DesignTypes: AI types saved.
`})}),`
`,c.jsxs(t.h4,{id:`шаг-12-быстрое-сохранение-без-вызова-ии-dxt-types-save`,children:[`Шаг 1.2. Быстрое сохранение без вызова ИИ (`,c.jsx(t.code,{children:`dxt-types-save`}),`)`]}),`
`,c.jsx(t.p,{children:`Если требуется пересобрать типы из существующего кэша без сетевых обращений к API ИИ:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(t.h4,{id:`опции-команды-dxt-types`,children:[`Опции команды `,c.jsx(t.code,{children:`dxt-types`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types [--prompts DIR] [--dir DIR] [--dist DIR]
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`)`]}),`: Путь к папке локальных промптов и регламентов (по умолчанию `,c.jsx(t.code,{children:`ai-resources`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`)`]}),`: Временная директория для промежуточных деклараций (по умолчанию `,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`--dist`})}),`: Папка скомпилированных JS/DTS файлов пакета (по умолчанию `,c.jsx(t.code,{children:`dist`}),`).`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`часть-2-консолидация-глобального-промпта-dxt-prompt`,children:[`Часть 2. Консолидация глобального промпта (`,c.jsx(t.code,{children:`dxt-prompt`}),`)`]}),`
`,c.jsx(t.h4,{id:`шаг-21-запустите-генерацию-системного-промпта`,children:`Шаг 2.1. Запустите генерацию системного промпта`}),`
`,c.jsxs(t.p,{children:[`В корне монорепозитория выполните команду `,c.jsx(t.code,{children:`dxt-prompt`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsx(t.p,{children:`Скрипт выполнит сборку глобального контекста:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Рекурсивно просканирует настроенные директории модулей (`,c.jsx(t.code,{children:`packages/*`}),`, `,c.jsx(t.code,{children:`node_modules/@dxtmisha/*`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Соберет описания библиотек (`,c.jsx(t.code,{children:`ai-description.md`}),`), инструкции (`,c.jsx(t.code,{children:`ai-doc.md`}),`), ссылки на типы (`,c.jsx(t.code,{children:`ai-types.md`}),`) и скриншоты (`,c.jsx(t.code,{children:`ai-screenshot/`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Объединит системную роль, правила AI Code Promise (`,c.jsx(t.code,{children:`aiCodeGlobalPrompt`}),`) и стандарты Vue Style Guide (`,c.jsx(t.code,{children:`aiCodeVuePrompt`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Встроит высокоприоритетные директивы из `,c.jsx(t.code,{children:`ai-instruction.md`}),` (при наличии).`]}),`
`,c.jsxs(t.li,{children:[`Добавит чек-лист обязательного финального самоаудита (`,c.jsx(t.code,{children:`Self-Audit`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Запишет итоговый файл `,c.jsx(t.code,{children:`ai-prompt.md`}),` в корень проекта.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Generating AI prompt...
end
`})}),`
`,c.jsx(t.h4,{id:`шаг-22-генерация-с-реестром-mcp-ресурсов`,children:`Шаг 2.2. Генерация с реестром MCP-ресурсов`}),`
`,c.jsxs(t.p,{children:[`Для автоматической сборки единого файла `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` добавьте опцию `,c.jsx(t.code,{children:`--mcp`}),` (`,c.jsx(t.code,{children:`-m`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsx(t.h2,{id:`внутреннее-устройство-инструментов`,children:`Внутреннее устройство инструментов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Движок генерации типов (`,c.jsx(t.code,{children:`DesignTypes`}),`)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesBuild`}),` — управление временной компиляцией TypeScript-деклараций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesMake`}),` — очистка AST-деклараций и удаление приватных сущностей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesAi`}),` — взаимодействие с языковой моделью для нормализации JSDoc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesPrompts`}),` — кэширование и парсинг локальных правил `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesDescription`}),` — синтез технического описания `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DesignTypesMcp`}),` — регистрация ресурсов с MIME-типами в `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsxs(t.strong,{children:[`Движок агрегации промптов (`,c.jsx(t.code,{children:`LibraryAiPrompt`}),`)`]}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiPromptItem`}),` — сканер отдельного пакета и сборщик метаданных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiMcp`}),` — агрегатор реестра ресурсов `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiWiki`}),` — синхронизация MDX-документации.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`преимущества-перед-ручным-ведением-контекста`,children:`Преимущества перед ручным ведением контекста`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая актуализация`}),`: Контекст ИИ всегда точно соответствует реальному исходному коду проекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экономия токенов до 80%`}),`: Очистка типов и ленивая подгрузка по триггерам предотвращают переполнение контекстного окна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инструментальная независимость`}),`: Сгенерированный `,c.jsx(t.code,{children:`ai-prompt.md`}),` работает одинаково эффективно в Antigravity, Cursor, Windsurf, Claude Code и GitHub Copilot.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};