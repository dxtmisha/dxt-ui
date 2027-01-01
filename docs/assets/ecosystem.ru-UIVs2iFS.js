import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/2. AI/2. Экосистема файлов`}),`
`,c.jsx(t.h1,{id:`экосистема-ai-документации`,children:`Экосистема AI-документации`}),`
`,c.jsxs(t.p,{children:[`В экосистеме `,c.jsx(t.code,{children:`dxt-ui`}),` реализована многоуровневая структура машиночитаемых файлов для управления поведением AI-ассистентов. Центральным механизмом выступает распределенное ведение документации в пакетах с последующей автоматической агрегацией в единый глобальный контекст.`]}),`
`,c.jsx(t.p,{children:`Ниже представлен полный реестр файлов экосистемы и их зоны ответственности.`}),`
`,c.jsx(t.h2,{id:`глобальные-системные-файлы`,children:`Глобальные системные файлы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-prompt.md`}),` (Главный агрегированный системный промпт)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень монорепозитория.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` файл генерируется автоматически скриптом `,c.jsx(t.code,{children:`dxt-prompt`}),`. Объединяет базовые стандарты разработки (AI Code Promise, Vue Style Guide) и обходит все пакеты репозитория (включая зависимости в `,c.jsx(t.code,{children:`node_modules`}),`), извлекая их описания (`,c.jsx(t.code,{children:`ai-description.md`}),`), инструкции (`,c.jsx(t.code,{children:`ai-doc.md`}),`), ссылки на типы (`,c.jsx(t.code,{children:`ai-types.md`}),`), скриншоты (`,c.jsx(t.code,{children:`ai-screenshot/`}),`) и стандарты разработчика (`,c.jsx(t.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Использование:`}),` читается агентом в начале каждой сессии, является главным источником правил проекта.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-instruction.md`}),` (Глобальные высокоприоритетные директивы)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень монорепозитория.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` пишется разработчиком вручную при необходимости ввести срочные или временные правила. При выполнении `,c.jsx(t.code,{children:`dxt-prompt`}),` содержимое файла встраивается в конец `,c.jsx(t.code,{children:`ai-prompt.md`}),` в секцию `,c.jsx(t.code,{children:`High-Priority Directives`}),` и переопределяет любые базовые правила.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),` (Консолидированный реестр ресурсов MCP)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень монорепозитория.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` агрегированный список всех доступных ресурсов (документация, типы, скриншоты, промпты) для подключения к MCP-серверу (Model Context Protocol).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`внутреннее-использование-разработка-самого-пакета`,children:`Внутреннее использование (Разработка самого пакета)`}),`
`,c.jsx(t.p,{children:`Файлы, регламентирующие правила работы с исходным кодом конкретного пакета. Агент обращается к ним, когда разработчик просит изменить или расширить код внутри данного пакета.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-developer.md`}),` (Внутренние стандарты и паттерны разработки)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета (например, `,c.jsx(t.code,{children:`packages/d1/ai-developer.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` фундаментальные правила о том, как правильно расширять функционал или создавать новые компоненты внутри библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ведение:`}),` поддерживается разработчиком вручную. В `,c.jsx(t.code,{children:`ai-prompt.md`}),` встраивается путь к файлу с требованием изучить его перед изменением кода пакета.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-memory.md`}),` (Локальная память пакета / Workspace Memory)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета (например, `,c.jsx(t.code,{children:`packages/scripts/ai-memory.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` динамические архитектурные ограничения, запреты и паттерны пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ведение:`}),` обновляется агентом в процессе диалога по команде `,c.jsx(t.strong,{children:`«Запомни»`}),` / `,c.jsx(t.strong,{children:`«Remember»`}),`. Имеет высший приоритет при принятии решений внутри пакета.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`materials/`}),` (Папка рабочих материалов и ТЗ)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета или конкретного компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` хранилище первичных материалов, макетов, спецификаций и технических заданий для решения крупных задач.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`внешнее-использование-пакет-как-библиотека`,children:`Внешнее использование (Пакет как библиотека)`}),`
`,c.jsx(t.p,{children:`Публичный интерфейс пакета, используемый скриптом-агрегатором и пакетами-потребителями.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-description.md`}),` (Техническое описание пакета и триггеры правил)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` автоматически формируется при генерации документации (`,c.jsx(t.code,{children:`npm run types`}),` / `,c.jsx(t.code,{children:`dxt-types`}),`). Содержит секции `,c.jsx(t.code,{children:`Core Purpose`}),`, `,c.jsx(t.code,{children:`Key Capabilities`}),`, `,c.jsx(t.code,{children:`Triggers for Studying ai-types.md`}),` и раздел `,c.jsx(t.code,{children:`## Mandatory Rules`}),` с триггерами правил из `,c.jsx(t.code,{children:`ai-resources/`}),`. Текст файла полностью встраивается в `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-doc.md`}),` (Специализированные руководства разработчика)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` создается вручную для описания уникальных нюансов логики, интеграций или стилей. Полностью встраивается в `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-resources/`}),` (Папка узкопрофильных стандартов и правил)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета (например, `,c.jsx(t.code,{children:`packages/d1/ai-resources/`}),`, `,c.jsx(t.code,{children:`packages/styles/ai-resources/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` содержит предметные регламенты в формате «Антипаттерн vs Рекомендуемый паттерн» (например, `,c.jsx(t.code,{children:`colors-and-palettes.md`}),`, `,c.jsx(t.code,{children:`skeleton.md`}),`, `,c.jsx(t.code,{children:`storage-state.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пример регламента (Zero-Duplication Skeleton):`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`❌ `,c.jsx(t.em,{children:`Антипаттерн:`}),` дублирование разметки через `,c.jsx(t.code,{children:`v-if="isLoading"`}),` с кастомными серыми блоками-заглушками.`]}),`
`,c.jsxs(t.li,{children:[`✅ `,c.jsx(t.em,{children:`Паттерн дизайн-системы:`}),` оборачивание той же самой разметки в `,c.jsx(t.code,{children:`<MySkeleton :active="isLoading">`}),` с модификаторами скелетона.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Использование:`}),` анализируется при сборке документации (`,c.jsx(t.code,{children:`dxt-types`}),`) для автоматического формирования триггеров в блоке `,c.jsx(t.code,{children:`## Mandatory Rules`}),` файла `,c.jsx(t.code,{children:`ai-description.md`}),`. Агент загружает конкретный гайд только тогда, когда задача явно требует знания этих стандартов.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-types.md`}),` (Оптимизированная TypeScript-спецификация API)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` автоматически создается командой `,c.jsx(t.code,{children:`dxt-types`}),`. Содержит очищенные декларации типов, интерфейсов, классов и функций с JSDoc-описаниями и поисковыми тегами (`,c.jsx(t.code,{children:`@keywords`}),`), избавленные от приватных полей и деталей реализации.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-screenshot/`}),` (Визуальный контекст пакета)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` содержит снимки экрана интерфейса (`,c.jsx(t.code,{children:`.webp`}),`), отрендеренный DOM (`,c.jsx(t.code,{children:`screenshot-code.html`}),`) и примененные CSS-стили (`,c.jsx(t.code,{children:`screenshot-styles.css`}),`), сгенерированные утилитой `,c.jsx(t.code,{children:`dxt-screenshot`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ai-mcp-resources.json`}),` (Ресурсная спецификация MCP пакета)`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Суть:`}),` карта URI-ресурсов пакета для экспорта в протокол Model Context Protocol.`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};