import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignWikiStormItem - Резолвер метаданных IDE компонента`}),`
`,c.jsx(t.h1,{id:`класс-designwikistormitem`,children:`Класс DesignWikiStormItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`DesignWikiStormItem`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignWikiStormItem`}),` — это гранулярный резолвер, отвечающий за извлечение, анализ и форматирование метаданных для отдельного UI-компонента. Он выступает в качестве моста между внутренней документацией, ориентированной на Storybook, и форматом `,c.jsx(t.code,{children:`web-types.json`}),`, гарантируя, что каждое свойство и описание правильно сопоставлены для IntelliSense в IDE.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинг Storybook в WebTypes`}),` — автоматически конвертирует объекты `,c.jsx(t.code,{children:`WikiStorybook`}),` в определения тегов, совместимые с разработками JetBrains.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое разрешение модулей`}),` — вычисляет правильные пути к модулям компонентов для поддержки функции «Перейти к определению» в IDE.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекстная документация`}),` — сохраняет и форматирует описания компонентов, типы свойств и значения по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Программное извлечение данных`}),` — импортирует и анализирует файлы `,c.jsx(t.code,{children:`wikiData.ts`}),` для получения актуальных метаданных компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез атрибутов`}),` — итеративно выстраивает списки атрибутов, преобразуя сложные типы в понятные для IDE строки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Инициализируйте резолвер, указав контекст проекта, структурный путь и библиотечные метаданные компонента.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`project: string`}),` — имя проекта (например, `,c.jsx(t.code,{children:`'@dxtmisha/ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[]`}),` — сегменты пути в файловой системе к папке компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: LibraryData`}),` — основные метаданные компонента (имя, алиас, директория).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolver = new DesignWikiStormItem(
  '@dxtmisha/ui',
  ['packages', 'core', 'src', 'components'],
  componentData
)
await resolver.init()
const tagMetadata = resolver.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-информации`,children:`Получение информации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Promise<WebTypesVueComponentItem | undefined>`}),` — возвращает определение тега компонента для Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProp(item: WikiStorybookProp): WebTypesPropItem`}),` — преобразует отдельное свойство Storybook в определение свойства Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProps(): WebTypesPropItem[]`}),` — компилирует полный список свойств (props) компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getSlots(): Promise<WebTypesSlots | undefined>`}),` — возвращает слоты (slots) компонента для Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEvents(): Promise<WebTypesEventItem[] | undefined>`}),` — возвращает события (emits) компонента для Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirName(): string`}),` — возвращает имя директории компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): Promise<this>`}),` — асинхронно инициализирует внутренний экземпляр `,c.jsx(t.code,{children:`WikiStorybook`}),`, загружая данные документации компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-извлечения-метаданных`,children:`Рабочий процесс извлечения метаданных`}),`
`,c.jsx(t.p,{children:`При инициализации и запросе резолвер следует структурированному конвейеру данных:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Загрузка данных вики (`,c.jsx(t.code,{children:`initWiki`}),`)`]}),`: разрешает путь к файлу компонента `,c.jsx(t.code,{children:`wikiData.ts`}),` и выполняет динамический импорт для получения актуальных метаданных (пропсы, значения по умолчанию, токены дизайна).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Синтез тега (`,c.jsx(t.code,{children:`get`}),`)`]}),`: конструирует имя тега для IDE, объединяя алиас дизайн-системы с внутренним именем компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маппинг источника`}),`: определяет свойства `,c.jsx(t.code,{children:`module`}),` и `,c.jsx(t.code,{children:`symbol`}),`, позволяя IDE связывать метаданные с реальным исходным кодом.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Компиляция атрибутов (`,c.jsx(t.code,{children:`getAttributes`}),`)`]}),`: обходит каждое свойство, определенное в вики, преобразуя его комментарий JSDoc, тип TypeScript и значение по умолчанию в стандартизированную структуру JSON.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`роль-в-движке-ide`,children:`Роль в движке IDE`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignWikiStormItem`}),` — это «рабочая лошадка» всей системы генерации метаданных. В то время как `,c.jsx(t.code,{children:`DesignWikiStorm`}),` берет на себя общую структуру файла, этот класс управляет сложностью анализа каждого отдельного компонента, гарантируя, что специфичная логика UI точно представлена в формате, понятном инструментам разработки.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};