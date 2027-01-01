import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryTypes - Генератор определений типов Vue`}),`
`,c.jsx(n.h1,{id:`класс-librarytypes`,children:`Класс LibraryTypes`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`LibraryTypes`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryTypes`}),` отвечает за генерацию файлов глобальных определений типов для компонентов Vue. Это обеспечивает полную поддержку IDE и проверку типов для компонентов дизайн-системы, используемых глобально в приложении Vue.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка глобальных компонентов`}),` — генерирует блоки `,c.jsx(n.code,{children:`declare module`}),` для `,c.jsx(n.code,{children:`@vue/runtime-core`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сопоставление типов`}),` — автоматически связывает программные имена компонентов с типами соответствующих `,c.jsx(n.code,{children:`.vue`}),` файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Улучшение DX`}),` — включает IntelliSense и валидацию пропсов для компонентов дизайн-системы в шаблонах Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое разрешение путей`}),` — корректно вычисляет пути к исходным кодам компонентов на основе конфигурации дизайн-системы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`LibraryTypes(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryTypes
const typeGenerator = new LibraryTypes(items)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — Запускает процесс генерации файла глобальных определений типов (`,c.jsx(n.code,{children:`types.d.ts`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`структура-сгенерированного-файла`,children:`Структура сгенерированного файла`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`make`}),` формирует файл `,c.jsx(n.code,{children:`types`}),` (обычно `,c.jsx(n.code,{children:`types.d.ts`}),`), который расширяет глобальный реестр компонентов Vue.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Профиль сгенерированного кода:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модуль:`}),` `,c.jsx(n.code,{children:`@vue/runtime-core`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интерфейс:`}),` `,c.jsx(n.code,{children:`GlobalComponents`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Результат:`}),` Сопоставление всех компонентов библиотеки.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример структуры:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import _DxtButton from '../components/dxt/button/DxtButton.vue'
import _DxtInput from '../components/dxt/input/DxtInput.vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    DxtButton: typeof _DxtButton
    DxtInput: typeof _DxtInput
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};