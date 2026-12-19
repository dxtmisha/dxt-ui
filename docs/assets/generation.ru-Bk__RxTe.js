import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/5. Генерация документации`}),`
`,c.jsx(n.h1,{id:`генерация-документации-и-типов-dxt-types`,children:`Генерация документации и типов (dxt-types)`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-types`}),` и лежащий в ее основе класс `,c.jsx(n.code,{children:`DesignTypes`}),` отвечают за автоматическую компиляцию, очистку, сжатие и формирование полного набора AI-артефактов пакета.`]}),`
`,c.jsxs(n.p,{children:[`Скрипт превращает многотысячные файлы деклараций TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`) в компактный, оптимизированный по расходу токенов справочник типов `,c.jsx(n.code,{children:`ai-types.md`}),`, формирует архитектурный профиль `,c.jsx(n.code,{children:`ai-description.md`}),` и регистрирует ресурсы для протокола MCP.`]}),`
`,c.jsx(n.h2,{id:`архитектурный-конвейер-генерации`,children:`Архитектурный конвейер генерации`}),`
`,c.jsx(n.p,{children:`Процесс генерации разбит на четкие этапы:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`1. Сборка деклараций (`,c.jsx(n.code,{children:`DesignTypesBuild`}),`)`]}),`
Скрипт компилирует проект и извлекает `,c.jsx(n.code,{children:`.d.ts`}),` файлы во временную изолированную директорию (например, `,c.jsx(n.code,{children:`ai-types-temp/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`2. Фильтрация и очистка структуры (`,c.jsx(n.code,{children:`DesignTypesMake`}),`)`]}),`
Из деклараций автоматически удаляются все внутренние реализации, приватные (`,c.jsx(n.code,{children:`private`}),`) и защищенные (`,c.jsx(n.code,{children:`protected`}),`) поля и методы. Остается только чистый публичный интерфейс (API).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`3. Интеллектуальная оптимизация через ИИ (`,c.jsx(n.code,{children:`DesignTypesAi`}),`)`]}),`
ИИ-модель анализирует типы и сопутствующий JavaScript-код, удаляет избыточный шум и форматирует лаконичные JSDoc-описания на английском языке, генерируя файл `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`4. Обработка локальных промптов (`,c.jsx(n.code,{children:`DesignTypesPrompts`}),`)`]}),`
Скрипт сканирует папку `,c.jsx(n.code,{children:`ai-resources/`}),` пакета, собирает заголовки и правила узкопрофильных документов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`5. Генерация профиля пакета (`,c.jsx(n.code,{children:`DesignTypesDescription`}),`)`]}),`
Формируется файл `,c.jsx(n.code,{children:`ai-description.md`}),` со структурированным описанием назначения пакета, триггерами изучения и списком `,c.jsx(n.code,{children:`## Mandatory Rules`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`6. Регистрация ресурсов MCP (`,c.jsx(n.code,{children:`DesignTypesMcp`}),`)`]}),`
Создается файл `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`, содержащий URI-декларации всех типов, описаний, скриншотов и промптов пакета для MCP-клиентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`7. Очистка временных файлов`}),`
Временная директория сборки автоматически удаляется после завершения процесса.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`управление-генерацией-через-jsdoc-теги`,children:`Управление генерацией через JSDoc-теги`}),`
`,c.jsxs(n.p,{children:[`Движок очистки автоматически отсекает тривиальные комментарии, но `,c.jsx(n.strong,{children:`гарантированно сохраняет и переносит`}),` в `,c.jsx(n.code,{children:`ai-types.md`}),` специальные архитектурные теги:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@example`}),` (Примеры использования)`]}),` — демонстрирует ИИ правильный способ вызова метода, сервиса или компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@note`}),` (Архитектурные примечания)`]}),` — фиксирует сайд-эффекты, правила инициализации и жизненного цикла.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@warning`}),` (Предупреждения и ограничения)`]}),` — обращает внимание на критические моменты (например, «только для браузера / DOM» или «не вызывать в шаблоне»).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@remarks`}),` (Расширенные комментарии)`]}),` — передает развернутое пояснение сложной инженерной логики.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`@keywords`}),` (Поисковые теги)`]}),` — ключевые слова и синонимы, по которым ИИ-агент быстро находит нужный интерфейс или функцию через текстовый поиск без чтения всего файла.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-создаваемого-ai-descriptionmd`,children:`Структура создаваемого ai-description.md`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`ai-description.md`}),` формирует визитную карточку пакета для главного промпта:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Description`}),` — краткое определение технической роли пакета (1-2 предложения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Triggers for Studying ai-types.md`}),` — четкий список сценариев, при которых агент обязан прочитать `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Capabilities`}),` — перечень ключевых возможностей (строго по 1-3 слова на пункт).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Rules`}),` — реестр правил из `,c.jsx(n.code,{children:`ai-resources/`}),` с краткими триггерами.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`режимы-запуска`,children:`Режимы запуска`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Стандартная генерация с ИИ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsx(n.p,{children:`Используется для полной пересборки типов и генерации новых описаний с обращением к API ИИ.`}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Быстрое сохранение без вызова ИИ (`,c.jsx(n.code,{children:`dxt-types-save`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsx(n.p,{children:`Быстрый режим, объединяющий существующий кэш типов и обновляющий MCP-ресурсы без сетевых запросов к ИИ.`}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};