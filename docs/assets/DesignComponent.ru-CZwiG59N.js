import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignComponent - Генератор компонентов дизайна`}),`
`,c.jsx(n.h1,{id:`класс-designcomponent`,children:`Класс DesignComponent`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignComponent`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignComponent`}),` — это специализированная реализация `,c.jsx(n.code,{children:`DesignCommand`}),`, предназначенная для автоматизированного создания и обслуживания компонентов дизайн-системы. Он координирует генерацию множества типов файлов — от стилей и логики компонентов до документации и метаданных интеграции.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полный цикл развертывания`}),` — автоматически генерирует более 10 основных файлов для нового компонента (Vue, SCSS, TS, MDX).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальное разрешение свойств`}),` — использует `,c.jsx(n.code,{children:`DesignTypescript`}),` для внедрения свойств компонентов непосредственно в сгенерированные файлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизация Storybook`}),` — генерирует файлы `,c.jsx(n.code,{children:`.stories.ts`}),` и `,c.jsx(n.code,{children:`.mdx`}),` с автоматическим разрешением рендеринга и импорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`AI-усиленная Вики`}),` — создает специальные сопутствующие компоненты для поиска и отображения документации с помощью ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с воркспейсом`}),` — бесшовно регистрирует новые компоненты в корневом `,c.jsx(n.code,{children:`package.json`}),` и в глобальном списке экспорта библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинг стилевых токенов`}),` — автоматически преобразует структуры проекта в SCSS-токены стилей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Для инициализации экземпляра генератора используйте конструктор. Он настраивает целевую директорию на основе конфигурации проекта.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`command: string`}),` — идентификатор компонента (например, `,c.jsx(n.code,{children:`'button'`}),`, `,c.jsx(n.code,{children:`'input'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Record<string, string>`}),` — необязательные конфигурационные флаги.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const generator = new DesignComponent('button')
generator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — запускает комплексный процесс генерации для всех файлов, связанных с компонентом.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsxs(n.p,{children:[`При выполнении `,c.jsx(n.code,{children:`make()`}),` внутри директории компонента создается или обновляется следующая иерархия файлов:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties.json`}),` — хранит основные данные маппинга для компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props.ts`}),` — TypeScript-определение пропсов компонента, разрешенное из шаблонов конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleToken.scss`}),` — токены стилей SCSS на основе структуры дизайна компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].vue`}),` — основной файл компонента Vue с предварительно настроенными классами и стилями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name]AiWiki.vue`}),` — сопутствующий компонент для AI-усиленной вики-документации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — точка входа компонента для публичного экспорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki.ts`}),` и `,c.jsx(n.code,{children:`wikiData.ts`}),` — метаданные и структурированная информация о свойствах для сайта документации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].stories.ts`}),` — автоматизированные истории Storybook с динамическим разрешением компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[Name].mdx`}),` — MDX-документация для Storybook с предварительно заполненными слотами и данными пропсов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`процесс-интеграции`,children:`Процесс интеграции`}),`
`,c.jsx(n.p,{children:`Класс обеспечивает полную интеграцию нового компонента в среду дизайн-системы:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обновление пакета`}),`: добавляет запись в корневой `,c.jsx(n.code,{children:`package.json`}),` в секцию `,c.jsx(n.code,{children:`exports`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экспорт библиотеки`}),`: создает прокси-файл в директории библиотеки для обеспечения возможности глобального импорта компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сопоставление описаний Вики`}),`: сканирует `,c.jsx(n.code,{children:`wikiDescriptions`}),` для автоматического заполнения историй Storybook соответствующими примерами.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};