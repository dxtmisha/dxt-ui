import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/3. Память проекта`}),`
`,c.jsx(n.h1,{id:`локальная-память-пакета-ai-memorymd`,children:`Локальная память пакета (ai-memory.md)`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`ai-memory.md`}),` — это механизм долговременной памяти AI-агентов на уровне конкретного пакета монорепозитория. Он позволяет сохранять архитектурный опыт, принятые решения, выявленные ограничения и предпочтения разработчика между сессиями.`]}),`
`,c.jsx(n.p,{children:`В отличие от глобальных файлов правил, память пакета динамически наполняется в процессе совместной работы и обладает наивысшим локальным приоритетом при принятии решений агентом.`}),`
`,c.jsx(n.h2,{id:`зачем-нужна-локальная-память-в-монорепозитории`,children:`Зачем нужна локальная память в монорепозитории`}),`
`,c.jsxs(n.p,{children:[`В крупном проекте с десятками пакетов (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` и др.) разные части кодовой базы имеют свою специфику:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция контекста`}),` — правила и ограничения пакета `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` не должны загрязнять контекст пакета `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Предотвращение повторных ошибок`}),` — если разработчик однажды указал агенту на специфический нюанс (например, запрет использования таблиц в MDX для `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`), агент фиксирует это в памяти и никогда больше не повторяет ошибку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устранение зависимости от истории чата`}),` — при перезапуске контекста или открытии новой сессии агент первым шагом считывает `,c.jsx(n.code,{children:`ai-memory.md`}),` и сразу находится в курсе всех локальных договоренностей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`строгие-правила-ведения-ai-memorymd`,children:`Строгие правила ведения ai-memory.md`}),`
`,c.jsx(n.p,{children:`Для поддержания чистоты и эффективности памяти установлены жесткие правила:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Локальное размещение (Строго в корне пакета)`}),`
Файл `,c.jsx(n.code,{children:`ai-memory.md`}),` размещается исключительно в корне соответствующего пакета (например, `,c.jsx(n.code,{children:`packages/scripts/ai-memory.md`}),`). Использование файла памяти в корне всего монорепозитория для правил конкретного пакета запрещено.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Явный триггер разработчика`}),`
Агент обновляет `,c.jsx(n.code,{children:`ai-memory.md`}),` `,c.jsx(n.strong,{children:`только`}),` по прямому указанию разработчика (ключевые слова: «Запомни», «Зафиксируй в памяти», «Remember», «Save to memory») или при согласовании критических архитектурных фиксов.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Сохранение целостности и устранение дубликатов (Integrity & Deduplication)`}),`
При добавлении нового правила разрешено `,c.jsx(n.strong,{children:`только удалять явные дубликаты или устранять прямые конфликты`}),`. Само содержимое и формулировки существующих правил не должны изменяться, сокращаться или переписываться. Категорически запрещено удалять ранее установленные правила и ограничения.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Только критические архитектурные правила`}),`
В файл памяти запрещено добавлять рутинные логи изменений, историю чата или временные данные. Фиксируются только архитектурные запреты, договоренности по типизации, форматированию и структуре.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Относительные пути`}),`
В записях памяти используются только относительные пути от корня пакета; абсолютные пути запрещены.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-файла-ai-memorymd`,children:`Пример файла ai-memory.md`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# AI Workspace Memory (packages/scripts)

This file contains package-specific guidelines for @dxtmisha/scripts.

## Guidelines
- Follow strictly all global development principles from root ai-prompt.md.
- Documentation formatting rules for Storybook:
  - Do NOT use horizontal lines (---).
  - Do NOT use markdown tables (| ... |) — format all structured items as bullet lists (- **Key**: description).
  - Focus on practical developer workflows and actions, not internal engine details.
`})}),`
`,c.jsx(n.h2,{id:`сравнение-ai-memorymd-со-встроенной-памятью-ide`,children:`Сравнение ai-memory.md со встроенной памятью IDE`}),`
`,c.jsx(n.p,{children:`Современные редакторы кода и AI-плагины (Cursor, Windsurf, Claude Code) предлагают встроенные механизмы сохранения памяти и правил. Однако для профессиональной командной разработки и поддержки библиотек встроенные механизмы имеют три критических недостатка:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Привязка к вендору (Vendor Lock-in):`}),`
Память, сохраненная внутри Cursor, не переносится в Windsurf, Claude Code, GitHub Copilot или Antigravity IDE. Файл `,c.jsx(n.code,{children:`ai-memory.md`}),` написан в стандартном Markdown и одинаково понимается любым современным агентом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Отсутствие в системе контроля версий (Git):`}),`
Встроенная память редакторов хранится локально на машине разработчика и не коммитится в репозиторий. В результате при подключении нового разработчика к проекту его AI-ассистент начинает с «чистого листа» и повторяет те же ошибки. Файл `,c.jsx(n.code,{children:`ai-memory.md`}),` хранится в Git и синхронизирует инженерный контекст всей команды.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Отсутствие модульной изоляции (Package Scopes):`}),`
Встроенная память редактора чаще всего глобальна на весь репозиторий. В условиях монорепозитория правила для визуального UI-кита будут неизбежно засорять контекст работы над утилитами или бэкендом. Файл `,c.jsx(n.code,{children:`ai-memory.md`}),` строго локализован внутри своего пакета.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-использовать-память-в-работе`,children:`Как использовать память в работе`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Сохранение договоренности:`}),`
Разработчик: `,c.jsx(n.em,{children:`«Запомни: во всех storybook-документах этого пакета мы не используем горизонтальные разделители и таблицы»`}),`.
Агент: добавляет пункт в локальный `,c.jsx(n.code,{children:`ai-memory.md`}),` текущего пакета.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Чтение на старте сессии:`}),`
При получении любой задачи по пакету агент в соответствии с правилом `,c.jsx(n.strong,{children:`Chronological Guard`}),` первым делом открывает `,c.jsx(n.code,{children:`ai-memory.md`}),` и учитывает все сохраненные ограничения.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};