import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/2. Генерация AI-типов и промптов`}),`
`,c.jsx(n.h1,{id:`генерация-ai-типов-и-системного-промпта`,children:`Генерация AI-типов и системного промпта`}),`
`,c.jsxs(n.p,{children:[`В экосистеме `,c.jsx(n.strong,{children:`DXT UI`}),` процессы подготовки машиночитаемого контекста и обучения AI-ассистентов полностью автоматизированы с помощью двух взаимосвязанных CLI-команд: `,c.jsx(n.code,{children:`dxt-types`}),` (`,c.jsx(n.code,{children:`design-types.ts`}),`) и `,c.jsx(n.code,{children:`dxt-prompt`}),` (`,c.jsx(n.code,{children:`design-prompt.ts`}),`).`]}),`
`,c.jsx(n.p,{children:`Эти инструменты избавляют разработчика от ручного копирования документации и формируют строгие, оптимизированные по токенам кодовые контракты и консолидированные файлы системных правил.`}),`
`,c.jsx(n.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(n.h3,{id:`1-нулевая-толерантность-к-галлюцинациям-zero-hallucinations`,children:`1. Нулевая толерантность к галлюцинациям (Zero Hallucinations)`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-types`}),` извлекает TypeScript-декларации (`,c.jsx(n.code,{children:`.d.ts`}),`), очищает их от приватных полей и внутренней реализации, сохраняя только публичный интерфейс. ИИ-ассистент опирается исключительно на реальные экспорты библиотеки.`]}),`
`,c.jsx(n.h3,{id:`2-единый-источник-истины-single-source-of-truth`,children:`2. Единый источник истины (Single Source of Truth)`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-prompt`}),` рекурсивно обходит локальные пакеты и установленные зависимости `,c.jsx(n.code,{children:`node_modules`}),`, собирает метаданные и формирует в корне монорепозитория файл `,c.jsx(n.code,{children:`ai-prompt.md`}),`, который автоматически инициализирует контекст при старте любой AI-сессии.`]}),`
`,c.jsx(n.h3,{id:`3-нативная-поддержка-model-context-protocol-mcp`,children:`3. Нативная поддержка Model Context Protocol (MCP)`}),`
`,c.jsxs(n.p,{children:[`Оба скрипта автоматически генерируют ресурсные манифесты `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),` и `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`, позволяя современным AI-агентам подключаться к кодовой базе через протокол MCP.`]}),`
`,c.jsx(n.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsxs(n.h3,{id:`часть-1-генерация-типов-и-профиля-пакета-dxt-types`,children:[`Часть 1. Генерация типов и профиля пакета (`,c.jsx(n.code,{children:`dxt-types`}),`)`]}),`
`,c.jsx(n.h4,{id:`шаг-11-запустите-генерацию-типов-в-директории-пакета`,children:`Шаг 1.1. Запустите генерацию типов в директории пакета`}),`
`,c.jsx(n.p,{children:`После добавления или изменения функций, компонентов или интерфейсов выполните в папке пакета:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(n.p,{children:`Скрипт автоматически выполнит следующие действия:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Скомпилирует декларации TypeScript во временную изолированную директорию.`}),`
`,c.jsxs(n.li,{children:[`Удалит внутренние детали реализации, приватные (`,c.jsx(n.code,{children:`private`}),`) и защищенные (`,c.jsx(n.code,{children:`protected`}),`) свойства.`]}),`
`,c.jsxs(n.li,{children:[`Оптимизирует JSDoc-описания с помощью ИИ, сохранив критические архитектурные теги (`,c.jsx(n.code,{children:`@example`}),`, `,c.jsx(n.code,{children:`@note`}),`, `,c.jsx(n.code,{children:`@warning`}),`, `,c.jsx(n.code,{children:`@remarks`}),`, `,c.jsx(n.code,{children:`@keywords`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Создаст файл `,c.jsx(n.code,{children:`ai-types.md`}),` со сжатыми спецификациями типов.`]}),`
`,c.jsxs(n.li,{children:[`Сформирует профиль библиотеки `,c.jsx(n.code,{children:`ai-description.md`}),` с блоком `,c.jsx(n.code,{children:`## Mandatory Rules`}),` из папки `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Запишет ресурсный файл `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`DesignTypes: making AI types...
DesignTypes: AI types saved.
`})}),`
`,c.jsxs(n.h4,{id:`шаг-12-быстрое-сохранение-без-вызова-ии-dxt-types-save`,children:[`Шаг 1.2. Быстрое сохранение без вызова ИИ (`,c.jsx(n.code,{children:`dxt-types-save`}),`)`]}),`
`,c.jsx(n.p,{children:`Если требуется пересобрать типы из существующего кэша без сетевых обращений к API ИИ:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(n.h4,{id:`опции-команды-dxt-types`,children:[`Опции команды `,c.jsx(n.code,{children:`dxt-types`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types [--prompts DIR] [--dir DIR] [--dist DIR]
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`)`]}),`: Путь к папке локальных промптов и регламентов (по умолчанию `,c.jsx(n.code,{children:`ai-resources`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`)`]}),`: Временная директория для промежуточных деклараций (по умолчанию `,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`--dist`})}),`: Папка скомпилированных JS/DTS файлов пакета (по умолчанию `,c.jsx(n.code,{children:`dist`}),`).`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`часть-2-консолидация-глобального-промпта-dxt-prompt`,children:[`Часть 2. Консолидация глобального промпта (`,c.jsx(n.code,{children:`dxt-prompt`}),`)`]}),`
`,c.jsx(n.h4,{id:`шаг-21-запустите-генерацию-системного-промпта`,children:`Шаг 2.1. Запустите генерацию системного промпта`}),`
`,c.jsxs(n.p,{children:[`В корне монорепозитория выполните команду `,c.jsx(n.code,{children:`dxt-prompt`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsx(n.p,{children:`Скрипт выполнит сборку глобального контекста:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Рекурсивно просканирует настроенные директории модулей (`,c.jsx(n.code,{children:`packages/*`}),`, `,c.jsx(n.code,{children:`node_modules/@dxtmisha/*`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Соберет описания библиотек (`,c.jsx(n.code,{children:`ai-description.md`}),`), инструкции (`,c.jsx(n.code,{children:`ai-doc.md`}),`), ссылки на типы (`,c.jsx(n.code,{children:`ai-types.md`}),`) и скриншоты (`,c.jsx(n.code,{children:`ai-screenshot/`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Объединит системную роль, правила AI Code Promise (`,c.jsx(n.code,{children:`aiCodeGlobalPrompt`}),`) и стандарты Vue Style Guide (`,c.jsx(n.code,{children:`aiCodeVuePrompt`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Встроит высокоприоритетные директивы из `,c.jsx(n.code,{children:`ai-instruction.md`}),` (при наличии).`]}),`
`,c.jsxs(n.li,{children:[`Добавит чек-лист обязательного финального самоаудита (`,c.jsx(n.code,{children:`Self-Audit`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Запишет итоговый файл `,c.jsx(n.code,{children:`ai-prompt.md`}),` в корень проекта.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Generating AI prompt...
end
`})}),`
`,c.jsx(n.h4,{id:`шаг-22-генерация-с-реестром-mcp-ресурсов`,children:`Шаг 2.2. Генерация с реестром MCP-ресурсов`}),`
`,c.jsxs(n.p,{children:[`Для автоматической сборки единого файла `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` добавьте опцию `,c.jsx(n.code,{children:`--mcp`}),` (`,c.jsx(n.code,{children:`-m`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsx(n.h2,{id:`внутреннее-устройство-инструментов`,children:`Внутреннее устройство инструментов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Движок генерации типов (`,c.jsx(n.code,{children:`DesignTypes`}),`)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesBuild`}),` — управление временной компиляцией TypeScript-деклараций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesMake`}),` — очистка AST-деклараций и удаление приватных сущностей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesAi`}),` — взаимодействие с языковой моделью для нормализации JSDoc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesPrompts`}),` — кэширование и парсинг локальных правил `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesDescription`}),` — синтез технического описания `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DesignTypesMcp`}),` — регистрация ресурсов с MIME-типами в `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsxs(n.strong,{children:[`Движок агрегации промптов (`,c.jsx(n.code,{children:`LibraryAiPrompt`}),`)`]}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiPromptItem`}),` — сканер отдельного пакета и сборщик метаданных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiMcp`}),` — агрегатор реестра ресурсов `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiWiki`}),` — синхронизация MDX-документации.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`преимущества-перед-ручным-ведением-контекста`,children:`Преимущества перед ручным ведением контекста`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая актуализация`}),`: Контекст ИИ всегда точно соответствует реальному исходному коду проекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экономия токенов до 80%`}),`: Очистка типов и ленивая подгрузка по триггерам предотвращают переполнение контекстного окна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инструментальная независимость`}),`: Сгенерированный `,c.jsx(n.code,{children:`ai-prompt.md`}),` работает одинаково эффективно в Antigravity, Cursor, Windsurf, Claude Code и GitHub Copilot.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};