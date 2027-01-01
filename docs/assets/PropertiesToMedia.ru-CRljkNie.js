import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToMedia - Преобразование медиа-запросов и контейнеров`}),`
`,c.jsx(n.h1,{id:`класс-propertiestomedia`,children:`Класс PropertiesToMedia`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToMedia`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToMedia`}),` обрабатывает токены дизайна, представляющие медиа-запросы и контейнерные запросы, переводя алиасы и необработанные группы в стандартные ограничения CSS `,c.jsx(n.code,{children:`@media`}),` или `,c.jsx(n.code,{children:`@container`}),`. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Развертывание медиа-алиасов`}),` — Ищет пользовательские сокращения областей просмотра (например, `,c.jsx(n.code,{children:`md`}),`, `,c.jsx(n.code,{children:`lg`}),`) с помощью конфигураций дизайна и развертывает их в пиксельные определения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез типов запросов`}),` — Определяет диапазоны min-width и max-width на основе свойств с именами `,c.jsx(n.code,{children:`media`}),`, `,c.jsx(n.code,{children:`mediaMax`}),`, `,c.jsx(n.code,{children:`container`}),` или `,c.jsx(n.code,{children:`containerMax`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширение медиа-групп`}),` — Создает группы модификаторов состояний для каждой активной точки останова (breakpoint) медиа/контейнера, определенной в дизайн-системе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет результаты медиа-запросов в файл кэша `,c.jsx(n.code,{children:`040-media`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMedia(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-преобразования`,children:`Операции преобразования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска и расширения узлов групп медиа-запросов и преобразования индивидуальных параметров запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(design: string, name: string, item: PropertyItem): string`}),` — Преобразует параметры медиа-конфигурации в стандартные критерии CSS-запроса (например, `,c.jsx(n.code,{children:`(min-width: 768px)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypeByGroup(item: PropertyItem): PropertyType`}),` — Разрешает базовый тип свойства на основе элемента группы контейнера или медиа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValueForMedia(design: string, values: string[]): string[]`}),` — Заменяет адаптивные алиасы на их настроенные значения в пикселях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValueGroup(design: string, name: string, item: PropertyItem, type: PropertyType): Record<string, PropertyItem> | undefined`}),` — Создает отдельные модификаторы состояния для каждого брейкпоинта в структуре медиа-группы.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};