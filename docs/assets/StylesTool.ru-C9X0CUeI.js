import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesTool - Утилиты для обработки стилей`}),`
`,c.jsx(t.h1,{id:`класс-stylestool`,children:`Класс StylesTool`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesTool`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesTool`}),` представляет собой статическое хранилище утилит высокого уровня, предоставляющее основные функции для конвейера генерации стилей дизайн-системы. Он инкапсулирует логику управления директориями, контроля отступов, создания директив SCSS и преобразований для совместимости с Sass.`]}),`
`,c.jsxs(t.p,{children:[`Централизуя эти низкоуровневые манипуляции со строками и поиск путей, класс обеспечивает согласованность во всех преобразователях `,c.jsx(t.code,{children:`StylesTo*`}),` и классах-генераторах.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контроль отступов`}),` — предоставляет стандартную единицу отступа (2 пробела) и методы для её масштабирования в зависимости от уровня вложенности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построители директив`}),` — стандартизирует синтаксис для операторов SCSS `,c.jsx(t.code,{children:`@use`}),`, `,c.jsx(t.code,{children:`@import`}),` и `,c.jsx(t.code,{children:`@forward`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение путей`}),` — интегрируется с глобальной конфигурацией для определения места назначения генерируемых файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Совместимость с Sass`}),` — выполняет автоматическое преобразование синтаксиса пользовательских CSS-функций в безопасную интерполяцию Sass.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Вертикальное форматирование`}),` — управляет объединением строк с использованием символов CRLF для совместимости между Windows и UNIX.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы-работы-с-файлами-и-директориями`,children:`Методы работы с файлами и директориями`}),`
`,c.jsx(t.h3,{id:`getdir`,children:c.jsx(t.code,{children:`getDir`})}),`
`,c.jsx(t.p,{children:`Определяет структуру целевой директории для сохранения сгенерированных файлов стилей. Объединяет основной каталог стилей со специфическим именем проекта, определенным в конфигурации свойств.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — Массив, представляющий сегменты пути целевой директории.`]}),`
`,c.jsx(t.h2,{id:`методы-работы-с-отступами`,children:`Методы работы с отступами`}),`
`,c.jsx(t.h3,{id:`getspace`,children:c.jsx(t.code,{children:`getSpace`})}),`
`,c.jsx(t.p,{children:`Возвращает базовую единицу отступа, используемую во всех сгенерированных файлах стилей проекта.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Строка, состоящая из 2 пробелов (`,c.jsx(t.code,{children:`  `}),`).`]}),`
`,c.jsx(t.h3,{id:`addspace`,children:c.jsx(t.code,{children:`addSpace`})}),`
`,c.jsx(t.p,{children:`Генерирует строку отступа на основе указанного уровня вложенности. Используется для выравнивания блоков кода внутри вложенных структур, таких как медиа-запросы или блоки селекторов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`level: number`}),` — Желаемый уровень вложенности (0 — без отступа, 1 — 2 пробела, 2 — 4 пробела и т.д.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Результирующая строка отступа.`]}),`
`,c.jsx(t.h3,{id:`increasespace`,children:c.jsx(t.code,{children:`increaseSpace`})}),`
`,c.jsx(t.p,{children:`Добавляет один дополнительный уровень отступа (2 пробела) к существующей строке отступов. Полезно при рекурсивном обходе дерева, где глубина увеличивается постепенно.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — Текущая строка отступа, которую необходимо расширить.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Обновленная строка отступа с одним дополнительным уровнем.`]}),`
`,c.jsx(t.h2,{id:`методы-директив-scss`,children:`Методы директив SCSS`}),`
`,c.jsx(t.h3,{id:`addimport`,children:c.jsx(t.code,{children:`addImport`})}),`
`,c.jsxs(t.p,{children:[`Создает стандартную директиву SCSS `,c.jsx(t.code,{children:`@import`}),` для заданного пути к файлу.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Путь к импортируемому файлу.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Отформатированная директива (например, `,c.jsx(t.code,{children:`@import "path/to/file";`}),`).`]}),`
`,c.jsx(t.h3,{id:`adduse`,children:c.jsx(t.code,{children:`addUse`})}),`
`,c.jsxs(t.p,{children:[`Создает современную директиву SCSS `,c.jsx(t.code,{children:`@use`}),`, которая является рекомендуемым способом загрузки функций, миксинов и переменных в современном Sass.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Путь к модулю.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Отформатированная директива (например, `,c.jsx(t.code,{children:`@use "path/to/module";`}),`).`]}),`
`,c.jsx(t.h3,{id:`addforward`,children:c.jsx(t.code,{children:`addForward`})}),`
`,c.jsxs(t.p,{children:[`Создает директиву SCSS `,c.jsx(t.code,{children:`@forward`}),`. Обычно используется в индексных файлах для предоставления доступа к членам подмодуля пользователям пакета.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — Путь к пересылаемому модулю.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Отформатированная директива (например, `,c.jsx(t.code,{children:`@forward "path/to/module";`}),`).`]}),`
`,c.jsx(t.h3,{id:`addimportproperties`,children:c.jsx(t.code,{children:`addImportProperties`})}),`
`,c.jsxs(t.p,{children:[`Генерирует специализированную директиву `,c.jsx(t.code,{children:`@use`}),` для основной библиотеки `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`, создавая псевдоним `,c.jsx(t.code,{children:`ui`}),` для использования в сгенерированных блоках свойств.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Всегда возвращает `,c.jsx(t.code,{children:`'@use "@dxtmisha/styles" as ui;'`}),`.`]}),`
`,c.jsx(t.h2,{id:`форматирование-и-утилиты`,children:`Форматирование и утилиты`}),`
`,c.jsx(t.h3,{id:`join`,children:c.jsx(t.code,{children:`join`})}),`
`,c.jsxs(t.p,{children:[`Объединяет массив сгенерированных строк кода в одну отформатированную строку. Использует CRLF (`,c.jsx(t.code,{children:`\\r\\n`}),`) в качестве разделителя строк для обеспечения единообразного форматирования в различных средах.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string[]`}),` — Массив строк, представляющих отдельные строки кода.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Результирующая многострочная строка.`]}),`
`,c.jsx(t.h3,{id:`tofunctioncss`,children:c.jsx(t.code,{children:`toFunctionCss`})}),`
`,c.jsxs(t.p,{children:[`Утилита безопасности, которая преобразует вызовы пользовательских функций `,c.jsx(t.code,{children:`@function`}),` внутри значений свойств CSS в синтаксис интерполяции Sass (`,c.jsx(t.code,{children:`#{...}`}),`). Это предотвращает ошибки компиляции Sass, когда пользовательские функции используются в контекстах, требующих чистого вывода CSS.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Строка значения свойства CSS, содержащая потенциальные вызовы пользовательских функций.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — Преобразованная строка с интерполированными вызовами функций.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Получение уровня отступа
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};