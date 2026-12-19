import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/2. Экосистема файлов`}),`
`,c.jsx(n.h1,{id:`экосистема-ai-документации`,children:`Экосистема AI-документации`}),`
`,c.jsxs(n.p,{children:[`В экосистеме `,c.jsx(n.code,{children:`dxt-ui`}),` реализована многоуровневая структура машиночитаемых файлов для управления поведением AI-ассистентов. Центральным механизмом выступает распределенное ведение документации в пакетах с последующей автоматической агрегацией в единый глобальный контекст.`]}),`
`,c.jsx(n.p,{children:`Ниже представлен полный реестр файлов экосистемы и их зоны ответственности.`}),`
`,c.jsx(n.h2,{id:`глобальные-системные-файлы`,children:`Глобальные системные файлы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-prompt.md`}),` (Главный агрегированный системный промпт)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень монорепозитория.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` файл генерируется автоматически скриптом `,c.jsx(n.code,{children:`dxt-prompt`}),`. Объединяет базовые стандарты разработки (AI Code Promise, Vue Style Guide) и обходит все пакеты репозитория (включая зависимости в `,c.jsx(n.code,{children:`node_modules`}),`), извлекая их описания (`,c.jsx(n.code,{children:`ai-description.md`}),`), инструкции (`,c.jsx(n.code,{children:`ai-doc.md`}),`), ссылки на типы (`,c.jsx(n.code,{children:`ai-types.md`}),`), скриншоты (`,c.jsx(n.code,{children:`ai-screenshot/`}),`) и стандарты разработчика (`,c.jsx(n.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Использование:`}),` читается агентом в начале каждой сессии, является главным источником правил проекта.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-instruction.md`}),` (Глобальные высокоприоритетные директивы)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень монорепозитория.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` пишется разработчиком вручную при необходимости ввести срочные или временные правила. При выполнении `,c.jsx(n.code,{children:`dxt-prompt`}),` содержимое файла встраивается в конец `,c.jsx(n.code,{children:`ai-prompt.md`}),` в секцию `,c.jsx(n.code,{children:`High-Priority Directives`}),` и переопределяет любые базовые правила.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),` (Консолидированный реестр ресурсов MCP)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень монорепозитория.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` агрегированный список всех доступных ресурсов (документация, типы, скриншоты, промпты) для подключения к MCP-серверу (Model Context Protocol).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`внутреннее-использование-разработка-самого-пакета`,children:`Внутреннее использование (Разработка самого пакета)`}),`
`,c.jsx(n.p,{children:`Файлы, регламентирующие правила работы с исходным кодом конкретного пакета. Агент обращается к ним, когда разработчик просит изменить или расширить код внутри данного пакета.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-developer.md`}),` (Внутренние стандарты и паттерны разработки)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета (например, `,c.jsx(n.code,{children:`packages/d1/ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` фундаментальные правила о том, как правильно расширять функционал или создавать новые компоненты внутри библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ведение:`}),` поддерживается разработчиком вручную. В `,c.jsx(n.code,{children:`ai-prompt.md`}),` встраивается путь к файлу с требованием изучить его перед изменением кода пакета.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-memory.md`}),` (Локальная память пакета / Workspace Memory)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета (например, `,c.jsx(n.code,{children:`packages/scripts/ai-memory.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` динамические архитектурные ограничения, запреты и паттерны пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ведение:`}),` обновляется агентом в процессе диалога по команде `,c.jsx(n.strong,{children:`«Запомни»`}),` / `,c.jsx(n.strong,{children:`«Remember»`}),`. Имеет высший приоритет при принятии решений внутри пакета.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`materials/`}),` (Папка рабочих материалов и ТЗ)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета или конкретного компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` хранилище первичных материалов, макетов, спецификаций и технических заданий для решения крупных задач.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`внешнее-использование-пакет-как-библиотека`,children:`Внешнее использование (Пакет как библиотека)`}),`
`,c.jsx(n.p,{children:`Публичный интерфейс пакета, используемый скриптом-агрегатором и пакетами-потребителями.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-description.md`}),` (Техническое описание пакета и триггеры правил)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` автоматически формируется при генерации документации (`,c.jsx(n.code,{children:`npm run types`}),` / `,c.jsx(n.code,{children:`dxt-types`}),`). Содержит секции `,c.jsx(n.code,{children:`Core Purpose`}),`, `,c.jsx(n.code,{children:`Key Capabilities`}),`, `,c.jsx(n.code,{children:`Triggers for Studying ai-types.md`}),` и раздел `,c.jsx(n.code,{children:`## Mandatory Rules`}),` с триггерами правил из `,c.jsx(n.code,{children:`ai-resources/`}),`. Текст файла полностью встраивается в `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-doc.md`}),` (Специализированные руководства разработчика)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` создается вручную для описания уникальных нюансов логики, интеграций или стилей. Полностью встраивается в `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-resources/`}),` (Папка узкопрофильных стандартов и правил)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета (например, `,c.jsx(n.code,{children:`packages/d1/ai-resources/`}),`, `,c.jsx(n.code,{children:`packages/styles/ai-resources/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` содержит предметные регламенты в формате «Антипаттерн vs Рекомендуемый паттерн» (например, `,c.jsx(n.code,{children:`colors-and-palettes.md`}),`, `,c.jsx(n.code,{children:`skeleton.md`}),`, `,c.jsx(n.code,{children:`storage-state.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пример регламента (Zero-Duplication Skeleton):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`❌ `,c.jsx(n.em,{children:`Антипаттерн:`}),` дублирование разметки через `,c.jsx(n.code,{children:`v-if="isLoading"`}),` с кастомными серыми блоками-заглушками.`]}),`
`,c.jsxs(n.li,{children:[`✅ `,c.jsx(n.em,{children:`Паттерн дизайн-системы:`}),` оборачивание той же самой разметки в `,c.jsx(n.code,{children:`<MySkeleton :active="isLoading">`}),` с модификаторами скелетона.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Использование:`}),` анализируется при сборке документации (`,c.jsx(n.code,{children:`dxt-types`}),`) для автоматического формирования триггеров в блоке `,c.jsx(n.code,{children:`## Mandatory Rules`}),` файла `,c.jsx(n.code,{children:`ai-description.md`}),`. Агент загружает конкретный гайд только тогда, когда задача явно требует знания этих стандартов.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-types.md`}),` (Оптимизированная TypeScript-спецификация API)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` автоматически создается командой `,c.jsx(n.code,{children:`dxt-types`}),`. Содержит очищенные декларации типов, интерфейсов, классов и функций с JSDoc-описаниями и поисковыми тегами (`,c.jsx(n.code,{children:`@keywords`}),`), избавленные от приватных полей и деталей реализации.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-screenshot/`}),` (Визуальный контекст пакета)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` содержит снимки экрана интерфейса (`,c.jsx(n.code,{children:`.webp`}),`), отрендеренный DOM (`,c.jsx(n.code,{children:`screenshot-code.html`}),`) и примененные CSS-стили (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`), сгенерированные утилитой `,c.jsx(n.code,{children:`dxt-screenshot`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ai-mcp-resources.json`}),` (Ресурсная спецификация MCP пакета)`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расположение:`}),` корень пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Суть:`}),` карта URI-ресурсов пакета для экспорта в протокол Model Context Protocol.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};