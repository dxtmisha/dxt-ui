import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToMedia - Преобразование медиа-запросов и контейнеров`}),`
`,c.jsx(t.h1,{id:`класс-propertiestomedia`,children:`Класс PropertiesToMedia`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToMedia`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToMedia`}),` обрабатывает токены дизайна, представляющие медиа-запросы и контейнерные запросы, переводя алиасы и необработанные группы в стандартные ограничения CSS `,c.jsx(t.code,{children:`@media`}),` или `,c.jsx(t.code,{children:`@container`}),`. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Развертывание медиа-алиасов`}),` — Ищет пользовательские сокращения областей просмотра (например, `,c.jsx(t.code,{children:`md`}),`, `,c.jsx(t.code,{children:`lg`}),`) с помощью конфигураций дизайна и развертывает их в пиксельные определения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез типов запросов`}),` — Определяет диапазоны min-width и max-width на основе свойств с именами `,c.jsx(t.code,{children:`media`}),`, `,c.jsx(t.code,{children:`mediaMax`}),`, `,c.jsx(t.code,{children:`container`}),` или `,c.jsx(t.code,{children:`containerMax`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширение медиа-групп`}),` — Создает группы модификаторов состояний для каждой активной точки останова (breakpoint) медиа/контейнера, определенной в дизайн-системе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет результаты медиа-запросов в файл кэша `,c.jsx(t.code,{children:`040-media`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToMedia(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-преобразования`,children:`Операции преобразования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска и расширения узлов групп медиа-запросов и преобразования индивидуальных параметров запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(design: string, name: string, item: PropertyItem): string`}),` — Преобразует параметры медиа-конфигурации в стандартные критерии CSS-запроса (например, `,c.jsx(t.code,{children:`(min-width: 768px)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypeByGroup(item: PropertyItem): PropertyType`}),` — Разрешает базовый тип свойства на основе элемента группы контейнера или медиа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValueForMedia(design: string, values: string[]): string[]`}),` — Заменяет адаптивные алиасы на их настроенные значения в пикселях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValueGroup(design: string, name: string, item: PropertyItem, type: PropertyType): Record<string, PropertyItem> | undefined`}),` — Создает отдельные модификаторы состояния для каждого брейкпоинта в структуре медиа-группы.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};