import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryItems - Менеджер списка компонентов`}),`
`,c.jsx(t.h1,{id:`класс-libraryitems`,children:`Класс LibraryItems`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryItems`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryItems`}),` отвечает за управление списком компонентов в дизайн-системе. Он предоставляет утилиты для получения данных о компонентах, подсчета их количества, определения путей и записи данных в директорию библиотеки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление компонентами`}),` — получает и организует компоненты по группам дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение путей`}),` — вычисляет правильные абсолютные пути для компонентов дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Утилита записи файлов`}),` — предоставляет стандартизированный способ записи файлов TypeScript и JSON в библиотеку, включая автоматически сгенерированные заголовки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с конфигурацией`}),` — бесшовно работает с `,c.jsx(t.code,{children:`PropertiesConfig`}),` и `,c.jsx(t.code,{children:`PropertiesFile`}),` для получения специфичных для проекта настроек.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте класс `,c.jsx(t.code,{children:`LibraryItems`}),` без аргументов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = new LibraryItems()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): LibraryAll`}),` — возвращает полный список компонентов, организованный по группам дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentList(): LibraryData[]`}),` — возвращает плоский массив всех компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCount(): number`}),` — возвращает общее количество компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentsPath(): string[]`}),` — возвращает элементы пути к директории компонентов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`write`,children:c.jsx(t.code,{children:`write`})}),`
`,c.jsx(t.p,{children:`Записывает переданные данные в файл внутри директории библиотеки. Автоматически добавляет заголовок о генерации файла для TypeScript файлов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — название файла (без расширения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — массив строк для записи. Каждая строка будет разделена символом переноса строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string = 'ts'`}),` — расширение файла. По умолчанию `,c.jsx(t.code,{children:`ts`}),`. Поддерживается также `,c.jsx(t.code,{children:`json`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`items.write('my-feature', [
  'export const active = true',
  'export const count = 10'
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};