import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesTool - Утилиты для обработки стилей`}),`
`,c.jsx(n.h1,{id:`класс-stylestool`,children:`Класс StylesTool`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`StylesTool`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesTool`}),` представляет собой статическое хранилище утилит высокого уровня, предоставляющее основные функции для конвейера генерации стилей дизайн-системы. Он инкапсулирует логику управления директориями, контроля отступов, создания директив SCSS и преобразований для совместимости с Sass.`]}),`
`,c.jsxs(n.p,{children:[`Централизуя эти низкоуровневые манипуляции со строками и поиск путей, класс обеспечивает согласованность во всех преобразователях `,c.jsx(n.code,{children:`StylesTo*`}),` и классах-генераторах.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контроль отступов`}),` — предоставляет стандартную единицу отступа (2 пробела) и методы для её масштабирования в зависимости от уровня вложенности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построители директив`}),` — стандартизирует синтаксис для операторов SCSS `,c.jsx(n.code,{children:`@use`}),`, `,c.jsx(n.code,{children:`@import`}),` и `,c.jsx(n.code,{children:`@forward`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение путей`}),` — интегрируется с глобальной конфигурацией для определения места назначения генерируемых файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Совместимость с Sass`}),` — выполняет автоматическое преобразование синтаксиса пользовательских CSS-функций в безопасную интерполяцию Sass.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Вертикальное форматирование`}),` — управляет объединением строк с использованием символов CRLF для совместимости между Windows и UNIX.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы-работы-с-файлами-и-директориями`,children:`Методы работы с файлами и директориями`}),`
`,c.jsx(n.h3,{id:`getdir`,children:c.jsx(n.code,{children:`getDir`})}),`
`,c.jsx(n.p,{children:`Определяет структуру целевой директории для сохранения сгенерированных файлов стилей. Объединяет основной каталог стилей со специфическим именем проекта, определенным в конфигурации свойств.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Массив, представляющий сегменты пути целевой директории.`]}),`
`,c.jsx(n.h2,{id:`методы-работы-с-отступами`,children:`Методы работы с отступами`}),`
`,c.jsx(n.h3,{id:`getspace`,children:c.jsx(n.code,{children:`getSpace`})}),`
`,c.jsx(n.p,{children:`Возвращает базовую единицу отступа, используемую во всех сгенерированных файлах стилей проекта.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Строка, состоящая из 2 пробелов (`,c.jsx(n.code,{children:`  `}),`).`]}),`
`,c.jsx(n.h3,{id:`addspace`,children:c.jsx(n.code,{children:`addSpace`})}),`
`,c.jsx(n.p,{children:`Генерирует строку отступа на основе указанного уровня вложенности. Используется для выравнивания блоков кода внутри вложенных структур, таких как медиа-запросы или блоки селекторов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`level: number`}),` — Желаемый уровень вложенности (0 — без отступа, 1 — 2 пробела, 2 — 4 пробела и т.д.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Результирующая строка отступа.`]}),`
`,c.jsx(n.h3,{id:`increasespace`,children:c.jsx(n.code,{children:`increaseSpace`})}),`
`,c.jsx(n.p,{children:`Добавляет один дополнительный уровень отступа (2 пробела) к существующей строке отступов. Полезно при рекурсивном обходе дерева, где глубина увеличивается постепенно.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — Текущая строка отступа, которую необходимо расширить.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Обновленная строка отступа с одним дополнительным уровнем.`]}),`
`,c.jsx(n.h2,{id:`методы-директив-scss`,children:`Методы директив SCSS`}),`
`,c.jsx(n.h3,{id:`addimport`,children:c.jsx(n.code,{children:`addImport`})}),`
`,c.jsxs(n.p,{children:[`Создает стандартную директиву SCSS `,c.jsx(n.code,{children:`@import`}),` для заданного пути к файлу.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Путь к импортируемому файлу.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Отформатированная директива (например, `,c.jsx(n.code,{children:`@import "path/to/file";`}),`).`]}),`
`,c.jsx(n.h3,{id:`adduse`,children:c.jsx(n.code,{children:`addUse`})}),`
`,c.jsxs(n.p,{children:[`Создает современную директиву SCSS `,c.jsx(n.code,{children:`@use`}),`, которая является рекомендуемым способом загрузки функций, миксинов и переменных в современном Sass.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Путь к модулю.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Отформатированная директива (например, `,c.jsx(n.code,{children:`@use "path/to/module";`}),`).`]}),`
`,c.jsx(n.h3,{id:`addforward`,children:c.jsx(n.code,{children:`addForward`})}),`
`,c.jsxs(n.p,{children:[`Создает директиву SCSS `,c.jsx(n.code,{children:`@forward`}),`. Обычно используется в индексных файлах для предоставления доступа к членам подмодуля пользователям пакета.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — Путь к пересылаемому модулю.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Отформатированная директива (например, `,c.jsx(n.code,{children:`@forward "path/to/module";`}),`).`]}),`
`,c.jsx(n.h3,{id:`addimportproperties`,children:c.jsx(n.code,{children:`addImportProperties`})}),`
`,c.jsxs(n.p,{children:[`Генерирует специализированную директиву `,c.jsx(n.code,{children:`@use`}),` для основной библиотеки `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`, создавая псевдоним `,c.jsx(n.code,{children:`ui`}),` для использования в сгенерированных блоках свойств.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Всегда возвращает `,c.jsx(n.code,{children:`'@use "@dxtmisha/styles" as ui;'`}),`.`]}),`
`,c.jsx(n.h2,{id:`форматирование-и-утилиты`,children:`Форматирование и утилиты`}),`
`,c.jsx(n.h3,{id:`join`,children:c.jsx(n.code,{children:`join`})}),`
`,c.jsxs(n.p,{children:[`Объединяет массив сгенерированных строк кода в одну отформатированную строку. Использует CRLF (`,c.jsx(n.code,{children:`\\r\\n`}),`) в качестве разделителя строк для обеспечения единообразного форматирования в различных средах.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string[]`}),` — Массив строк, представляющих отдельные строки кода.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Результирующая многострочная строка.`]}),`
`,c.jsx(n.h3,{id:`tofunctioncss`,children:c.jsx(n.code,{children:`toFunctionCss`})}),`
`,c.jsxs(n.p,{children:[`Утилита безопасности, которая преобразует вызовы пользовательских функций `,c.jsx(n.code,{children:`@function`}),` внутри значений свойств CSS в синтаксис интерполяции Sass (`,c.jsx(n.code,{children:`#{...}`}),`). Это предотвращает ошибки компиляции Sass, когда пользовательские функции используются в контекстах, требующих чистого вывода CSS.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Строка значения свойства CSS, содержащая потенциальные вызовы пользовательских функций.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — Преобразованная строка с интерполированными вызовами функций.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Получение уровня отступа
const indent = StylesTool.addSpace(2) // "    "

// 2. Создание импорта SCSS
const importLine = StylesTool.addImport('../tokens/colors')

// 3. Преобразование вызова пользовательской функции
const safeValue = StylesTool.toFunctionCss('@getOpacity(0.5)') // "#{getOpacity(0.5)}"

// 4. Объединение строк
const fileContent = StylesTool.join([
  StylesTool.addImportProperties(),
  importLine,
  \`.element {\`,
  \`\${indent}color: red;\`,
  \`}\`
])
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};