import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/9. Взаимодействие с AI`}),`
`,c.jsx(n.h1,{id:`взаимодействие-с-ai-ассистентами`,children:`Взаимодействие с AI-ассистентами`}),`
`,c.jsxs(n.p,{children:[`Архитектура AIDD в `,c.jsx(n.code,{children:`dxt-ui`}),` спроектирована для максимальной прозрачности, предсказуемости и экономии контекстных токенов при взаимодействии с AI-ассистентами.`]}),`
`,c.jsx(n.p,{children:`Вместо загрузки гигабайтов кодовой базы монорепозитория в контекстное окно модели, используется многоуровневая стратегия ленивой подгрузки данных и строгая иерархия приоритетов правил.`}),`
`,c.jsx(n.h2,{id:`стратегия-многоуровневой-загрузки-контекста`,children:`Стратегия многоуровневой загрузки контекста`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Уровень 1: Обзорный контекст (Старт диалога)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Загружается только файл `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Агент получает общие стандарты (AI Code Promise, Vue Style Guide) и краткие визитные карточки всех библиотек (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.em,{children:`Назначение:`}),` Агент знает обо всех модулях и возможностях системы, не перегружая память деталями.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Уровень 2: Углубленный контекст по требованию (On-Demand)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-types.md`})}),` — детальная спецификация TypeScript (загружается только при необходимости вызвать методы пакета или изучить сигнатуры).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-developer.md`})}),` — внутренние стандарты разработки (загружается только при редактировании исходного кода библиотеки).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-resources/*.md`})}),` — узкопрофильные регламенты (загружаются только при срабатывании триггеров из блока `,c.jsx(n.code,{children:`## Mandatory Rules`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-screenshot/`})}),` — визуальные снимки и DOM/CSS (загружаются при верстке и стилизации интерфейсов).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Уровень 3: Локальная память пакета`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-memory.md`})}),` — динамические правила и уроки, зафиксированные в текущем пакете.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-приоритетов-priority-chain`,children:`Иерархия приоритетов (Priority Chain)`}),`
`,c.jsx(n.p,{children:`При возникновении любых разногласий между файлами документации агент руководствуется строгой иерархией:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`1. `,c.jsx(n.code,{children:`ai-memory.md`}),` (Высший локальный приоритет)`]}),` — локальный опыт и прямые указания разработчика для конкретного пакета переопределяют любые другие правила.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`2. `,c.jsx(n.code,{children:`ai-instruction.md`}),` (Высший глобальный приоритет)`]}),` — проектные директивы в корне монорепозитория, переопределяющие базовые системные регламенты.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`3. `,c.jsx(n.code,{children:`ai-developer.md`})]}),` — утвержденные стандарты и архитектурные чек-листы разработки внутри пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`4. `,c.jsx(n.code,{children:`ai-resources/*.md`})]}),` — специализированные предметные стандарты (например, регламенты цветов, теней, отступов или работы с API).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`5. `,c.jsx(n.code,{children:`ai-prompt.md`})]}),` — базовые системные правила кодирования (AI Code Promise, Vue Style Guide) и описания библиотек.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`6. `,c.jsx(n.code,{children:`ai-types.md`})]}),` — кодовые сигнатуры и декларации типов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`практические-сценарии-взаимодействия`,children:`Практические сценарии взаимодействия`}),`
`,c.jsx(n.h3,{id:`сценарий-1-разработка-компонента-в-dxtmishad1`,children:`Сценарий 1: Разработка компонента в @dxtmisha/d1`}),`
`,c.jsxs(n.p,{children:[`Разработчик дает задачу: `,c.jsx(n.em,{children:`«Создай компонент D1Badge в пакете @dxtmisha/d1»`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Старт:`}),` Агент считывает `,c.jsx(n.code,{children:`ai-prompt.md`}),` и находит секцию пакета `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Изучение стандартов:`}),` Агент открывает `,c.jsx(n.code,{children:`packages/d1/ai-developer.md`}),` и знакомится со стандартами структуры файлов компонента и интеграции с `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Проверка ограничений памяти:`}),` Агент читает `,c.jsx(n.code,{children:`packages/d1/ai-memory.md`}),` и проверяет сохраненные правила.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Проверка Mandatory Rules:`}),` Агент сверяется с блоком `,c.jsx(n.code,{children:`## Mandatory Rules`}),` из `,c.jsx(n.code,{children:`ai-description.md`}),`, открывает `,c.jsx(n.code,{children:`ai-resources/colors-and-palettes.md`}),` и `,c.jsx(n.code,{children:`ai-resources/rounded.md`}),` для корректного применения токенов скругления и палитр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Написание кода:`}),` Компонент создается в строгом соответствии с требованиями всех четырех изученных документов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сценарий-2-использование-пакета-как-библиотеки-в-приложении`,children:`Сценарий 2: Использование пакета как библиотеки в приложении`}),`
`,c.jsxs(n.p,{children:[`Разработчик дает задачу: `,c.jsx(n.em,{children:`«Реализуй кэшируемый HTTP-клиент с обработкой ошибок»`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Старт:`}),` Агент читает корневой `,c.jsx(n.code,{children:`ai-prompt.md`}),` приложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Обнаружение зависимости:`}),` В сводке библиотек агент находит пакет `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` с описанием `,c.jsx(n.em,{children:`«HTTP client, state storage, i18n localization, ErrorCenter»`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Срабатывание триггера:`}),` Описание содержит триггер: `,c.jsx(n.em,{children:`«Study when working with HTTP requests, API caching, or ErrorCenter»`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Загрузка типов:`}),` Агент точечно открывает файл `,c.jsx(n.code,{children:`node_modules/@dxtmisha/functional-basic/ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Генерация точного кода:`}),` Агент находит класс `,c.jsx(n.code,{children:`ApiFetch`}),`, методы `,c.jsx(n.code,{children:`get()`}),` / `,c.jsx(n.code,{children:`post()`}),` и генератор ошибок `,c.jsx(n.code,{children:`ErrorCenter`}),`, создавая вызовы со 100% точностью и без выдуманных параметров.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`сценарий-3-добавление-глобальной-директивы-через-ai-instructionmd`,children:`Сценарий 3: Добавление глобальной директивы через ai-instruction.md`}),`
`,c.jsx(n.p,{children:`Тимлид решает временно ввести строгое ограничение во всех пакетах:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создается файл `,c.jsx(n.code,{children:`ai-instruction.md`}),` в корне репозитория с текстом директивы.`]}),`
`,c.jsxs(n.li,{children:[`Выполняется команда `,c.jsx(n.code,{children:`npm run prompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Скрипт внедряет директиву в конец `,c.jsx(n.code,{children:`ai-prompt.md`}),` в секцию `,c.jsx(n.code,{children:`High-Priority Directives`}),`.`]}),`
`,c.jsxs(n.li,{children:[`С этого момента любой AI-ассистент при чтении `,c.jsx(n.code,{children:`ai-prompt.md`}),` немедленно исполняет требование во всех пакетах монорепозитория.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`контрольная-матрица-взаимодействия`,children:`Контрольная матрица взаимодействия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`При добавлении нового метода или экспорта`}),` ➔ выполняется `,c.jsx(n.code,{children:`npm run types`}),` ➔ обновляются `,c.jsx(n.code,{children:`ai-types.md`}),` и `,c.jsx(n.code,{children:`ai-description.md`}),` ➔ выполняется `,c.jsx(n.code,{children:`npm run prompt`}),` ➔ обновляется глобальный `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`При создании нового тематического регламента`}),` ➔ создается файл в `,c.jsx(n.code,{children:`ai-resources/`}),` ➔ выполняется `,c.jsx(n.code,{children:`npm run types`}),` ➔ выполняется `,c.jsx(n.code,{children:`npm run prompt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`При корректировке поведения ИИ в диалоге`}),` ➔ используется триггер «Запомни» ➔ агент дописывает правило в `,c.jsx(n.code,{children:`ai-memory.md`}),` пакета без изменения существующих правил и без необходимости пересборки проекта.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};