import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryPlugin - Генератор Vite-плагина`}),`
`,c.jsx(t.h1,{id:`класс-libraryplugin`,children:`Класс LibraryPlugin`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryPlugin`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryPlugin`}),` отвечает за создание точки входа плагина Vite для библиотеки дизайн-системы. Этот плагин обеспечивает автоматическую интеграцию компонентов, переменных стилей и конфигураций дизайна в процесс сборки Vite.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация точки входа плагина`}),` — создает стандартный файл инициализации плагина Vite.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция дизайн-системы`}),` — связывает компоненты и переменные, определенные в конфигурации дизайна, с инструментом сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое именование`}),` — автоматически генерирует имя плагина и идентификаторы на основе кода дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чейнинг и гибкость`}),` — поддержка цепочки вызовов для удобной настройки библиотеки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`LibraryPlugin(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryPlugin
const pluginGenerator = new LibraryPlugin(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Запускает процесс генерации файла плагина (`,c.jsx(t.code,{children:`plugin.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-итогового-файла`,children:`Структура итогового файла`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make`}),` формирует файл `,c.jsx(t.code,{children:`plugin.ts`}),`, который экспортирует специальную функцию плагина Vite. Эта функция обеспечивает связь между скомпилированной библиотекой и инструментом сборки.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Профиль сгенерированной функции:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Имя:`}),` `,c.jsx(t.code,{children:`ui[Design]VitePlugin`}),` (например, `,c.jsx(t.code,{children:`uiDxtVitePlugin`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Параметры:`}),` `,c.jsx(t.code,{children:`options: PluginOptions`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Результат:`}),` Возвращает экземпляр `,c.jsx(t.code,{children:`VitePlugin`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`/**
 * Инициализирует плагин Vite для дизайн-системы.
 * @param options настройки плагина
 */
export function uiDxtVitePlugin(
  options: PluginOptions = {}
): VitePlugin {
  return new Plugin(
    designName,
    packageName,
    componentsReg,
    styleVarsReg,
    componentsList,
    'vite-plugin-dxt-ui',
    options
  ).init()
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};