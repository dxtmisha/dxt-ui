import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignComponent - Генератор компонентов дизайна`}),`
`,c.jsx(t.h1,{id:`класс-designcomponent`,children:`Класс DesignComponent`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignComponent`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignComponent`}),` — это специализированная реализация `,c.jsx(t.code,{children:`DesignCommand`}),`, предназначенная для автоматизированного создания и обслуживания компонентов дизайн-системы. Он координирует генерацию множества типов файлов — от стилей и логики компонентов до документации и метаданных интеграции.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полный цикл развертывания`}),` — автоматически генерирует более 10 основных файлов для нового компонента (Vue, SCSS, TS, MDX).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальное разрешение свойств`}),` — использует `,c.jsx(t.code,{children:`DesignTypescript`}),` для внедрения свойств компонентов непосредственно в сгенерированные файлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизация Storybook`}),` — генерирует файлы `,c.jsx(t.code,{children:`.stories.ts`}),` и `,c.jsx(t.code,{children:`.mdx`}),` с автоматическим разрешением рендеринга и импорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`AI-усиленная Вики`}),` — создает специальные сопутствующие компоненты для поиска и отображения документации с помощью ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с воркспейсом`}),` — бесшовно регистрирует новые компоненты в корневом `,c.jsx(t.code,{children:`package.json`}),` и в глобальном списке экспорта библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинг стилевых токенов`}),` — автоматически преобразует структуры проекта в SCSS-токены стилей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Для инициализации экземпляра генератора используйте конструктор. Он настраивает целевую директорию на основе конфигурации проекта.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`command: string`}),` — идентификатор компонента (например, `,c.jsx(t.code,{children:`'button'`}),`, `,c.jsx(t.code,{children:`'input'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Record<string, string>`}),` — необязательные конфигурационные флаги.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const generator = new DesignComponent('button')
generator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — запускает комплексный процесс генерации для всех файлов, связанных с компонентом.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsxs(t.p,{children:[`При выполнении `,c.jsx(t.code,{children:`make()`}),` внутри директории компонента создается или обновляется следующая иерархия файлов:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties.json`}),` — хранит основные данные маппинга для компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props.ts`}),` — TypeScript-определение пропсов компонента, разрешенное из шаблонов конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleToken.scss`}),` — токены стилей SCSS на основе структуры дизайна компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].vue`}),` — основной файл компонента Vue с предварительно настроенными классами и стилями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name]AiWiki.vue`}),` — сопутствующий компонент для AI-усиленной вики-документации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — точка входа компонента для публичного экспорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki.ts`}),` и `,c.jsx(t.code,{children:`wikiData.ts`}),` — метаданные и структурированная информация о свойствах для сайта документации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].stories.ts`}),` — автоматизированные истории Storybook с динамическим разрешением компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[Name].mdx`}),` — MDX-документация для Storybook с предварительно заполненными слотами и данными пропсов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`процесс-интеграции`,children:`Процесс интеграции`}),`
`,c.jsx(t.p,{children:`Класс обеспечивает полную интеграцию нового компонента в среду дизайн-системы:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обновление пакета`}),`: добавляет запись в корневой `,c.jsx(t.code,{children:`package.json`}),` в секцию `,c.jsx(t.code,{children:`exports`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экспорт библиотеки`}),`: создает прокси-файл в директории библиотеки для обеспечения возможности глобального импорта компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сопоставление описаний Вики`}),`: сканирует `,c.jsx(t.code,{children:`wikiDescriptions`}),` для автоматического заполнения историй Storybook соответствующими примерами.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};