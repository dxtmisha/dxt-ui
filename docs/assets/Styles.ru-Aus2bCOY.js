import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/Styles - Оркестратор стилей`}),`
`,c.jsx(t.h1,{id:`класс-styles`,children:`Класс Styles`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`Styles`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`Styles`}),` является центральным оркестратором для создания всех системных файлов, связанных со стилями, внутри дизайн-системы. Он управляет инициализацией корневых переменных, базовых классов, SCSS-свойств и специфичных для дизайна настроек стилей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Системная генерация`}),` — Координирует создание файлов `,c.jsx(t.code,{children:`vars`}),`, `,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`properties`}),` и `,c.jsx(t.code,{children:`list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация корневых переменных`}),` — Использует `,c.jsx(t.code,{children:`StylesRoot`}),` для создания глобальных CSS-переменных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление базовыми классами`}),` — Использует `,c.jsx(t.code,{children:`StylesClasses`}),` для генерации стандартных утилитарных классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Настройка с учетом дизайна`}),` — Автоматически создает файлы `,c.jsx(t.code,{children:`main`}),`, `,c.jsx(t.code,{children:`basic`}),` и `,c.jsx(t.code,{children:`style`}),`, адаптированные для конкретных дизайнов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с SCSS`}),` — Преобразует данные о свойствах в структуры, совместимые с SCSS, используя `,c.jsx(t.code,{children:`PropertiesScss`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая чистка`}),` — Отфильтровывает лишние данные, чтобы файлы списков оставались чистыми.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте оркестратор `,c.jsx(t.code,{children:`Styles`}),`. Он внутренне управляет экземпляром `,c.jsx(t.code,{children:`Properties`}),` для получения данных дизайна.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const orchestrator = new Styles()
orchestrator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Основная точка входа. Запускает полный цикл генерации для всех дизайнов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`внутренняя-инициализация`,children:`Внутренняя инициализация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initRoot(items: PropertiesItems): this`}),` — Генерирует глобальные переменные и записывает их в файл `,c.jsx(t.code,{children:`vars`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initClasses(items: PropertiesItems): this`}),` — Генерирует базовые классы и отдельные файлы классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initProperties(items: PropertiesItems): this`}),` — Генерирует структуры свойств SCSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initList(items: PropertiesItems): this`}),` — Генерирует очищенный список свойств для ссылок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initBasic(design: string): this`}),` — Генерирует базовые файлы подключения и стилевые привязки для конкретного дизайна.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};