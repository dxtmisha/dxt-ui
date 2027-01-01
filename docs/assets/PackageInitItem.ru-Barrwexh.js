import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PackageInitItem - Инициализатор элемента пакета`}),`
`,c.jsx(t.h1,{id:`класс-packageinititem`,children:`Класс PackageInitItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PackageInitItem`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PackageInitItem`}),` отвечает за детальную инициализацию отдельного компонента или подпакета. Он управляет жизненным циклом файлов — от применения шаблонов до интеграции с основной библиотекой, `,c.jsx(t.code,{children:`package.json`}),` и Storybook.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация файлов`}),` — автоматически создает файлы на основе базовых образцов и специализированных шаблонов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая замена контента`}),` — автоматически разрешает такие плейсхолдеры, как `,c.jsx(t.code,{children:`[name]`}),` и `,c.jsx(t.code,{children:`@packages/library`}),` внутри сгенерированных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с библиотекой`}),` — автоматически генерирует точки входа и регистрирует компонент в глобальной библиотеке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление зависимостями`}),` — обновляет корневой `,c.jsx(t.code,{children:`package.json`}),`, включая новый пакет в зависимости (dependencies), экспорты (exports) и список файлов (files).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизация Storybook`}),` — автоматически добавляет новые истории в конфигурацию Storybook.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`PackageInitItem(name, dir, type, templates)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальное имя или идентификатор пути компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — массив абсолютного пути к целевой директории компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — идентификатор типа пакета (например, `,c.jsx(t.code,{children:`'functional'`}),`, `,c.jsx(t.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`templates?: string`}),` — необязательный список шаблонов (через запятую) для применения.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = new PackageInitItem(
  'button',
  ['path', 'to', 'button'],
  'ui'
)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — выполняет полный цикл инициализации: создание файлов, обновление библиотеки, `,c.jsx(t.code,{children:`package.json`}),` и Storybook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeStorybook(): this`}),` — обновляет конфигурацию Storybook (.storybook/main.ts), добавляя пути к новым историям.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`рабочий-процесс-инициализации`,children:`Рабочий процесс инициализации`}),`
`,c.jsxs(t.p,{children:[`При вызове `,c.jsx(t.code,{children:`make()`}),` класс выполняет следующие шаги по порядку:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание структуры файлов`}),`: получает файлы-образцы из директории media/templates на основе типа пакета `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Применение шаблонов`}),`: если указаны конкретные `,c.jsx(t.code,{children:`templates`}),`, он загружает и применяет их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Запись файлов`}),`: записывает обработанные файлы в целевую директорию, выполняя необходимые замены контента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция (Библиотека)`}),`: если создается файл `,c.jsx(t.code,{children:`library.ts`}),`, он запускает автоматическую генерацию файлов экспорта в корне библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция (Пакет)`}),`: обновляет корневой `,c.jsx(t.code,{children:`package.json`}),` для регистрации зависимости воркспейса и экспортов нового пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция (Storybook)`}),`: сканирует конфигурацию Storybook и добавляет шаблоны для включения историй нового компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`внутренняя-логика-разрешения-имен`,children:`Внутренняя логика разрешения имен`}),`
`,c.jsx(t.p,{children:`Класс использует несколько внутренних помощников для разрешения имен:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getName()`})}),`: нормализует имя компонента для использования в контенте файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getCode()`})}),`: преобразует имя в код через дефис для идентификаторов пакетов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`getProjectName()`})}),`: разрешает полное имя NPM-пакета, включая префикс дизайна.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};