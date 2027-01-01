import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryMedia - Генератор подключения медиа-данных`}),`
`,c.jsx(n.h1,{id:`класс-librarymedia`,children:`Класс LibraryMedia`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`LibraryMedia`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryMedia`}),` отвечает за формирование файлов подключения медиа-данных (прежде всего иконок) и основной точки входа стилей для проекта дизайн-системы. Это обеспечивает индексацию ассетов и их оптимизацию для использования в библиотеке.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Подключение иконок`}),` — сканирует иконки и формирует механизм их асинхронной загрузки через динамические импорты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция стилей`}),` — подключает основные SCSS-файлы проекта к инструментам сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с менеджером иконок`}),` — автоматически регистрирует ассеты в глобальном менеджере `,c.jsx(n.code,{children:`Icons`}),` из функциональной библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление жизненным циклом`}),` — поддержка цепочки вызовов и чистая регистрация ассетов через автоматическую генерацию кода.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`LibraryMedia(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryMedia
const mediaGenerator = new LibraryMedia(items)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Запускает процесс генерации файлов подключения медиа и стилей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-сгенерированных-файлов`,children:`Структура сгенерированных файлов`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`make`}),` формирует несколько файлов для интеграции ассетов в библиотеку:`]}),`
`,c.jsxs(n.h3,{id:`1-подключение-медиа-mediats`,children:[`1. Подключение медиа (`,c.jsx(n.code,{children:`media.ts`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Регистрирует все иконки из директории `,c.jsx(n.code,{children:`icons`}),`, используя динамические импорты для оптимизации производительности.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Профиль сгенерированного кода:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Имя:`}),` `,c.jsx(n.code,{children:`[Design]MakeIcons`}),` (например, `,c.jsx(n.code,{children:`dxtMakeIcons`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Действие:`}),` Добавляет пути к иконкам в глобальный реестр `,c.jsx(n.code,{children:`Icons`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример структуры:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional'

// Динамические импорты для каждой иконки
const iconArrow = async () => (await import('../../icons/arrow.svg'))?.default
const iconSearch = async () => (await import('../../icons/search.svg'))?.default

export const dxtMakeIcons = (): void => {
  Icons.add('arrow', iconArrow)
  Icons.add('search', iconSearch)
}
`})}),`
`,c.jsxs(n.h3,{id:`2-точка-входа-стилей-stylets`,children:[`2. Точка входа стилей (`,c.jsx(n.code,{children:`style.ts`}),`)`]}),`
`,c.jsx(n.p,{children:`Служит основной точкой входа SCSS, связывая специфичные стили проекта с библиотекой.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример структуры:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import '../styles/ProjectName/main.scss'
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};