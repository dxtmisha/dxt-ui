import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryFlags - Генератор подключения флагов`}),`
`,c.jsx(t.h1,{id:`класс-libraryflags`,children:`Класс LibraryFlags`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryFlags`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryFlags`}),` отвечает за формирование файлов подключения флагов стран к дизайн-системе. Он создает точку входа TypeScript для регистрации флагов в качестве иконок и JSON-файл, содержащий список всех доступных идентификаторов флагов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация подключения флагов`}),` — создает файл инициализации TypeScript, который регистрирует флаги как глобальные иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация списка идентификаторов`}),` — формирует JSON-файл для метаданных и автоматизированного выбора флагов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация именования`}),` — автоматически форматирует идентификаторы флагов в соответствии с соглашением `,c.jsx(t.code,{children:`flag-[code]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая обработка`}),` — сканирует и обрабатывает все доступные флаги из медиа-библиотеки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`LibraryFlags(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryFlags
const flagGenerator = new LibraryFlags(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Запускает процесс генерации файлов подключения флагов (TS и JSON).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-сгенерированных-файлов`,children:`Структура сгенерированных файлов`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make`}),` формирует два основных файла для интеграции флагов в библиотеку:`]}),`
`,c.jsxs(t.h3,{id:`1-подключение-флагов-flagsts`,children:[`1. Подключение флагов (`,c.jsx(t.code,{children:`flags.ts`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Регистрирует флаги как глобальные иконки с помощью менеджера `,c.jsx(t.code,{children:`Icons`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'
import flags from '@dxtmisha/media/flags'

export const makeFlags = (): void => {
  Icons.add('flag-ru', flags.RuSvg)
  Icons.add('flag-us', flags.UsSvg)
}
`})}),`
`,c.jsxs(t.h3,{id:`2-идентификаторы-флагов-flagsjson`,children:[`2. Идентификаторы флагов (`,c.jsx(t.code,{children:`flags.json`}),`)`]}),`
`,c.jsx(t.p,{children:`Простой массив строк, содержащий все сгенерированные ключи флагов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`["flag-ru", "flag-us"]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};