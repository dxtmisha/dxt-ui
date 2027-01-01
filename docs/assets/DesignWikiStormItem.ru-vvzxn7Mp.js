import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignWikiStormItem - Резолвер метаданных IDE компонента`}),`
`,c.jsx(n.h1,{id:`класс-designwikistormitem`,children:`Класс DesignWikiStormItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`DesignWikiStormItem`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignWikiStormItem`}),` — это гранулярный резолвер, отвечающий за извлечение, анализ и форматирование метаданных для отдельного UI-компонента. Он выступает в качестве моста между внутренней документацией, ориентированной на Storybook, и форматом `,c.jsx(n.code,{children:`web-types.json`}),`, гарантируя, что каждое свойство и описание правильно сопоставлены для IntelliSense в IDE.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинг Storybook в WebTypes`}),` — автоматически конвертирует объекты `,c.jsx(n.code,{children:`WikiStorybook`}),` в определения тегов, совместимые с разработками JetBrains.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое разрешение модулей`}),` — вычисляет правильные пути к модулям компонентов для поддержки функции «Перейти к определению» в IDE.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекстная документация`}),` — сохраняет и форматирует описания компонентов, типы свойств и значения по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Программное извлечение данных`}),` — импортирует и анализирует файлы `,c.jsx(n.code,{children:`wikiData.ts`}),` для получения актуальных метаданных компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез атрибутов`}),` — итеративно выстраивает списки атрибутов, преобразуя сложные типы в понятные для IDE строки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Инициализируйте резолвер, указав контекст проекта, структурный путь и библиотечные метаданные компонента.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`project: string`}),` — имя проекта (например, `,c.jsx(n.code,{children:`'@dxtmisha/ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[]`}),` — сегменты пути в файловой системе к папке компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: LibraryData`}),` — основные метаданные компонента (имя, алиас, директория).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolver = new DesignWikiStormItem(
  '@dxtmisha/ui',
  ['packages', 'core', 'src', 'components'],
  componentData
)
await resolver.init()
const tagMetadata = resolver.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-информации`,children:`Получение информации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Promise<WebTypesVueComponentItem | undefined>`}),` — возвращает определение тега компонента для Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProp(item: WikiStorybookProp): WebTypesPropItem`}),` — преобразует отдельное свойство Storybook в определение свойства Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProps(): WebTypesPropItem[]`}),` — компилирует полный список свойств (props) компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSlots(): Promise<WebTypesSlots | undefined>`}),` — возвращает слоты (slots) компонента для Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEvents(): Promise<WebTypesEventItem[] | undefined>`}),` — возвращает события (emits) компонента для Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirName(): string`}),` — возвращает имя директории компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): Promise<this>`}),` — асинхронно инициализирует внутренний экземпляр `,c.jsx(n.code,{children:`WikiStorybook`}),`, загружая данные документации компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-извлечения-метаданных`,children:`Рабочий процесс извлечения метаданных`}),`
`,c.jsx(n.p,{children:`При инициализации и запросе резолвер следует структурированному конвейеру данных:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Загрузка данных вики (`,c.jsx(n.code,{children:`initWiki`}),`)`]}),`: разрешает путь к файлу компонента `,c.jsx(n.code,{children:`wikiData.ts`}),` и выполняет динамический импорт для получения актуальных метаданных (пропсы, значения по умолчанию, токены дизайна).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Синтез тега (`,c.jsx(n.code,{children:`get`}),`)`]}),`: конструирует имя тега для IDE, объединяя алиас дизайн-системы с внутренним именем компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маппинг источника`}),`: определяет свойства `,c.jsx(n.code,{children:`module`}),` и `,c.jsx(n.code,{children:`symbol`}),`, позволяя IDE связывать метаданные с реальным исходным кодом.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Компиляция атрибутов (`,c.jsx(n.code,{children:`getAttributes`}),`)`]}),`: обходит каждое свойство, определенное в вики, преобразуя его комментарий JSDoc, тип TypeScript и значение по умолчанию в стандартизированную структуру JSON.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`роль-в-движке-ide`,children:`Роль в движке IDE`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignWikiStormItem`}),` — это «рабочая лошадка» всей системы генерации метаданных. В то время как `,c.jsx(n.code,{children:`DesignWikiStorm`}),` берет на себя общую структуру файла, этот класс управляет сложностью анализа каждого отдельного компонента, гарантируя, что специфичная логика UI точно представлена в формате, понятном инструментам разработки.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};