import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/Styles - Оркестратор стилей`}),`
`,c.jsx(n.h1,{id:`класс-styles`,children:`Класс Styles`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`Styles`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`Styles`}),` является центральным оркестратором для создания всех системных файлов, связанных со стилями, внутри дизайн-системы. Он управляет инициализацией корневых переменных, базовых классов, SCSS-свойств и специфичных для дизайна настроек стилей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Системная генерация`}),` — Координирует создание файлов `,c.jsx(n.code,{children:`vars`}),`, `,c.jsx(n.code,{children:`classes`}),`, `,c.jsx(n.code,{children:`properties`}),` и `,c.jsx(n.code,{children:`list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация корневых переменных`}),` — Использует `,c.jsx(n.code,{children:`StylesRoot`}),` для создания глобальных CSS-переменных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление базовыми классами`}),` — Использует `,c.jsx(n.code,{children:`StylesClasses`}),` для генерации стандартных утилитарных классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Настройка с учетом дизайна`}),` — Автоматически создает файлы `,c.jsx(n.code,{children:`main`}),`, `,c.jsx(n.code,{children:`basic`}),` и `,c.jsx(n.code,{children:`style`}),`, адаптированные для конкретных дизайнов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с SCSS`}),` — Преобразует данные о свойствах в структуры, совместимые с SCSS, используя `,c.jsx(n.code,{children:`PropertiesScss`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая чистка`}),` — Отфильтровывает лишние данные, чтобы файлы списков оставались чистыми.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте оркестратор `,c.jsx(n.code,{children:`Styles`}),`. Он внутренне управляет экземпляром `,c.jsx(n.code,{children:`Properties`}),` для получения данных дизайна.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const orchestrator = new Styles()
orchestrator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — Основная точка входа. Запускает полный цикл генерации для всех дизайнов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`внутренняя-инициализация`,children:`Внутренняя инициализация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initRoot(items: PropertiesItems): this`}),` — Генерирует глобальные переменные и записывает их в файл `,c.jsx(n.code,{children:`vars`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initClasses(items: PropertiesItems): this`}),` — Генерирует базовые классы и отдельные файлы классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initProperties(items: PropertiesItems): this`}),` — Генерирует структуры свойств SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initList(items: PropertiesItems): this`}),` — Генерирует очищенный список свойств для ссылок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initBasic(design: string): this`}),` — Генерирует базовые файлы подключения и стилевые привязки для конкретного дизайна.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};