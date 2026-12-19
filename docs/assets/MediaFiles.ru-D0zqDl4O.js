import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/Classes/MediaFiles - Каталог метаданных файлов и проверка путей`}),`
`,c.jsx(n.h1,{id:`класс-mediafiles`,children:`Класс MediaFiles`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaFiles`}),` — это `,c.jsx(n.strong,{children:`основной статический класс (Static)`}),`, предоставляющий централизованный поиск по каталогу файлов, сопоставление по MIME-типам, определение нейтральных иконок категорий и валидацию путей/URL. Он служит ключевым поставщиком метаданных для `,c.jsx(n.code,{children:`@dxtmisha/media`}),`, бесшовно взаимодействуя с `,c.jsx(n.code,{children:`MediaFileIcon`}),` для применения кастомных иконок.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обширный каталог форматов`}),` — встроенные конфигурации для более чем 85 расширений файлов, категорий и MIME-типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальный поиск с фолбэком`}),` — находит элементы по коду, расширению или MIME-типу, автоматически возвращая нейтральную иконку при неизвестном формате.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нейтральные иконки категорий`}),` — быстрый доступ к общим иконкам для целых категорий файлов (например, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`video`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`table`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка путей и ссылок`}),` — определяет, является ли переданная строка путем в файловой системе или веб-ссылкой (`,c.jsx(n.code,{children:`isLink`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с кастомными иконками`}),` — автоматически подставляет пользовательские иконки, зарегистрированные в `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс является статическим и не требует создания экземпляров. Все методы вызываются напрямую через `,c.jsx(n.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-путей-и-типов`,children:`Проверка путей и типов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isLink(path: string): boolean`}),` — проверяет, является ли указанная строка путем к файлу или веб-ссылкой (наличие слешей `,c.jsx(n.code,{children:`/`}),`, `,c.jsx(n.code,{children:`\\`}),`, исключая MIME-типы).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isMime(mime: string): boolean`}),` — проверяет, является ли указанное значение зарегистрированным MIME-типом.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`поиск-и-реестр`,children:`Поиск и реестр`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: string): MediaFileItem`}),` — возвращает элемент метаданных файла по расширению или коду, с запасным поиском по MIME-типу или нейтральному элементу по умолчанию, с учетом кастомных иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getByCategory(category: MediaFileCategoryOrCode): MediaFileItem | undefined`}),` — возвращает нейтральный элемент конфигурации файла для заданной категории или кода файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getByMime(mime: string): MediaFileItem | undefined`}),` — возвращает элемент метаданных файла по его MIME-типу с учетом кастомных иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): MediaFileList`}),` — возвращает полный массив всех поддерживаемых элементов конфигураций файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getNeutral(): MediaFileItem`}),` — возвращает стандартный нейтральный элемент файла с примененной кастомной иконкой при ее наличии.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(n.p,{children:[`Перечисление поддерживаемых категорий файлов: `,c.jsx(n.code,{children:`archive`}),`, `,c.jsx(n.code,{children:`audio`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`config`}),`, `,c.jsx(n.code,{children:`database`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`executable`}),`, `,c.jsx(n.code,{children:`folder`}),`, `,c.jsx(n.code,{children:`font`}),`, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`presentation`}),`, `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`table`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`vector`}),`, `,c.jsx(n.code,{children:`video`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsx(n.p,{children:`Перечисление классификационных групп элементов файлов:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`neutral`}),` — общая нейтральная иконка файла по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category`}),` — общая иконка категории файлов (например, изображение или документ).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`standard`}),` — стандартная иконка конкретного формата или расширения (например, PNG, PDF, ZIP).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код типа файла или первичное расширение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — понятное пользователю отображаемое название формата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — список поддерживаемых расширений файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — связанный MIME-тип.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — разрешенная SVG-разметка иконки или URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — категория файла из перечисления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — группа элемента из перечисления.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafilelist`,children:`MediaFileList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`MediaFileItem[]`}),` — массив всех элементов конфигураций файлов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};