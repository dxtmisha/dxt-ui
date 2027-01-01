import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryFlags - Генератор подключения флагов`}),`
`,c.jsx(n.h1,{id:`класс-libraryflags`,children:`Класс LibraryFlags`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`LibraryFlags`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryFlags`}),` отвечает за формирование файлов подключения флагов стран к дизайн-системе. Он создает точку входа TypeScript для регистрации флагов в качестве иконок и JSON-файл, содержащий список всех доступных идентификаторов флагов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация подключения флагов`}),` — создает файл инициализации TypeScript, который регистрирует флаги как глобальные иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация списка идентификаторов`}),` — формирует JSON-файл для метаданных и автоматизированного выбора флагов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация именования`}),` — автоматически форматирует идентификаторы флагов в соответствии с соглашением `,c.jsx(n.code,{children:`flag-[code]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая обработка`}),` — сканирует и обрабатывает все доступные флаги из медиа-библиотеки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`LibraryFlags(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryFlags
const flagGenerator = new LibraryFlags(items)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Запускает процесс генерации файлов подключения флагов (TS и JSON).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-сгенерированных-файлов`,children:`Структура сгенерированных файлов`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`make`}),` формирует два основных файла для интеграции флагов в библиотеку:`]}),`
`,c.jsxs(n.h3,{id:`1-подключение-флагов-flagsts`,children:[`1. Подключение флагов (`,c.jsx(n.code,{children:`flags.ts`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Регистрирует флаги как глобальные иконки с помощью менеджера `,c.jsx(n.code,{children:`Icons`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример структуры:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'
import flags from '@dxtmisha/media/flags'

export const makeFlags = (): void => {
  Icons.add('flag-ru', flags.RuSvg)
  Icons.add('flag-us', flags.UsSvg)
}
`})}),`
`,c.jsxs(n.h3,{id:`2-идентификаторы-флагов-flagsjson`,children:[`2. Идентификаторы флагов (`,c.jsx(n.code,{children:`flags.json`}),`)`]}),`
`,c.jsx(n.p,{children:`Простой массив строк, содержащий все сгенерированные ключи флагов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример структуры:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`["flag-ru", "flag-us"]
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};