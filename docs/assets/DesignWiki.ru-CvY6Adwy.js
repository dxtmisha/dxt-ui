import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignWiki - Генератор вики-реестра`}),`
`,c.jsx(t.h1,{id:`класс-designwiki`,children:`Класс DesignWiki`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignWiki`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignWiki`}),` обеспечивает базовую инфраструктуру для системы документации проекта. Он автоматизирует создание и инициализацию центрального конфигурационного файла вики, гарантируя, что движок документации (Storybook) имеет стабильный и типизированный реестр для хранения аргументов и метаданных компонентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая инициализация`}),` — обнаруживает отсутствие конфигурационных файлов вики и создает их по стандартному шаблону.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизированный реестр`}),` — генерирует конфигурации с использованием типа `,c.jsx(t.code,{children:`StorybookArgsToList`}),` для полной интеграции с фреймворком документации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проектное именование (Aliasing)`}),` — использует имя дизайн-системы (из `,c.jsx(t.code,{children:`PropertiesConfig`}),`) для создания уникальных переменных реестра, соответствующих проекту.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное выполнение`}),` — проверяет существование файла перед записью, предотвращая случайную перезапись существующих конфигураций документации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Класс не требует параметров для инициализации. Он использует глобальные конфигурации из окружения.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const wikiGenerator = new DesignWiki()
wikiGenerator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — запускает процесс инициализации вики.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-инициализации-вики`,children:`Рабочий процесс инициализации вики`}),`
`,c.jsxs(t.p,{children:[`При выполнении `,c.jsx(t.code,{children:`make()`}),` класс следует внутренней логике:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение путей`}),`: использует настроенные пути к директориям (`,c.jsx(t.code,{children:`UI_DIRS_WIKI`}),`) и имена файлов (`,c.jsx(t.code,{children:`UI_FILE_NAME_WIKI`}),`) для определения целевого файла конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка существования`}),`: опрашивает файловую систему через `,c.jsx(t.code,{children:`PropertiesFile.is()`}),`, чтобы определить, существует ли уже конфигурационный файл `,c.jsx(t.code,{children:`.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация реестра`}),`: если файл отсутствует, получает текущее имя дизайн-системы и конструирует шаблон TypeScript:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`импортирует необходимый тип `,c.jsx(t.code,{children:`StorybookArgsToList`}),`.`]}),`
`,c.jsxs(t.li,{children:[`экспортирует константу с именем `,c.jsx(t.code,{children:`wiki[DesignName]`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение`}),`: записывает сгенерированный шаблон в файловую систему, гарантируя, что движок документации сможет немедленно начать его импорт.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`интеграция-со-storybook`,children:`Интеграция со Storybook`}),`
`,c.jsxs(t.p,{children:[`Централизуя создание этого реестра, `,c.jsx(t.code,{children:`DesignWiki`}),` гарантирует, что у всех разработчиков, работающих над компонентами, есть единое место для документирования пропсов и состояний. Этот реестр выступает в качестве «источника истины» для интерактивной документации, позволяя Storybook динамически отрисовывать элементы управления компонентами на основе сохраненных здесь метаданных.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};