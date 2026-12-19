import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypes - Генератор типов для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypes`,children:`Класс DesignTypes`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypes`}),` — это специализированная утилита, предназначенная для сокращения разрыва между сложными определениями типов в коде и ИИ-помощниками по кодированию. Она автоматизирует извлечение, очистку и сжатие файлов деклараций TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`), используя ИИ для создания гипер-минималистичной версии системы типов проекта, которая обеспечивает максимальный контекст при минимальном потреблении токенов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое обнаружение`}),` — рекурсивно сканирует директории сборки для поиска релевантных файлов деклараций типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная фильтрация`}),` — автоматически исключает внутренние пропсы конструкторов и второстепенные типы логики, сохраняя публичные API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сжатие на базе ИИ`}),` — использует промпты LLM для удаления ненужных метаданных (импортов, комментариев, пустых строк) и консолидации определений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый вывод`}),` — объединяет несколько фрагментированных файлов деклараций в одну связную библиотеку типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация контекста`}),` — приоритизирует интерфейсы, перечисления и алиасы типов, наиболее важные для понимания ИИ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Инициализируйте генератор, указав исходную директорию, где расположены скомпилированные файлы деклараций.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — путь к входной директории (по умолчанию `,c.jsx(n.code,{children:`'dist'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypes } from '@dxtmisha/scripts'

const generator = new DesignTypes('packages/core/dist')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<this>`}),` — запускает полный конвейер генерации: сборку деклараций, MD5-кэширование, обработку через ИИ, генерацию описаний, MCP и сохранение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeSave(): Promise<this>`}),` — выполняет сохранение итоговых типов и метаданных без повторного обращения к ИИ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`конвейер-генерации-типов`,children:`Конвейер генерации типов`}),`
`,c.jsxs(n.p,{children:[`При выполнении `,c.jsx(n.code,{children:`make()`}),` класс координирует многоэтапный рабочий процесс:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Фильтрация файлов (`,c.jsx(n.code,{children:`getListByFilter`}),`)`]}),`: движок сканирует директорию на наличие файлов `,c.jsx(n.code,{children:`.d.ts`}),`, отфильтровывая детали внутренней реализации, такие как `,c.jsx(n.code,{children:`props.d.ts`}),` или `,c.jsx(n.code,{children:`types.d.ts`}),` внутри папок конструкторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Валидация контента (`,c.jsx(n.code,{children:`isContent`}),`)`]}),`: проверяет, что каждый файл действительно содержит значимые определения типов (интерфейсы, типы или перечисления) перед обработкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Консолидация (`,c.jsx(n.code,{children:`toOneFile`}),`)`]}),`: содержимое всех идентифицированных файлов объединяется в одну большую строку, помеченную путями к оригинальным файлам для контекста.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Трансформация ИИ (`,c.jsx(n.code,{children:`toAiEdit`}),`)`]}),`: объединенный контент отправляется ИИ-помощнику со специфическими инструкциями по удалению шаблонного кода, неанглийских комментариев и минимизации синтаксиса.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сохранение (`,c.jsx(n.code,{children:`save`}),`)`]}),`: финальная библиотека типов высокой плотности сохраняется по настроенному пути вывода (обычно указанному в `,c.jsx(n.code,{children:`UI_FILE_AI_TYPES`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Интеграция с .gitignore (`,c.jsx(n.code,{children:`initGitIgnore`}),`)`]}),`: автоматически добавляет созданные файлы (`,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-description.md`}),`, `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`) в `,c.jsx(n.code,{children:`.gitignore`}),` пакета в секцию `,c.jsx(n.code,{children:`# AI Resources`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`кейс-внедрение-контекста-для-ии`,children:`Кейс: Внедрение контекста для ИИ`}),`
`,c.jsx(n.p,{children:`Основная цель этого класса — создание «артефакта знаний», который может быть внедрен в системный промпт LLM, работающих над проектом. Предоставляя чистый, сжатый обзор всех доступных типов и интерфейсов, ИИ может писать типобезопасный код и понимать архитектуру компонентов с значительно более высокой точностью и меньшими затратами.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};