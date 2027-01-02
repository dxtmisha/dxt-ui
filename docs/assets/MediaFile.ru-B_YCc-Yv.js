import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/media/Classes/MediaFile - Управление метаданными и иконками файлов`}),`
`,c.jsx(t.h1,{id:`класс-mediafile`,children:`Класс MediaFile`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`MediaFile`}),` — это легковесная утилита, предназначенная для анализа путей к файлам, URL, имен файлов, кодов типов файлов и объектов `,c.jsx(t.code,{children:`File`}),`. Он определяет SVG-иконки файлов, извлекает расширения и базовые имена, а также классифицирует файлы по категориям (изображения, видео, документы, архивы и т.д.), опираясь на `,c.jsx(t.code,{children:`MediaFiles`}),` и `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Универсальный парсинг файлов`}),` — корректно обрабатывает объекты `,c.jsx(t.code,{children:`File`}),`, полные URL с query-параметрами и хэшем, абсолютные/относительные пути, имена файлов, расширения с точкой (`,c.jsx(t.code,{children:`.png`}),`) и чистые коды типов (`,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`7z`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение SVG-иконок`}),` — сопоставляет расширение с библиотекой из более чем 85 векторных иконок, используя иконку категории или нейтральную иконку по умолчанию при неизвестном формате.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка кастомных иконок`}),` — автоматически использует пользовательские SVG-иконки, зарегистрированные в `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Категоризация и проверки форматов`}),` — мгновенно определяет категорию файла и предоставляет вспомогательные методы (`,c.jsx(t.code,{children:`isImage`}),`, `,c.jsx(t.code,{children:`isVideo`}),`, `,c.jsx(t.code,{children:`isDocument`}),`, `,c.jsx(t.code,{children:`isStandard`}),` и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отсутствие зависимостей runtime`}),` — чистое сопоставление строк и поиск по каталогу, полная изоморфность и безопасность для SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Создайте экземпляр класса, передав объект `,c.jsx(t.code,{children:`File`}),`, ссылку на файл, URL, имя файла или код типа файла с возможностью указания явного MIME-типа:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile } from '@dxtmisha/media'

// Из полного URL
const fileFromUrl = new MediaFile('https://example.com/assets/report.pdf?v=2#page=1')

// Из имени файла
const fileFromName = new MediaFile('archive.tar.gz')

// Из расширения или кода типа
const fileFromCode = new MediaFile('png')

// Из браузерного объекта File
const fileFromInput = new MediaFile(uploadedFile)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`свойства-и-атрибуты`,children:`Свойства и атрибуты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseName: string`}),` — возвращает имя файла без расширения (например, `,c.jsx(t.code,{children:`'archive.tar'`}),` для `,c.jsx(t.code,{children:`'archive.tar.gz'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blob: Blob | undefined`}),` — возвращает исходный объект `,c.jsx(t.code,{children:`Blob`}),` или `,c.jsx(t.code,{children:`File`}),`, если экземпляр был создан на его основе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category: MediaFileCategory | undefined`}),` — возвращает категорию файла из перечисления (например, `,c.jsx(t.code,{children:`'image'`}),`, `,c.jsx(t.code,{children:`'video'`}),`, `,c.jsx(t.code,{children:`'document'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — возвращает нормализованное расширение файла в нижнем регистре без точки (например, `,c.jsx(t.code,{children:`'png'`}),`, `,c.jsx(t.code,{children:`'pdf'`}),`). `,c.jsx(t.strong,{children:`Особенность:`}),` если экземпляр инициализирован плоским кодом категории или нейтрального типа без точки (например, `,c.jsx(t.code,{children:`'archive'`}),` или `,c.jsx(t.code,{children:`'file'`}),`), этот код сохраняется в `,c.jsx(t.code,{children:`extension`}),` для обратной совместимости (для путей без расширения, ссылок вроде `,c.jsx(t.code,{children:`https://example.com/download`}),` или категорийных MIME вроде `,c.jsx(t.code,{children:`audio/*`}),` возвращается пустая строка `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions: string[] | undefined`}),` — возвращает список поддерживаемых расширений, связанных с форматом файла (для стандартных форматов — все зарегистрированные расширения, например `,c.jsx(t.code,{children:`['docx', 'dotx']`}),`; для плоских кодов без точки — `,c.jsx(t.code,{children:`[extension]`}),`; для ссылок и путей без расширения — `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: File | undefined`}),` — возвращает исходный браузерный объект `,c.jsx(t.code,{children:`File`}),`, если экземпляр был создан на его основе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: MediaFileGroup | undefined`}),` — возвращает классификационную группу элемента файла (`,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon: string`}),` — возвращает разрешенную строку SVG-разметки иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: MediaFileItem`}),` — возвращает полный объект метаданных из каталога файлов (при отсутствии совпадений возвращает нейтральный элемент по умолчанию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string | undefined`}),` — возвращает определенный или явно переданный MIME-тип в каноническом нижнем регистре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — возвращает полное имя файла, извлеченное из пути или URL (без query-параметров и хэша, с безопасным декодированием percent-encoded символов URL).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверки-категорий-и-классификации`,children:`Проверки категорий и классификации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isArchive(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл относится к категории архивов (`,c.jsx(t.code,{children:`zip`}),`, `,c.jsx(t.code,{children:`rar`}),`, `,c.jsx(t.code,{children:`7z`}),`, `,c.jsx(t.code,{children:`tar`}),`, `,c.jsx(t.code,{children:`gz`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isAudio(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл относится к категории аудио (`,c.jsx(t.code,{children:`mp3`}),`, `,c.jsx(t.code,{children:`wav`}),`, `,c.jsx(t.code,{children:`flac`}),`, `,c.jsx(t.code,{children:`aac`}),`, `,c.jsx(t.code,{children:`ogg`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isBlobUrl(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если входное значение является Blob URL (`,c.jsx(t.code,{children:`blob:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCategoryGroup(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл представляет собой нейтральную иконку категории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCode(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является исходным кодом или файлом данных (`,c.jsx(t.code,{children:`ts`}),`, `,c.jsx(t.code,{children:`js`}),`, `,c.jsx(t.code,{children:`json`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`css`}),`, `,c.jsx(t.code,{children:`py`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConfig(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является конфигурационным файлом (`,c.jsx(t.code,{children:`ini`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`conf`}),`, `,c.jsx(t.code,{children:`xml`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDatabase(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является файлом базы данных (`,c.jsx(t.code,{children:`sql`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`sqlite`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDataUrl(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если входное значение является Data URL (`,c.jsx(t.code,{children:`data:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является документом (`,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`doc`}),`, `,c.jsx(t.code,{children:`docx`}),`, `,c.jsx(t.code,{children:`odt`}),`, `,c.jsx(t.code,{children:`rtf`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExecutable(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является исполняемым файлом или установщиком (`,c.jsx(t.code,{children:`exe`}),`, `,c.jsx(t.code,{children:`dmg`}),`, `,c.jsx(t.code,{children:`apk`}),`, `,c.jsx(t.code,{children:`app`}),`, `,c.jsx(t.code,{children:`iso`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFolder(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если элемент представляет собой папку или каталог.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFont(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является шрифтом (`,c.jsx(t.code,{children:`ttf`}),`, `,c.jsx(t.code,{children:`otf`}),`, `,c.jsx(t.code,{children:`woff`}),`, `,c.jsx(t.code,{children:`woff2`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isImage(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является растровым изображением (`,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`jpg`}),`, `,c.jsx(t.code,{children:`jpeg`}),`, `,c.jsx(t.code,{children:`gif`}),`, `,c.jsx(t.code,{children:`webp`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNeutral(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл представляет собой базовую нейтральную иконку файла по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPresentation(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является презентацией (`,c.jsx(t.code,{children:`ppt`}),`, `,c.jsx(t.code,{children:`pptx`}),`, `,c.jsx(t.code,{children:`odp`}),`, `,c.jsx(t.code,{children:`presentation`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStandard(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл представляет собой стандартный конкретный формат или расширение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSystem(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является системным или общим файлом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTable(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является таблицей или структурированными данными (`,c.jsx(t.code,{children:`xls`}),`, `,c.jsx(t.code,{children:`xlsx`}),`, `,c.jsx(t.code,{children:`csv`}),`, `,c.jsx(t.code,{children:`ods`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isText(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является простым текстом или markdown (`,c.jsx(t.code,{children:`txt`}),`, `,c.jsx(t.code,{children:`md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isUrl(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если входное значение является удаленным URL с протоколом HTTP или HTTPS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVector(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является векторной графикой (`,c.jsx(t.code,{children:`svg`}),`, `,c.jsx(t.code,{children:`ai`}),`, `,c.jsx(t.code,{children:`eps`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVideo(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если файл является видео (`,c.jsx(t.code,{children:`mp4`}),`, `,c.jsx(t.code,{children:`webm`}),`, `,c.jsx(t.code,{children:`mkv`}),`, `,c.jsx(t.code,{children:`avi`}),`, `,c.jsx(t.code,{children:`mov`}),` и др.).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — сбрасывает все кэшированные вычисления (имя, расширение, MIME-тип, элемент метаданных) и возвращает текущий экземпляр для цепочки вызовов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(t.p,{children:[`Перечисление поддерживаемых категорий файлов: `,c.jsx(t.code,{children:`archive`}),`, `,c.jsx(t.code,{children:`audio`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`config`}),`, `,c.jsx(t.code,{children:`database`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`executable`}),`, `,c.jsx(t.code,{children:`folder`}),`, `,c.jsx(t.code,{children:`font`}),`, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`presentation`}),`, `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`table`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`vector`}),`, `,c.jsx(t.code,{children:`video`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsxs(t.p,{children:[`Перечисление классификационных групп элементов файлов: `,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — уникальный код типа файла или первичное расширение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — понятное пользователю отображаемое название формата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — список поддерживаемых расширений файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — связанный MIME-тип.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — SVG-разметка иконки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — категория файла из перечисления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — классификационная группа элемента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

const file = new MediaFile('https://domain.com/downloads/invoice.2026.pdf?download=true#top')

console.log(file.name) // 'invoice.2026.pdf'
console.log(file.baseName) // 'invoice.2026'
console.log(file.extension) // 'pdf'
console.log(file.category) // MediaFileCategory.document
console.log(file.isDocument()) // true
console.log(file.isImage()) // false

// SVG-разметка иконки, готовая к рендерингу
const svgString = file.icon
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};