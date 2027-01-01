import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignStructure - Движок разрешения данных компонента`}),`
`,c.jsx(n.h1,{id:`класс-designstructure`,children:`Класс DesignStructure`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignStructure`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignStructure`}),` является фундаментальным разрешителем данных для компонентов дизайн-системы. Он координирует чтение, кэширование и обработку структурированных данных компонента, включая свойства, иерархии CSS-классов и токены стилей. Он выступает в качестве абстрактного слоя между сырыми файлами конфигурации и движками трансформации шаблонов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унифицированный доступ к данным`}),` — предоставляет централизованный API для получения всех метаданных, связанных с конкретным компонентом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальное кэширование`}),` — использует `,c.jsx(n.code,{children:`PropertiesCache`}),` для предотвращения избыточных операций с файловой системой и ускорения обработки нескольких компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинг подклассов`}),` — разрешает сложные иерархии CSS-классов для рекурсивных структур компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Предоставление токенов стилей`}),` — извлекает и форматирует токены дизайна в формат, готовый для генерации SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оркестрация соглашений об именовании`}),` — стандартизирует именование компонентов, дизайнов и файлов во всем процессе сборки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации разрешителя структуры укажите идентификатор компонента. Класс автоматически свяжет его с текущей конфигурацией дизайна проекта.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component?: string`}),` — идентификатор компонента (например, `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'list'`}),`). По умолчанию: `,c.jsx(n.code,{children:`'component'`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const structure = new DesignStructure('button')
const properties = structure.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): DesignStructureList`}),` — возвращает полный список свойств и метаданных компонента с использованием кэширования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClasses(): DesignStructureClassesList`}),` — разрешает иерархию CSS-классов компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): string[]`}),` — возвращает отформатированные токены стилей, полученные из структуры компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`именование-и-идентификация`,children:`Именование и идентификация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesign(): string`}),` — возвращает идентификатор текущей дизайн-системы (например, `,c.jsx(n.code,{children:`'misha'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignFirst(): string`}),` — возвращает идентификатор дизайна с заглавной буквы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentName(): string`}),` — возвращает исходное имя компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentNameFirst(): string`}),` — возвращает имя компонента с заглавной буквы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFullComponentName(): string`}),` — объединяет названия дизайна и компонента (например, `,c.jsx(n.code,{children:`'MishaButton'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(): string`}),` — возвращает стандартизированное имя файла для реализации компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathName(): string`}),` — возвращает уникальный идентификатор для ключей кэша и системных путей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`конвейер-разрешения-resolution-pipeline`,children:`Конвейер разрешения (Resolution Pipeline)`}),`
`,c.jsxs(n.p,{children:[`При запросе данных (например, через `,c.jsx(n.code,{children:`get()`}),` или `,c.jsx(n.code,{children:`getClasses()`}),`) класс запускает модульный процесс разрешения:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка кэша`}),`: сначала проверяется, существуют ли уже обработанные данные в `,c.jsx(n.code,{children:`PropertiesCache`}),` под ключом, сгенерированным `,c.jsx(n.code,{children:`getPathName()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модульное делегирование`}),`: если данные в кэше отсутствуют, выполнение «тяжелой» работы делегируется специализированным классам «Read»:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureRead`}),`: управляет извлечением свойств и их значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureClasses`}),`: управляет построением деревьев классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`DesignStructureStyles`}),`: преобразует токены в строки стилей.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение`}),`: разрешенные данные сохраняются обратно в кэш для повышения производительности при последующих вызовах в течение того же цикла сборки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`интеграция-с-движками-шаблонов`,children:`Интеграция с движками шаблонов`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignStructure`}),` служит «источником истины» для таких классов, как `,c.jsx(n.code,{children:`DesignReplace`}),`. Стандартизируя процесс разрешения имен и путей, он гарантирует, что каждый сгенерированный файл (Vue, TS, SCSS) использует согласованные идентификаторы и поддерживает корректные ссылки по относительным путям в рабочем пространстве.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};