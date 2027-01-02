import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryList - Генератор списка компонентов`}),`
`,c.jsx(t.h1,{id:`класс-librarylist`,children:`Класс LibraryList`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryList`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryList`}),` отвечает за создание основного конфигурационного файла дизайн-системы. Этот файл консолидирует метаданные библиотеки, шаблоны идентификации (регулярные выражения) и полный список импортов компонентов, необходимых для архитектуры дизайн-системы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Консолидация метаданных`}),` — собирает имена пакетов и идентификаторы дизайна в единой точке конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация шаблонов`}),` — автоматически строит сложные регулярные выражения для идентификации компонентов и переменных стилей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Картирование импортов`}),` — формирует структурированный список импортов компонентов, используемый дизайнерскими инструментами и средствами сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Соблюдение стандартов именования`}),` — автоматически обрабатывает префиксы дизайна и соглашения об именовании в стиле kebab-case.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`LibraryList(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryList
const listGenerator = new LibraryList(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): this`}),` — Запускает процесс генерации обзорного файла дизайн-системы (`,c.jsx(t.code,{children:`design.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-сгенерированного-файла`,children:`Структура сгенерированного файла`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make`}),` формирует файл `,c.jsx(t.code,{children:`design.ts`}),`, который предоставляет необходимые метаданные для интеграции дизайн-системы.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Основные экспорты:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`designName: string`}),` — основной идентификатор дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`packageName: string`}),` — имя целевого NPM-пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsReg: RegExp`}),` — глобальный шаблон для идентификации компонентов дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styleVarsReg: RegExp`}),` — шаблон для идентификации специфичных для дизайна CSS-переменных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`componentsList: PluginComponentImports`}),` — реестр определений импорта отдельных компонентов.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import type { PluginComponentImports } from '@dxtmisha/constructor/plugin'

// count: 2
export const designName: string = 'dxt'
export const packageName: string = '@dxtmisha/ui'
export const componentsReg: RegExp = /((dxt)-?(button|input))/ig
export const styleVarsReg: RegExp = /(?<=var\\(--)(primary-color|font-size)/ig

export const componentsList: PluginComponentImports = [
  {
    name: 'DxtButton',
    reg: /^((dxt)-?(button))$/ig
  },
  {
    name: 'DxtInput',
    reg: /^((dxt)-?(input))$/ig
  }
]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};