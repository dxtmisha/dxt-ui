import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryItems - Менеджер списка компонентов`}),`
`,c.jsx(n.h1,{id:`класс-libraryitems`,children:`Класс LibraryItems`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`LibraryItems`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryItems`}),` отвечает за управление списком компонентов в дизайн-системе. Он предоставляет утилиты для получения данных о компонентах, подсчета их количества, определения путей и записи данных в директорию библиотеки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление компонентами`}),` — получает и организует компоненты по группам дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение путей`}),` — вычисляет правильные абсолютные пути для компонентов дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Утилита записи файлов`}),` — предоставляет стандартизированный способ записи файлов TypeScript и JSON в библиотеку, включая автоматически сгенерированные заголовки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с конфигурацией`}),` — бесшовно работает с `,c.jsx(n.code,{children:`PropertiesConfig`}),` и `,c.jsx(n.code,{children:`PropertiesFile`}),` для получения специфичных для проекта настроек.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте класс `,c.jsx(n.code,{children:`LibraryItems`}),` без аргументов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = new LibraryItems()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): LibraryAll`}),` — возвращает полный список компонентов, организованный по группам дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentList(): LibraryData[]`}),` — возвращает плоский массив всех компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCount(): number`}),` — возвращает общее количество компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentsPath(): string[]`}),` — возвращает элементы пути к директории компонентов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`write`,children:c.jsx(n.code,{children:`write`})}),`
`,c.jsx(n.p,{children:`Записывает переданные данные в файл внутри директории библиотеки. Автоматически добавляет заголовок о генерации файла для TypeScript файлов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — название файла (без расширения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string[]`}),` — массив строк для записи. Каждая строка будет разделена символом переноса строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string = 'ts'`}),` — расширение файла. По умолчанию `,c.jsx(n.code,{children:`ts`}),`. Поддерживается также `,c.jsx(n.code,{children:`json`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`items.write('my-feature', [
  'export const active = true',
  'export const count = 10'
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};