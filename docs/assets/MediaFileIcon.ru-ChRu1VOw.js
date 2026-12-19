import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/Classes/MediaFileIcon - Реестр кастомных иконок файлов`}),`
`,c.jsx(n.h1,{id:`класс-mediafileicon`,children:`Класс MediaFileIcon`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaFileIcon`}),` — это `,c.jsx(n.strong,{children:`основной статический класс (Static)`}),`, предназначенный для регистрации, хранения, нормализации и применения пользовательских SVG-иконок для расширений и кодов типов файлов. Он выступает централизованным реестром иконок, используемым классами `,c.jsx(n.code,{children:`MediaFiles`}),` и `,c.jsx(n.code,{children:`MediaFile`}),` для переопределения стандартных векторных иконок в дизайн-системе.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический реестр`}),` — хранит изолированный от прототипа словарь пользовательской SVG-разметки в памяти (`,c.jsx(n.code,{children:`Object.create(null)`}),`), привязанный к нормализованным кодам файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочечные вызовы (Fluent Chaining)`}),` — методы `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`addList`}),` и `,c.jsx(n.code,{children:`reset`}),` возвращают класс `,c.jsx(n.code,{children:`typeof MediaFileIcon`}),`, позволяя выстраивать удобные цепочки регистрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Комплексная нормализация кодов`}),` — автоматически удаляет граничные пробелы и точки, отсекает параметры MIME (после `,c.jsx(n.code,{children:`;`}),`) и приводит коды к нижнему регистру (`,c.jsx(n.code,{children:`toCode`}),`), обеспечивая регистронезависимый поиск.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Одиночная и пакетная регистрация`}),` — предоставляет удобные методы для регистрации отдельных иконок с очисткой граничных пробелов (`,c.jsx(n.code,{children:`add`}),`) или массового добавления словаря (`,c.jsx(n.code,{children:`addList`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Бесшовное обогащение метаданных`}),` — создает защитную копию объекта `,c.jsx(n.code,{children:`MediaFileItem`}),` с клонированием массива `,c.jsx(n.code,{children:`extensions`}),` и подстановкой кастомной иконки через метод `,c.jsx(n.code,{children:`toItem`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Высокая производительность`}),` — внутренний флаг быстрого выхода (`,c.jsx(n.code,{children:`hasCustomIcons`}),`) обеспечивает проверку за O(1) без накладных расходов при пустом реестре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отсутствие зависимостей runtime`}),` — чистые строковые операции и манипуляции со словарем, полная изоморфность и безопасность для SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс является статическим и не требует создания экземпляров. Все методы вызываются напрямую через `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`реестр-и-управление`,children:`Реестр и управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get icons(): Readonly<MediaFileIcons>`}),` — возвращает снимок словаря всех зарегистрированных кастомных иконок для чтения (без свойств прототипа `,c.jsx(n.code,{children:`Object.prototype`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static has(code: string): boolean`}),` — проверяет, зарегистрирована ли пользовательская иконка для указанного кода файла или расширения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: string): string | undefined`}),` — возвращает строку кастомной SVG-иконки для указанного кода или расширения, либо `,c.jsx(n.code,{children:`undefined`}),`, если иконка не найдена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static add(code: string, icon: string): typeof MediaFileIcon`}),` — регистрирует пользовательскую строку SVG-иконки (с автоматической обрезкой граничных пробелов) для конкретного кода файла или расширения. Возвращает класс для вызова по цепочке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addList(icons: MediaFileIcons): typeof MediaFileIcon`}),` — пакетно регистрирует несколько пользовательских SVG-иконок из переданного словаря. Возвращает класс для вызова по цепочке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static remove(code: string): boolean`}),` — удаляет кастомную иконку по коду файла или расширению, возвращая `,c.jsx(n.code,{children:`true`}),`, если иконка существовала и была удалена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): typeof MediaFileIcon`}),` — полностью сбрасывает и очищает реестр всех зарегистрированных кастомных иконок. Возвращает класс для вызова по цепочке.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`нормализация-и-трансформация-элементов`,children:`Нормализация и трансформация элементов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toCode(code: string): string`}),` — преобразует код файла или расширение в нормализованный формат (удаление граничных точек и пробелов, отсечение MIME-параметров после `,c.jsx(n.code,{children:`;`}),` и приведение к нижнему регистру).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static toItem<T extends MediaFileItem | undefined = undefined>(item?: T): MediaFileItemReturn<T>`}),` — создает защитную поверхностную копию элемента файла и его массива расширений с подстановкой кастомной иконки по каскаду приоритетов (`,c.jsx(n.code,{children:`code`}),` -> `,c.jsx(n.code,{children:`extensions`}),` -> `,c.jsx(n.code,{children:`mime`}),` -> `,c.jsx(n.code,{children:`category`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`mediafileicons`,children:`MediaFileIcons`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Record<string, string>`}),` — словарь сопоставления нормализованных кодов и расширений файлов со строками SVG-разметки.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — код типа файла или расширение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — понятное пользователю отображаемое название формата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — разрешенная или кастомная SVG-разметка иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — список поддерживаемых расширений файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — связанный MIME-тип.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — категория файла верхнего уровня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — группа классификации (`,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitemreturnt`,children:c.jsx(n.code,{children:`MediaFileItemReturn<T>`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T extends MediaFileItem ? MediaFileItem : undefined`}),` — условный результирующий тип возврата в зависимости от наличия входного элемента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Регистрация через цепочечные вызовы (method chaining)
MediaFileIcon
  .reset()
  .add('sketch', '<svg class="icon-sketch">...</svg>')
  .addList({
    psd: '<svg class="icon-psd">...</svg>',
    ai: '<svg class="icon-ai">...</svg>'
  })

// Проверка наличия и получение иконки
if (MediaFileIcon.has('sketch')) {
  const iconMarkup = MediaFileIcon.get('sketch')
  console.log(iconMarkup)
}

// Получение снимка всех зарегистрированных иконок
const allIcons = MediaFileIcon.icons
console.log(allIcons.sketch)

// Нормализация кода файла (отсекает пробелы, краевые точки и параметры MIME)
console.log(MediaFileIcon.toCode('  ..DOCX..  ')) // 'docx'
console.log(MediaFileIcon.toCode('text/plain; charset=utf-8')) // 'text/plain'

// Удаление конкретной иконки
MediaFileIcon.remove('sketch')

// Полный сброс всех зарегистрированных иконок
MediaFileIcon.reset()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};