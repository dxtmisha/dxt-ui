import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/media/Classes/MediaFile - Управление метаданными и иконками файлов`}),`
`,c.jsx(n.h1,{id:`класс-mediafile`,children:`Класс MediaFile`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`MediaFile`}),` — это легковесная утилита, предназначенная для анализа путей к файлам, URL, имен файлов, кодов типов файлов и объектов `,c.jsx(n.code,{children:`File`}),`. Он определяет SVG-иконки файлов, извлекает расширения и базовые имена, а также классифицирует файлы по категориям (изображения, видео, документы, архивы и т.д.), опираясь на `,c.jsx(n.code,{children:`MediaFiles`}),` и `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Универсальный парсинг файлов`}),` — корректно обрабатывает объекты `,c.jsx(n.code,{children:`File`}),`, полные URL с query-параметрами и хэшем, абсолютные/относительные пути, имена файлов, расширения с точкой (`,c.jsx(n.code,{children:`.png`}),`) и чистые коды типов (`,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`7z`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение SVG-иконок`}),` — сопоставляет расширение с библиотекой из более чем 85 векторных иконок, используя иконку категории или нейтральную иконку по умолчанию при неизвестном формате.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка кастомных иконок`}),` — автоматически использует пользовательские SVG-иконки, зарегистрированные в `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Категоризация и проверки форматов`}),` — мгновенно определяет категорию файла и предоставляет вспомогательные методы (`,c.jsx(n.code,{children:`isImage`}),`, `,c.jsx(n.code,{children:`isVideo`}),`, `,c.jsx(n.code,{children:`isDocument`}),`, `,c.jsx(n.code,{children:`isStandard`}),` и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отсутствие зависимостей runtime`}),` — чистое сопоставление строк и поиск по каталогу, полная изоморфность и безопасность для SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Создайте экземпляр класса, передав объект `,c.jsx(n.code,{children:`File`}),`, ссылку на файл, URL, имя файла или код типа файла с возможностью указания явного MIME-типа:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile } from '@dxtmisha/media'

// Из полного URL
const fileFromUrl = new MediaFile('https://example.com/assets/report.pdf?v=2#page=1')

// Из имени файла
const fileFromName = new MediaFile('archive.tar.gz')

// Из расширения или кода типа
const fileFromCode = new MediaFile('png')

// Из браузерного объекта File
const fileFromInput = new MediaFile(uploadedFile)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`свойства-и-атрибуты`,children:`Свойства и атрибуты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseName: string`}),` — возвращает имя файла без расширения (например, `,c.jsx(n.code,{children:`'archive.tar'`}),` для `,c.jsx(n.code,{children:`'archive.tar.gz'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blob: Blob | undefined`}),` — возвращает исходный объект `,c.jsx(n.code,{children:`Blob`}),` или `,c.jsx(n.code,{children:`File`}),`, если экземпляр был создан на его основе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category: MediaFileCategory | undefined`}),` — возвращает категорию файла из перечисления (например, `,c.jsx(n.code,{children:`'image'`}),`, `,c.jsx(n.code,{children:`'video'`}),`, `,c.jsx(n.code,{children:`'document'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — возвращает нормализованное расширение файла в нижнем регистре без точки (например, `,c.jsx(n.code,{children:`'png'`}),`, `,c.jsx(n.code,{children:`'pdf'`}),`). `,c.jsx(n.strong,{children:`Особенность:`}),` если экземпляр инициализирован плоским кодом категории или нейтрального типа без точки (например, `,c.jsx(n.code,{children:`'archive'`}),` или `,c.jsx(n.code,{children:`'file'`}),`), этот код сохраняется в `,c.jsx(n.code,{children:`extension`}),` для обратной совместимости (для путей без расширения, ссылок вроде `,c.jsx(n.code,{children:`https://example.com/download`}),` или категорийных MIME вроде `,c.jsx(n.code,{children:`audio/*`}),` возвращается пустая строка `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions: string[] | undefined`}),` — возвращает список поддерживаемых расширений, связанных с форматом файла (для стандартных форматов — все зарегистрированные расширения, например `,c.jsx(n.code,{children:`['docx', 'dotx']`}),`; для плоских кодов без точки — `,c.jsx(n.code,{children:`[extension]`}),`; для ссылок и путей без расширения — `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: File | undefined`}),` — возвращает исходный браузерный объект `,c.jsx(n.code,{children:`File`}),`, если экземпляр был создан на его основе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: MediaFileGroup | undefined`}),` — возвращает классификационную группу элемента файла (`,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon: string`}),` — возвращает разрешенную строку SVG-разметки иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: MediaFileItem`}),` — возвращает полный объект метаданных из каталога файлов (при отсутствии совпадений возвращает нейтральный элемент по умолчанию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string | undefined`}),` — возвращает определенный или явно переданный MIME-тип в каноническом нижнем регистре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — возвращает полное имя файла, извлеченное из пути или URL (без query-параметров и хэша, с безопасным декодированием percent-encoded символов URL).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверки-категорий-и-классификации`,children:`Проверки категорий и классификации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isArchive(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл относится к категории архивов (`,c.jsx(n.code,{children:`zip`}),`, `,c.jsx(n.code,{children:`rar`}),`, `,c.jsx(n.code,{children:`7z`}),`, `,c.jsx(n.code,{children:`tar`}),`, `,c.jsx(n.code,{children:`gz`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isAudio(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл относится к категории аудио (`,c.jsx(n.code,{children:`mp3`}),`, `,c.jsx(n.code,{children:`wav`}),`, `,c.jsx(n.code,{children:`flac`}),`, `,c.jsx(n.code,{children:`aac`}),`, `,c.jsx(n.code,{children:`ogg`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isBlobUrl(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если входное значение является Blob URL (`,c.jsx(n.code,{children:`blob:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCategoryGroup(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл представляет собой нейтральную иконку категории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCode(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является исходным кодом или файлом данных (`,c.jsx(n.code,{children:`ts`}),`, `,c.jsx(n.code,{children:`js`}),`, `,c.jsx(n.code,{children:`json`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`css`}),`, `,c.jsx(n.code,{children:`py`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConfig(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является конфигурационным файлом (`,c.jsx(n.code,{children:`ini`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`conf`}),`, `,c.jsx(n.code,{children:`xml`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDatabase(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является файлом базы данных (`,c.jsx(n.code,{children:`sql`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`sqlite`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDataUrl(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если входное значение является Data URL (`,c.jsx(n.code,{children:`data:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является документом (`,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`doc`}),`, `,c.jsx(n.code,{children:`docx`}),`, `,c.jsx(n.code,{children:`odt`}),`, `,c.jsx(n.code,{children:`rtf`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExecutable(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является исполняемым файлом или установщиком (`,c.jsx(n.code,{children:`exe`}),`, `,c.jsx(n.code,{children:`dmg`}),`, `,c.jsx(n.code,{children:`apk`}),`, `,c.jsx(n.code,{children:`app`}),`, `,c.jsx(n.code,{children:`iso`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFolder(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если элемент представляет собой папку или каталог.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFont(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является шрифтом (`,c.jsx(n.code,{children:`ttf`}),`, `,c.jsx(n.code,{children:`otf`}),`, `,c.jsx(n.code,{children:`woff`}),`, `,c.jsx(n.code,{children:`woff2`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isImage(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является растровым изображением (`,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`jpg`}),`, `,c.jsx(n.code,{children:`jpeg`}),`, `,c.jsx(n.code,{children:`gif`}),`, `,c.jsx(n.code,{children:`webp`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNeutral(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл представляет собой базовую нейтральную иконку файла по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPresentation(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является презентацией (`,c.jsx(n.code,{children:`ppt`}),`, `,c.jsx(n.code,{children:`pptx`}),`, `,c.jsx(n.code,{children:`odp`}),`, `,c.jsx(n.code,{children:`presentation`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStandard(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл представляет собой стандартный конкретный формат или расширение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSystem(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является системным или общим файлом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTable(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является таблицей или структурированными данными (`,c.jsx(n.code,{children:`xls`}),`, `,c.jsx(n.code,{children:`xlsx`}),`, `,c.jsx(n.code,{children:`csv`}),`, `,c.jsx(n.code,{children:`ods`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isText(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является простым текстом или markdown (`,c.jsx(n.code,{children:`txt`}),`, `,c.jsx(n.code,{children:`md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isUrl(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если входное значение является удаленным URL с протоколом HTTP или HTTPS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVector(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является векторной графикой (`,c.jsx(n.code,{children:`svg`}),`, `,c.jsx(n.code,{children:`ai`}),`, `,c.jsx(n.code,{children:`eps`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVideo(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если файл является видео (`,c.jsx(n.code,{children:`mp4`}),`, `,c.jsx(n.code,{children:`webm`}),`, `,c.jsx(n.code,{children:`mkv`}),`, `,c.jsx(n.code,{children:`avi`}),`, `,c.jsx(n.code,{children:`mov`}),` и др.).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — сбрасывает все кэшированные вычисления (имя, расширение, MIME-тип, элемент метаданных) и возвращает текущий экземпляр для цепочки вызовов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(n.p,{children:[`Перечисление поддерживаемых категорий файлов: `,c.jsx(n.code,{children:`archive`}),`, `,c.jsx(n.code,{children:`audio`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`config`}),`, `,c.jsx(n.code,{children:`database`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`executable`}),`, `,c.jsx(n.code,{children:`folder`}),`, `,c.jsx(n.code,{children:`font`}),`, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`presentation`}),`, `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`table`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`vector`}),`, `,c.jsx(n.code,{children:`video`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsxs(n.p,{children:[`Перечисление классификационных групп элементов файлов: `,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код типа файла или первичное расширение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — понятное пользователю отображаемое название формата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — список поддерживаемых расширений файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — связанный MIME-тип.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — SVG-разметка иконки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — категория файла из перечисления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — классификационная группа элемента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

const file = new MediaFile('https://domain.com/downloads/invoice.2026.pdf?download=true#top')

console.log(file.name) // 'invoice.2026.pdf'
console.log(file.baseName) // 'invoice.2026'
console.log(file.extension) // 'pdf'
console.log(file.category) // MediaFileCategory.document
console.log(file.isDocument()) // true
console.log(file.isImage()) // false

// SVG-разметка иконки, готовая к рендерингу
const svgString = file.icon
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};