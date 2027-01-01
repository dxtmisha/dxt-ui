import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignWiki - Генератор вики-реестра`}),`
`,c.jsx(n.h1,{id:`класс-designwiki`,children:`Класс DesignWiki`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignWiki`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignWiki`}),` обеспечивает базовую инфраструктуру для системы документации проекта. Он автоматизирует создание и инициализацию центрального конфигурационного файла вики, гарантируя, что движок документации (Storybook) имеет стабильный и типизированный реестр для хранения аргументов и метаданных компонентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая инициализация`}),` — обнаруживает отсутствие конфигурационных файлов вики и создает их по стандартному шаблону.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизированный реестр`}),` — генерирует конфигурации с использованием типа `,c.jsx(n.code,{children:`StorybookArgsToList`}),` для полной интеграции с фреймворком документации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проектное именование (Aliasing)`}),` — использует имя дизайн-системы (из `,c.jsx(n.code,{children:`PropertiesConfig`}),`) для создания уникальных переменных реестра, соответствующих проекту.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное выполнение`}),` — проверяет существование файла перед записью, предотвращая случайную перезапись существующих конфигураций документации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Класс не требует параметров для инициализации. Он использует глобальные конфигурации из окружения.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const wikiGenerator = new DesignWiki()
wikiGenerator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — запускает процесс инициализации вики.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-инициализации-вики`,children:`Рабочий процесс инициализации вики`}),`
`,c.jsxs(n.p,{children:[`При выполнении `,c.jsx(n.code,{children:`make()`}),` класс следует внутренней логике:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение путей`}),`: использует настроенные пути к директориям (`,c.jsx(n.code,{children:`UI_DIRS_WIKI`}),`) и имена файлов (`,c.jsx(n.code,{children:`UI_FILE_NAME_WIKI`}),`) для определения целевого файла конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка существования`}),`: опрашивает файловую систему через `,c.jsx(n.code,{children:`PropertiesFile.is()`}),`, чтобы определить, существует ли уже конфигурационный файл `,c.jsx(n.code,{children:`.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация реестра`}),`: если файл отсутствует, получает текущее имя дизайн-системы и конструирует шаблон TypeScript:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`импортирует необходимый тип `,c.jsx(n.code,{children:`StorybookArgsToList`}),`.`]}),`
`,c.jsxs(n.li,{children:[`экспортирует константу с именем `,c.jsx(n.code,{children:`wiki[DesignName]`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение`}),`: записывает сгенерированный шаблон в файловую систему, гарантируя, что движок документации сможет немедленно начать его импорт.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`интеграция-со-storybook`,children:`Интеграция со Storybook`}),`
`,c.jsxs(n.p,{children:[`Централизуя создание этого реестра, `,c.jsx(n.code,{children:`DesignWiki`}),` гарантирует, что у всех разработчиков, работающих над компонентами, есть единое место для документирования пропсов и состояний. Этот реестр выступает в качестве «источника истины» для интерактивной документации, позволяя Storybook динамически отрисовывать элементы управления компонентами на основе сохраненных здесь метаданных.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};