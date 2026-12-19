import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignUi - Оркестратор UI-инфраструктуры`}),`
`,c.jsx(n.h1,{id:`класс-designui`,children:`Класс DesignUi`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignUi`}),` — это центральный оркестратор, отвечающий за инициализацию и синхронизацию всей инфраструктуры UI-библиотеки. Он координирует высокоуровневые задачи, такие как пересборка стилей, генерация документации, обновление архитектуры компонентов и настройка метаданных дистрибутива пакета.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная оркестрация`}),` — управляет потоком выполнения нескольких специализированных генераторов (Styles, Wiki, Components).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальная инициализация`}),` — поддерживает инициализацию как отдельного компонента, так и всего набора библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление кэшем`}),` — автоматически очищает кэш свойств, гарантируя, что все сгенерированные ресурсы используют актуальные токены дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая настройка пакета`}),` — динамически обновляет карту экспорта в `,c.jsx(n.code,{children:`package.json`}),` для соответствия текущему состоянию сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез на уровне библиотеки`}),` — запускает глобальные обновления для плагинов, медиа-ресурсов и определений типов во всем рабочем пространстве.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Инициализируйте оркестратор, при необходимости указав имя компонента. Если имя не указано, класс обрабатывает все компоненты, найденные в библиотеке.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — идентификатор конкретного компонента для обработки (необязательно, по умолчанию `,c.jsx(n.code,{children:`''`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignUi } from '@dxtmisha/scripts'

// Для обновления всего:
const ui = new DesignUi()
ui.make()

// Для обновления конкретного компонента:
const buttonUi = new DesignUi('button')
buttonUi.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — выполняет полный конвейер инициализации, последовательно запуская все обновления инфраструктуры.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`конвейер-инициализации-ui`,children:`Конвейер инициализации UI`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`make()`}),` класс `,c.jsx(n.code,{children:`DesignUi`}),` координирует комплексное многоэтапное обновление:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сброс окружения`}),`: очищает `,c.jsx(n.code,{children:`PropertiesCache`}),` для предотвращения влияния устаревших токенов на новую сборку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация инфраструктуры`}),`: запускает генерацию глобальных стилей (`,c.jsx(n.code,{children:`Styles`}),`) и вики («DesignWiki») для подготовки визуального и документального фундамента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация компонентов`}),`: выполняет `,c.jsx(n.code,{children:`DesignComponent`}),` для целевых компонентов, разрешая их структурные метаданные и генерируя исходные файлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Подготовка к дистрибуции`}),`: обновляет `,c.jsx(n.code,{children:`package.json`}),` актуальными маппингами экспорта для CSS, SCSS и модулей скриптов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Библиотечный синтез`}),`: последовательно запускает специализированные библиотечные генераторы:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryMedia`}),`: синхронизирует иконки и флаги.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryList`}),`: компилирует реестр компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryPlugin`}),`: пересобирает плагины интеграции с Vue/фреймворками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryAiWiki`}),`: генерирует оптимизированные для ИИ артефакты документации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`LibraryTypes`}),`: компилирует глобальные определения типов.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`роль-в-экосистеме`,children:`Роль в экосистеме`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignUi`}),` служит основной точкой входа для разработчиков и автоматизированных инструментов сборки. Абстрагируя сложность десятков специализированных классов, он предоставляет стабильный интерфейс «в один клик» для поддержания синхронизации UI-библиотеки с развивающимися спецификациями дизайн-системы.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};