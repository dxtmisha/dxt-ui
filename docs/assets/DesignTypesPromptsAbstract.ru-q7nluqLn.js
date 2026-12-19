import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesPromptsAbstract - Абстрактный менеджер промптов и правил для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypespromptsabstract`,children:`Класс DesignTypesPromptsAbstract`}),`
`,c.jsxs(n.p,{children:[`Абстрактный класс `,c.jsx(n.code,{children:`DesignTypesPromptsAbstract`}),` предоставляет базовую архитектуру для сканирования, анализа, кэширования и компиляции файлов правил и промптов (`,c.jsx(n.code,{children:`ai-resources/`}),`) в обязательные инструкции для ИИ-ассистентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск промптов`}),`: Рекурсивный поиск файлов промптов и инструкций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальный MD5 кэш`}),`: Создание и ведение отдельных JSON файлов метаданных в `,c.jsx(n.code,{children:`ai-types-list/ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация метаданных через ИИ`}),`: Использование LLM для извлечения кратких названий и описаний правил.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Формирование обязательных правил`}),`: Компиляция форматированных директив для включения в `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры-конструктора`,children:`Параметры конструктора`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptsDir: string`}),` — относительный путь к директории с промптами (по умолчанию `,c.jsx(n.code,{children:`'ai-resources'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — экземпляр `,c.jsx(n.code,{children:`DesignTypesAi`}),` для выполнения запросов к ИИ и получения имени проекта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`abstract-getcachelist-designtypespromptcachelist`,children:c.jsx(n.code,{children:`abstract getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(n.p,{children:`Возвращает список метаданных промптов из кэша.`}),`
`,c.jsx(n.h3,{id:`abstract-make-promisethis`,children:c.jsx(n.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Обрабатывает файлы промптов и обновляет кэш метаданных.`}),`
`,c.jsx(n.h3,{id:`abstract-toaiprompts-promisestring`,children:c.jsx(n.code,{children:`abstract toAiPrompts(): Promise<string>`})}),`
`,c.jsx(n.p,{children:`Формирует строку обязательных правил для ИИ на основе промптов.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};