import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructure - Движок разрешения данных компонента`}),`
`,c.jsx(t.h1,{id:`класс-designstructure`,children:`Класс DesignStructure`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignStructure`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignStructure`}),` является фундаментальным разрешителем данных для компонентов дизайн-системы. Он координирует чтение, кэширование и обработку структурированных данных компонента, включая свойства, иерархии CSS-классов и токены стилей. Он выступает в качестве абстрактного слоя между сырыми файлами конфигурации и движками трансформации шаблонов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унифицированный доступ к данным`}),` — предоставляет централизованный API для получения всех метаданных, связанных с конкретным компонентом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальное кэширование`}),` — использует `,c.jsx(t.code,{children:`PropertiesCache`}),` для предотвращения избыточных операций с файловой системой и ускорения обработки нескольких компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинг подклассов`}),` — разрешает сложные иерархии CSS-классов для рекурсивных структур компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Предоставление токенов стилей`}),` — извлекает и форматирует токены дизайна в формат, готовый для генерации SCSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оркестрация соглашений об именовании`}),` — стандартизирует именование компонентов, дизайнов и файлов во всем процессе сборки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации разрешителя структуры укажите идентификатор компонента. Класс автоматически свяжет его с текущей конфигурацией дизайна проекта.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component?: string`}),` — идентификатор компонента (например, `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'list'`}),`). По умолчанию: `,c.jsx(t.code,{children:`'component'`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const structure = new DesignStructure('button')
const properties = structure.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): DesignStructureList`}),` — возвращает полный список свойств и метаданных компонента с использованием кэширования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getClasses(): DesignStructureClassesList`}),` — разрешает иерархию CSS-классов компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): string[]`}),` — возвращает отформатированные токены стилей, полученные из структуры компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`именование-и-идентификация`,children:`Именование и идентификация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesign(): string`}),` — возвращает идентификатор текущей дизайн-системы (например, `,c.jsx(t.code,{children:`'misha'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDesignFirst(): string`}),` — возвращает идентификатор дизайна с заглавной буквы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentName(): string`}),` — возвращает исходное имя компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentNameFirst(): string`}),` — возвращает имя компонента с заглавной буквы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFullComponentName(): string`}),` — объединяет названия дизайна и компонента (например, `,c.jsx(t.code,{children:`'MishaButton'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(): string`}),` — возвращает стандартизированное имя файла для реализации компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathName(): string`}),` — возвращает уникальный идентификатор для ключей кэша и системных путей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`конвейер-разрешения-resolution-pipeline`,children:`Конвейер разрешения (Resolution Pipeline)`}),`
`,c.jsxs(t.p,{children:[`При запросе данных (например, через `,c.jsx(t.code,{children:`get()`}),` или `,c.jsx(t.code,{children:`getClasses()`}),`) класс запускает модульный процесс разрешения:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка кэша`}),`: сначала проверяется, существуют ли уже обработанные данные в `,c.jsx(t.code,{children:`PropertiesCache`}),` под ключом, сгенерированным `,c.jsx(t.code,{children:`getPathName()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модульное делегирование`}),`: если данные в кэше отсутствуют, выполнение «тяжелой» работы делегируется специализированным классам «Read»:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureRead`}),`: управляет извлечением свойств и их значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureClasses`}),`: управляет построением деревьев классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`DesignStructureStyles`}),`: преобразует токены в строки стилей.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение`}),`: разрешенные данные сохраняются обратно в кэш для повышения производительности при последующих вызовах в течение того же цикла сборки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`интеграция-с-движками-шаблонов`,children:`Интеграция с движками шаблонов`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignStructure`}),` служит «источником истины» для таких классов, как `,c.jsx(t.code,{children:`DesignReplace`}),`. Стандартизируя процесс разрешения имен и путей, он гарантирует, что каждый сгенерированный файл (Vue, TS, SCSS) использует согласованные идентификаторы и поддерживает корректные ссылки по относительным путям в рабочем пространстве.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};