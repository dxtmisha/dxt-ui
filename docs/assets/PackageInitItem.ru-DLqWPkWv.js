import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PackageInitItem - Инициализатор элемента пакета`}),`
`,c.jsx(n.h1,{id:`класс-packageinititem`,children:`Класс PackageInitItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PackageInitItem`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PackageInitItem`}),` отвечает за детальную инициализацию отдельного компонента или подпакета. Он управляет жизненным циклом файлов — от применения шаблонов до интеграции с основной библиотекой, `,c.jsx(n.code,{children:`package.json`}),` и Storybook.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация файлов`}),` — автоматически создает файлы на основе базовых образцов и специализированных шаблонов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая замена контента`}),` — автоматически разрешает такие плейсхолдеры, как `,c.jsx(n.code,{children:`[name]`}),` и `,c.jsx(n.code,{children:`@packages/library`}),` внутри сгенерированных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с библиотекой`}),` — автоматически генерирует точки входа и регистрирует компонент в глобальной библиотеке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление зависимостями`}),` — обновляет корневой `,c.jsx(n.code,{children:`package.json`}),`, включая новый пакет в зависимости (dependencies), экспорты (exports) и список файлов (files).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизация Storybook`}),` — автоматически добавляет новые истории в конфигурацию Storybook.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PackageInitItem(name, dir, type, templates)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальное имя или идентификатор пути компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — массив абсолютного пути к целевой директории компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — идентификатор типа пакета (например, `,c.jsx(n.code,{children:`'functional'`}),`, `,c.jsx(n.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`templates?: string`}),` — необязательный список шаблонов (через запятую) для применения.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = new PackageInitItem(
  'button',
  ['path', 'to', 'button'],
  'ui'
)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — выполняет полный цикл инициализации: создание файлов, обновление библиотеки, `,c.jsx(n.code,{children:`package.json`}),` и Storybook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeStorybook(): this`}),` — обновляет конфигурацию Storybook (.storybook/main.ts), добавляя пути к новым историям.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`рабочий-процесс-инициализации`,children:`Рабочий процесс инициализации`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`make()`}),` класс выполняет следующие шаги по порядку:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание структуры файлов`}),`: получает файлы-образцы из директории media/templates на основе типа пакета `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Применение шаблонов`}),`: если указаны конкретные `,c.jsx(n.code,{children:`templates`}),`, он загружает и применяет их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Запись файлов`}),`: записывает обработанные файлы в целевую директорию, выполняя необходимые замены контента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция (Библиотека)`}),`: если создается файл `,c.jsx(n.code,{children:`library.ts`}),`, он запускает автоматическую генерацию файлов экспорта в корне библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция (Пакет)`}),`: обновляет корневой `,c.jsx(n.code,{children:`package.json`}),` для регистрации зависимости воркспейса и экспортов нового пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция (Storybook)`}),`: сканирует конфигурацию Storybook и добавляет шаблоны для включения историй нового компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`внутренняя-логика-разрешения-имен`,children:`Внутренняя логика разрешения имен`}),`
`,c.jsx(n.p,{children:`Класс использует несколько внутренних помощников для разрешения имен:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getName()`})}),`: нормализует имя компонента для использования в контенте файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getCode()`})}),`: преобразует имя в код через дефис для идентификаторов пакетов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getProjectName()`})}),`: разрешает полное имя NPM-пакета, включая префикс дизайна.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};