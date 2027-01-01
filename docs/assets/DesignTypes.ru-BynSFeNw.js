import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypes - Генератор типов для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypes`,children:`Класс DesignTypes`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypes`}),` — это специализированная утилита, предназначенная для сокращения разрыва между сложными определениями типов в коде и ИИ-помощниками по кодированию. Она автоматизирует извлечение, очистку и сжатие файлов деклараций TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`), используя ИИ для создания гипер-минималистичной версии системы типов проекта, которая обеспечивает максимальный контекст при минимальном потреблении токенов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое обнаружение`}),` — рекурсивно сканирует директории сборки для поиска релевантных файлов деклараций типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная фильтрация`}),` — автоматически исключает внутренние пропсы конструкторов и второстепенные типы логики, сохраняя публичные API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сжатие на базе ИИ`}),` — использует промпты LLM для удаления ненужных метаданных (импортов, комментариев, пустых строк) и консолидации определений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый вывод`}),` — объединяет несколько фрагментированных файлов деклараций в одну связную библиотеку типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация контекста`}),` — приоритизирует интерфейсы, перечисления и алиасы типов, наиболее важные для понимания ИИ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Инициализируйте генератор, указав исходную директорию, где расположены скомпилированные файлы деклараций.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — путь к входной директории (по умолчанию `,c.jsx(t.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypes } from '@dxtmisha/scripts'

const generator = new DesignTypes('packages/core/dist')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<this>`}),` — запускает полный конвейер генерации: сборку деклараций, MD5-кэширование, обработку через ИИ, генерацию описаний, MCP и сохранение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeSave(): Promise<this>`}),` — выполняет сохранение итоговых типов и метаданных без повторного обращения к ИИ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`конвейер-генерации-типов`,children:`Конвейер генерации типов`}),`
`,c.jsxs(t.p,{children:[`При выполнении `,c.jsx(t.code,{children:`make()`}),` класс координирует многоэтапный рабочий процесс:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Фильтрация файлов (`,c.jsx(t.code,{children:`getListByFilter`}),`)`]}),`: движок сканирует директорию на наличие файлов `,c.jsx(t.code,{children:`.d.ts`}),`, отфильтровывая детали внутренней реализации, такие как `,c.jsx(t.code,{children:`props.d.ts`}),` или `,c.jsx(t.code,{children:`types.d.ts`}),` внутри папок конструкторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Валидация контента (`,c.jsx(t.code,{children:`isContent`}),`)`]}),`: проверяет, что каждый файл действительно содержит значимые определения типов (интерфейсы, типы или перечисления) перед обработкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Консолидация (`,c.jsx(t.code,{children:`toOneFile`}),`)`]}),`: содержимое всех идентифицированных файлов объединяется в одну большую строку, помеченную путями к оригинальным файлам для контекста.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Трансформация ИИ (`,c.jsx(t.code,{children:`toAiEdit`}),`)`]}),`: объединенный контент отправляется ИИ-помощнику со специфическими инструкциями по удалению шаблонного кода, неанглийских комментариев и минимизации синтаксиса.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сохранение (`,c.jsx(t.code,{children:`save`}),`)`]}),`: финальная библиотека типов высокой плотности сохраняется по настроенному пути вывода (обычно указанному в `,c.jsx(t.code,{children:`UI_FILE_AI_TYPES`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Интеграция с .gitignore (`,c.jsx(t.code,{children:`initGitIgnore`}),`)`]}),`: автоматически добавляет созданные файлы (`,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-description.md`}),`, `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`) в `,c.jsx(t.code,{children:`.gitignore`}),` пакета в секцию `,c.jsx(t.code,{children:`# AI Resources`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`кейс-внедрение-контекста-для-ии`,children:`Кейс: Внедрение контекста для ИИ`}),`
`,c.jsx(t.p,{children:`Основная цель этого класса — создание «артефакта знаний», который может быть внедрен в системный промпт LLM, работающих над проектом. Предоставляя чистый, сжатый обзор всех доступных типов и интерфейсов, ИИ может писать типобезопасный код и понимать архитектуру компонентов с значительно более высокой точностью и меньшими затратами.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};