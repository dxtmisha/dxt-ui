import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaFiles - Каталог метаданных файлов и проверка путей`}),`
`,c.jsx(t.h1,{id:`класс-mediafiles`,children:`Класс MediaFiles`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaFiles`}),` — это `,c.jsx(t.strong,{children:`основной статический класс (Static)`}),`, предоставляющий централизованный поиск по каталогу файлов, сопоставление по MIME-типам, определение нейтральных иконок категорий и валидацию путей/URL. Он служит ключевым поставщиком метаданных для `,c.jsx(t.code,{children:`@dxtmisha/media`}),`, бесшовно взаимодействуя с `,c.jsx(t.code,{children:`MediaFileIcon`}),` для применения кастомных иконок.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обширный каталог форматов`}),` — встроенные конфигурации для более чем 85 расширений файлов, категорий и MIME-типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальный поиск с фолбэком`}),` — находит элементы по коду, расширению или MIME-типу, автоматически возвращая нейтральную иконку при неизвестном формате.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нейтральные иконки категорий`}),` — быстрый доступ к общим иконкам для целых категорий файлов (например, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`video`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`table`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка путей и ссылок`}),` — определяет, является ли переданная строка путем в файловой системе или веб-ссылкой (`,c.jsx(t.code,{children:`isLink`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с кастомными иконками`}),` — автоматически подставляет пользовательские иконки, зарегистрированные в `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс является статическим и не требует создания экземпляров. Все методы вызываются напрямую через `,c.jsx(t.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка-путей-и-типов`,children:`Проверка путей и типов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isLink(path: string): boolean`}),` — проверяет, является ли указанная строка путем к файлу или веб-ссылкой (наличие слешей `,c.jsx(t.code,{children:`/`}),`, `,c.jsx(t.code,{children:`\\`}),`, исключая MIME-типы).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isMime(mime: string): boolean`}),` — проверяет, является ли указанное значение зарегистрированным MIME-типом.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`поиск-и-реестр`,children:`Поиск и реестр`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: string): MediaFileItem`}),` — возвращает элемент метаданных файла по расширению или коду, с запасным поиском по MIME-типу или нейтральному элементу по умолчанию, с учетом кастомных иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getByCategory(category: MediaFileCategoryOrCode): MediaFileItem | undefined`}),` — возвращает нейтральный элемент конфигурации файла для заданной категории или кода файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getByMime(mime: string): MediaFileItem | undefined`}),` — возвращает элемент метаданных файла по его MIME-типу с учетом кастомных иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): MediaFileList`}),` — возвращает полный массив всех поддерживаемых элементов конфигураций файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getNeutral(): MediaFileItem`}),` — возвращает стандартный нейтральный элемент файла с примененной кастомной иконкой при ее наличии.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых категорий файлов: `,c.jsx(t.code,{children:`archive`}),`, `,c.jsx(t.code,{children:`audio`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`config`}),`, `,c.jsx(t.code,{children:`database`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`executable`}),`, `,c.jsx(t.code,{children:`folder`}),`, `,c.jsx(t.code,{children:`font`}),`, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`presentation`}),`, `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`table`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`vector`}),`, `,c.jsx(t.code,{children:`video`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsx(t.p,{children:`Перечисление классификационных групп элементов файлов:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`neutral`}),` — общая нейтральная иконка файла по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category`}),` — общая иконка категории файлов (например, изображение или документ).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`standard`}),` — стандартная иконка конкретного формата или расширения (например, PNG, PDF, ZIP).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — уникальный код типа файла или первичное расширение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — понятное пользователю отображаемое название формата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — список поддерживаемых расширений файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — связанный MIME-тип.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — разрешенная SVG-разметка иконки или URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — категория файла из перечисления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — группа элемента из перечисления.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafilelist`,children:`MediaFileList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`MediaFileItem[]`}),` — массив всех элементов конфигураций файлов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

// Проверка, является ли строка путем или ссылкой
MediaFiles.isLink('https://example.com/assets/report.pdf') // true
MediaFiles.isLink('report.pdf') // false

// Поиск конфигурации по расширению или коду
const pdf = MediaFiles.get('pdf')
console.log(pdf.name) // 'PDF Document'
console.log(pdf.category) // 'document'

// Получение нейтральной иконки категории
const imageCategory = MediaFiles.getByCategory(MediaFileCategory.image)
console.log(imageCategory?.name) // 'Image'

// Поиск по MIME-типу
const jsonFile = MediaFiles.getByMime('application/json')
console.log(jsonFile?.code) // 'json'

// Базовая нейтральная иконка
const neutral = MediaFiles.getNeutral()
console.log(neutral.code) // 'file'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};