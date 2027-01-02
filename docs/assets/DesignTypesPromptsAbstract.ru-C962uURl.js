import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesPromptsAbstract - Абстрактный менеджер промптов и правил для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypespromptsabstract`,children:`Класс DesignTypesPromptsAbstract`}),`
`,c.jsxs(t.p,{children:[`Абстрактный класс `,c.jsx(t.code,{children:`DesignTypesPromptsAbstract`}),` предоставляет базовую архитектуру для сканирования, анализа, кэширования и компиляции файлов правил и промптов (`,c.jsx(t.code,{children:`ai-resources/`}),`) в обязательные инструкции для ИИ-ассистентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск промптов`}),`: Рекурсивный поиск файлов промптов и инструкций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальный MD5 кэш`}),`: Создание и ведение отдельных JSON файлов метаданных в `,c.jsx(t.code,{children:`ai-types-list/ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация метаданных через ИИ`}),`: Использование LLM для извлечения кратких названий и описаний правил.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Формирование обязательных правил`}),`: Компиляция форматированных директив для включения в `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры-конструктора`,children:`Параметры конструктора`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptsDir: string`}),` — относительный путь к директории с промптами (по умолчанию `,c.jsx(t.code,{children:`'ai-resources'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — экземпляр `,c.jsx(t.code,{children:`DesignTypesAi`}),` для выполнения запросов к ИИ и получения имени проекта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`abstract-getcachelist-designtypespromptcachelist`,children:c.jsx(t.code,{children:`abstract getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(t.p,{children:`Возвращает список метаданных промптов из кэша.`}),`
`,c.jsx(t.h3,{id:`abstract-make-promisethis`,children:c.jsx(t.code,{children:`abstract make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Обрабатывает файлы промптов и обновляет кэш метаданных.`}),`
`,c.jsx(t.h3,{id:`abstract-toaiprompts-promisestring`,children:c.jsx(t.code,{children:`abstract toAiPrompts(): Promise<string>`})}),`
`,c.jsx(t.p,{children:`Формирует строку обязательных правил для ИИ на основе промптов.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};