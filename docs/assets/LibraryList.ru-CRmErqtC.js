import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/LibraryList - Генератор списка компонентов`}),`
`,c.jsx(n.h1,{id:`класс-librarylist`,children:`Класс LibraryList`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryList`}),` отвечает за создание основного конфигурационного файла дизайн-системы. Этот файл консолидирует метаданные библиотеки, шаблоны идентификации (регулярные выражения) и полный список импортов компонентов, необходимых для архитектуры дизайн-системы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Консолидация метаданных`}),` — собирает имена пакетов и идентификаторы дизайна в единой точке конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация шаблонов`}),` — автоматически строит сложные регулярные выражения для идентификации компонентов и переменных стилей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Картирование импортов`}),` — формирует структурированный список импортов компонентов, используемый дизайнерскими инструментами и средствами сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Соблюдение стандартов именования`}),` — автоматически обрабатывает префиксы дизайна и соглашения об именовании в стиле kebab-case.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`LibraryList(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryList, LibraryItems } from '@dxtmisha/scripts'

// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryList
const listGenerator = new LibraryList(items)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): this`}),` — Запускает процесс генерации обзорного файла дизайн-системы (`,c.jsx(n.code,{children:`design.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-сгенерированного-файла`,children:`Структура сгенерированного файла`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`make`}),` формирует файл `,c.jsx(n.code,{children:`design.ts`}),`, который предоставляет необходимые метаданные для интеграции дизайн-системы.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Основные экспорты:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`designName: string`}),` — основной идентификатор дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`packageName: string`}),` — имя целевого NPM-пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsReg: RegExp`}),` — глобальный шаблон для идентификации компонентов дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`styleVarsReg: RegExp`}),` — шаблон для идентификации специфичных для дизайна CSS-переменных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`componentsList: PluginComponentImports`}),` — реестр определений импорта отдельных компонентов.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример структуры:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import type { PluginComponentImports } from '@dxtmisha/constructor/plugin'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};