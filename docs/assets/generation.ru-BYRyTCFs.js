import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/2. AI/5. Генерация документации`}),`
`,c.jsx(t.h1,{id:`генерация-документации-и-типов-dxt-types`,children:`Генерация документации и типов (dxt-types)`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-types`}),` и лежащий в ее основе класс `,c.jsx(t.code,{children:`DesignTypes`}),` отвечают за автоматическую компиляцию, очистку, сжатие и формирование полного набора AI-артефактов пакета.`]}),`
`,c.jsxs(t.p,{children:[`Скрипт превращает многотысячные файлы деклараций TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`) в компактный, оптимизированный по расходу токенов справочник типов `,c.jsx(t.code,{children:`ai-types.md`}),`, формирует архитектурный профиль `,c.jsx(t.code,{children:`ai-description.md`}),` и регистрирует ресурсы для протокола MCP.`]}),`
`,c.jsx(t.h2,{id:`архитектурный-конвейер-генерации`,children:`Архитектурный конвейер генерации`}),`
`,c.jsx(t.p,{children:`Процесс генерации разбит на четкие этапы:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`1. Сборка деклараций (`,c.jsx(t.code,{children:`DesignTypesBuild`}),`)`]}),`
Скрипт компилирует проект и извлекает `,c.jsx(t.code,{children:`.d.ts`}),` файлы во временную изолированную директорию (например, `,c.jsx(t.code,{children:`ai-types-temp/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`2. Фильтрация и очистка структуры (`,c.jsx(t.code,{children:`DesignTypesMake`}),`)`]}),`
Из деклараций автоматически удаляются все внутренние реализации, приватные (`,c.jsx(t.code,{children:`private`}),`) и защищенные (`,c.jsx(t.code,{children:`protected`}),`) поля и методы. Остается только чистый публичный интерфейс (API).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`3. Интеллектуальная оптимизация через ИИ (`,c.jsx(t.code,{children:`DesignTypesAi`}),`)`]}),`
ИИ-модель анализирует типы и сопутствующий JavaScript-код, удаляет избыточный шум и форматирует лаконичные JSDoc-описания на английском языке, генерируя файл `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`4. Обработка локальных промптов (`,c.jsx(t.code,{children:`DesignTypesPrompts`}),`)`]}),`
Скрипт сканирует папку `,c.jsx(t.code,{children:`ai-resources/`}),` пакета, собирает заголовки и правила узкопрофильных документов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`5. Генерация профиля пакета (`,c.jsx(t.code,{children:`DesignTypesDescription`}),`)`]}),`
Формируется файл `,c.jsx(t.code,{children:`ai-description.md`}),` со структурированным описанием назначения пакета, триггерами изучения и списком `,c.jsx(t.code,{children:`## Mandatory Rules`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`6. Регистрация ресурсов MCP (`,c.jsx(t.code,{children:`DesignTypesMcp`}),`)`]}),`
Создается файл `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`, содержащий URI-декларации всех типов, описаний, скриншотов и промптов пакета для MCP-клиентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`7. Очистка временных файлов`}),`
Временная директория сборки автоматически удаляется после завершения процесса.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`управление-генерацией-через-jsdoc-теги`,children:`Управление генерацией через JSDoc-теги`}),`
`,c.jsxs(t.p,{children:[`Движок очистки автоматически отсекает тривиальные комментарии, но `,c.jsx(t.strong,{children:`гарантированно сохраняет и переносит`}),` в `,c.jsx(t.code,{children:`ai-types.md`}),` специальные архитектурные теги:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@example`}),` (Примеры использования)`]}),` — демонстрирует ИИ правильный способ вызова метода, сервиса или компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@note`}),` (Архитектурные примечания)`]}),` — фиксирует сайд-эффекты, правила инициализации и жизненного цикла.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@warning`}),` (Предупреждения и ограничения)`]}),` — обращает внимание на критические моменты (например, «только для браузера / DOM» или «не вызывать в шаблоне»).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@remarks`}),` (Расширенные комментарии)`]}),` — передает развернутое пояснение сложной инженерной логики.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`@keywords`}),` (Поисковые теги)`]}),` — ключевые слова и синонимы, по которым ИИ-агент быстро находит нужный интерфейс или функцию через текстовый поиск без чтения всего файла.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-создаваемого-ai-descriptionmd`,children:`Структура создаваемого ai-description.md`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`ai-description.md`}),` формирует визитную карточку пакета для главного промпта:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Package Description`}),` — краткое определение технической роли пакета (1-2 предложения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Triggers for Studying ai-types.md`}),` — четкий список сценариев, при которых агент обязан прочитать `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Key Capabilities`}),` — перечень ключевых возможностей (строго по 1-3 слова на пункт).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mandatory Rules`}),` — реестр правил из `,c.jsx(t.code,{children:`ai-resources/`}),` с краткими триггерами.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`режимы-запуска`,children:`Режимы запуска`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Стандартная генерация с ИИ:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(t.p,{children:`Используется для полной пересборки типов и генерации новых описаний с обращением к API ИИ.`}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Быстрое сохранение без вызова ИИ (`,c.jsx(t.code,{children:`dxt-types-save`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsx(t.p,{children:`Быстрый режим, объединяющий существующий кэш типов и обновляющий MCP-ресурсы без сетевых запросов к ИИ.`}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};