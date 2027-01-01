import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryMedia - Генератор подключения медиа-данных`}),`
`,c.jsx(t.h1,{id:`класс-librarymedia`,children:`Класс LibraryMedia`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryMedia`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryMedia`}),` отвечает за формирование файлов подключения медиа-данных (прежде всего иконок) и основной точки входа стилей для проекта дизайн-системы. Это обеспечивает индексацию ассетов и их оптимизацию для использования в библиотеке.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Подключение иконок`}),` — сканирует иконки и формирует механизм их асинхронной загрузки через динамические импорты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция стилей`}),` — подключает основные SCSS-файлы проекта к инструментам сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с менеджером иконок`}),` — автоматически регистрирует ассеты в глобальном менеджере `,c.jsx(t.code,{children:`Icons`}),` из функциональной библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление жизненным циклом`}),` — поддержка цепочки вызовов и чистая регистрация ассетов через автоматическую генерацию кода.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`LibraryMedia(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryMedia
const mediaGenerator = new LibraryMedia(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Запускает процесс генерации файлов подключения медиа и стилей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-сгенерированных-файлов`,children:`Структура сгенерированных файлов`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make`}),` формирует несколько файлов для интеграции ассетов в библиотеку:`]}),`
`,c.jsxs(t.h3,{id:`1-подключение-медиа-mediats`,children:[`1. Подключение медиа (`,c.jsx(t.code,{children:`media.ts`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Регистрирует все иконки из директории `,c.jsx(t.code,{children:`icons`}),`, используя динамические импорты для оптимизации производительности.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Профиль сгенерированного кода:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Имя:`}),` `,c.jsx(t.code,{children:`[Design]MakeIcons`}),` (например, `,c.jsx(t.code,{children:`dxtMakeIcons`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Действие:`}),` Добавляет пути к иконкам в глобальный реестр `,c.jsx(t.code,{children:`Icons`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'

// Динамические импорты для каждой иконки
const iconArrow = async () => (await import('../../icons/arrow.svg'))?.default
const iconSearch = async () => (await import('../../icons/search.svg'))?.default

export const dxtMakeIcons = (): void => {
  Icons.add('arrow', iconArrow)
  Icons.add('search', iconSearch)
}
`})}),`
`,c.jsxs(t.h3,{id:`2-точка-входа-стилей-stylets`,children:[`2. Точка входа стилей (`,c.jsx(t.code,{children:`style.ts`}),`)`]}),`
`,c.jsx(t.p,{children:`Служит основной точкой входа SCSS, связывая специфичные стили проекта с библиотекой.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import '../styles/ProjectName/main.scss'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};