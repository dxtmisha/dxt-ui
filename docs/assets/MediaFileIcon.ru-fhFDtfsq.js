import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaFileIcon - Реестр кастомных иконок файлов`}),`
`,c.jsx(t.h1,{id:`класс-mediafileicon`,children:`Класс MediaFileIcon`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaFileIcon`}),` — это `,c.jsx(t.strong,{children:`основной статический класс (Static)`}),`, предназначенный для регистрации, хранения, нормализации и применения пользовательских SVG-иконок для расширений и кодов типов файлов. Он выступает централизованным реестром иконок, используемым классами `,c.jsx(t.code,{children:`MediaFiles`}),` и `,c.jsx(t.code,{children:`MediaFile`}),` для переопределения стандартных векторных иконок в дизайн-системе.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический реестр`}),` — хранит изолированный от прототипа словарь пользовательской SVG-разметки в памяти (`,c.jsx(t.code,{children:`Object.create(null)`}),`), привязанный к нормализованным кодам файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочечные вызовы (Fluent Chaining)`}),` — методы `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`addList`}),` и `,c.jsx(t.code,{children:`reset`}),` возвращают класс `,c.jsx(t.code,{children:`typeof MediaFileIcon`}),`, позволяя выстраивать удобные цепочки регистрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Комплексная нормализация кодов`}),` — автоматически удаляет граничные пробелы и точки, отсекает параметры MIME (после `,c.jsx(t.code,{children:`;`}),`) и приводит коды к нижнему регистру (`,c.jsx(t.code,{children:`toCode`}),`), обеспечивая регистронезависимый поиск.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Одиночная и пакетная регистрация`}),` — предоставляет удобные методы для регистрации отдельных иконок с очисткой граничных пробелов (`,c.jsx(t.code,{children:`add`}),`) или массового добавления словаря (`,c.jsx(t.code,{children:`addList`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Бесшовное обогащение метаданных`}),` — создает защитную копию объекта `,c.jsx(t.code,{children:`MediaFileItem`}),` с клонированием массива `,c.jsx(t.code,{children:`extensions`}),` и подстановкой кастомной иконки через метод `,c.jsx(t.code,{children:`toItem`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Высокая производительность`}),` — внутренний флаг быстрого выхода (`,c.jsx(t.code,{children:`hasCustomIcons`}),`) обеспечивает проверку за O(1) без накладных расходов при пустом реестре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие зависимостей runtime`}),` — чистые строковые операции и манипуляции со словарем, полная изоморфность и безопасность для SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс является статическим и не требует создания экземпляров. Все методы вызываются напрямую через `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`реестр-и-управление`,children:`Реестр и управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get icons(): Readonly<MediaFileIcons>`}),` — возвращает снимок словаря всех зарегистрированных кастомных иконок для чтения (без свойств прототипа `,c.jsx(t.code,{children:`Object.prototype`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static has(code: string): boolean`}),` — проверяет, зарегистрирована ли пользовательская иконка для указанного кода файла или расширения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: string): string | undefined`}),` — возвращает строку кастомной SVG-иконки для указанного кода или расширения, либо `,c.jsx(t.code,{children:`undefined`}),`, если иконка не найдена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static add(code: string, icon: string): typeof MediaFileIcon`}),` — регистрирует пользовательскую строку SVG-иконки (с автоматической обрезкой граничных пробелов) для конкретного кода файла или расширения. Возвращает класс для вызова по цепочке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addList(icons: MediaFileIcons): typeof MediaFileIcon`}),` — пакетно регистрирует несколько пользовательских SVG-иконок из переданного словаря. Возвращает класс для вызова по цепочке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static remove(code: string): boolean`}),` — удаляет кастомную иконку по коду файла или расширению, возвращая `,c.jsx(t.code,{children:`true`}),`, если иконка существовала и была удалена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): typeof MediaFileIcon`}),` — полностью сбрасывает и очищает реестр всех зарегистрированных кастомных иконок. Возвращает класс для вызова по цепочке.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`нормализация-и-трансформация-элементов`,children:`Нормализация и трансформация элементов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static toCode(code: string): string`}),` — преобразует код файла или расширение в нормализованный формат (удаление граничных точек и пробелов, отсечение MIME-параметров после `,c.jsx(t.code,{children:`;`}),` и приведение к нижнему регистру).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static toItem<T extends MediaFileItem | undefined = undefined>(item?: T): MediaFileItemReturn<T>`}),` — создает защитную поверхностную копию элемента файла и его массива расширений с подстановкой кастомной иконки по каскаду приоритетов (`,c.jsx(t.code,{children:`code`}),` -> `,c.jsx(t.code,{children:`extensions`}),` -> `,c.jsx(t.code,{children:`mime`}),` -> `,c.jsx(t.code,{children:`category`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`mediafileicons`,children:`MediaFileIcons`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, string>`}),` — словарь сопоставления нормализованных кодов и расширений файлов со строками SVG-разметки.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — код типа файла или расширение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — понятное пользователю отображаемое название формата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — разрешенная или кастомная SVG-разметка иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — список поддерживаемых расширений файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — связанный MIME-тип.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — категория файла верхнего уровня.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — группа классификации (`,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafileitemreturnt`,children:c.jsx(t.code,{children:`MediaFileItemReturn<T>`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T extends MediaFileItem ? MediaFileItem : undefined`}),` — условный результирующий тип возврата в зависимости от наличия входного элемента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};