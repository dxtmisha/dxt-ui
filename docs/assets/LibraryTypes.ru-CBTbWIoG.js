import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryTypes - Генератор определений типов Vue`}),`
`,c.jsx(t.h1,{id:`класс-librarytypes`,children:`Класс LibraryTypes`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryTypes`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryTypes`}),` отвечает за генерацию файлов глобальных определений типов для компонентов Vue. Это обеспечивает полную поддержку IDE и проверку типов для компонентов дизайн-системы, используемых глобально в приложении Vue.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка глобальных компонентов`}),` — генерирует блоки `,c.jsx(t.code,{children:`declare module`}),` для `,c.jsx(t.code,{children:`@vue/runtime-core`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сопоставление типов`}),` — автоматически связывает программные имена компонентов с типами соответствующих `,c.jsx(t.code,{children:`.vue`}),` файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Улучшение DX`}),` — включает IntelliSense и валидацию пропсов для компонентов дизайн-системы в шаблонах Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое разрешение путей`}),` — корректно вычисляет пути к исходным кодам компонентов на основе конфигурации дизайн-системы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`LibraryTypes(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: LibraryItems`}),` — объект для работы со списком компонентов и управления записью файлов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация LibraryItems
const items = new LibraryItems()

// 2. Инициализация LibraryTypes
const typeGenerator = new LibraryTypes(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — Запускает процесс генерации файла глобальных определений типов (`,c.jsx(t.code,{children:`types.d.ts`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`структура-сгенерированного-файла`,children:`Структура сгенерированного файла`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`make`}),` формирует файл `,c.jsx(t.code,{children:`types`}),` (обычно `,c.jsx(t.code,{children:`types.d.ts`}),`), который расширяет глобальный реестр компонентов Vue.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Профиль сгенерированного кода:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модуль:`}),` `,c.jsx(t.code,{children:`@vue/runtime-core`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интерфейс:`}),` `,c.jsx(t.code,{children:`GlobalComponents`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Результат:`}),` Сопоставление всех компонентов библиотеки.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример структуры:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import _DxtButton from '../components/dxt/button/DxtButton.vue'
import _DxtInput from '../components/dxt/input/DxtInput.vue'

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
    DxtButton: typeof _DxtButton
    DxtInput: typeof _DxtInput
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};