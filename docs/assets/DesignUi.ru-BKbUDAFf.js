import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignUi - Оркестратор UI-инфраструктуры`}),`
`,c.jsx(t.h1,{id:`класс-designui`,children:`Класс DesignUi`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignUi`}),` — это центральный оркестратор, отвечающий за инициализацию и синхронизацию всей инфраструктуры UI-библиотеки. Он координирует высокоуровневые задачи, такие как пересборка стилей, генерация документации, обновление архитектуры компонентов и настройка метаданных дистрибутива пакета.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная оркестрация`}),` — управляет потоком выполнения нескольких специализированных генераторов (Styles, Wiki, Components).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальная инициализация`}),` — поддерживает инициализацию как отдельного компонента, так и всего набора библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление кэшем`}),` — автоматически очищает кэш свойств, гарантируя, что все сгенерированные ресурсы используют актуальные токены дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая настройка пакета`}),` — динамически обновляет карту экспорта в `,c.jsx(t.code,{children:`package.json`}),` для соответствия текущему состоянию сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез на уровне библиотеки`}),` — запускает глобальные обновления для плагинов, медиа-ресурсов и определений типов во всем рабочем пространстве.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Инициализируйте оркестратор, при необходимости указав имя компонента. Если имя не указано, класс обрабатывает все компоненты, найденные в библиотеке.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — идентификатор конкретного компонента для обработки (необязательно, по умолчанию `,c.jsx(t.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignUi } from '@dxtmisha/scripts/ui'

// Для обновления всего:
const ui = new DesignUi()
ui.make()

// Для обновления конкретного компонента:
const buttonUi = new DesignUi('button')
buttonUi.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — выполняет полный конвейер инициализации, последовательно запуская все обновления инфраструктуры.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`конвейер-инициализации-ui`,children:`Конвейер инициализации UI`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`make()`}),` класс `,c.jsx(t.code,{children:`DesignUi`}),` координирует комплексное многоэтапное обновление:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сброс окружения`}),`: очищает `,c.jsx(t.code,{children:`PropertiesCache`}),` для предотвращения влияния устаревших токенов на новую сборку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация инфраструктуры`}),`: запускает генерацию глобальных стилей (`,c.jsx(t.code,{children:`Styles`}),`) и вики («DesignWiki») для подготовки визуального и документального фундамента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация компонентов`}),`: выполняет `,c.jsx(t.code,{children:`DesignComponent`}),` для целевых компонентов, разрешая их структурные метаданные и генерируя исходные файлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Подготовка к дистрибуции`}),`: обновляет `,c.jsx(t.code,{children:`package.json`}),` актуальными маппингами экспорта для CSS, SCSS и модулей скриптов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Библиотечный синтез`}),`: последовательно запускает специализированные библиотечные генераторы:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryMedia`}),`: синхронизирует иконки и флаги.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryList`}),`: компилирует реестр компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryPlugin`}),`: пересобирает плагины интеграции с Vue/фреймворками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryAiWiki`}),`: генерирует оптимизированные для ИИ артефакты документации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`LibraryTypes`}),`: компилирует глобальные определения типов.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`роль-в-экосистеме`,children:`Роль в экосистеме`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignUi`}),` служит основной точкой входа для разработчиков и автоматизированных инструментов сборки. Абстрагируя сложность десятков специализированных классов, он предоставляет стабильный интерфейс «в один клик» для поддержания синхронизации UI-библиотеки с развивающимися спецификациями дизайн-системы.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};