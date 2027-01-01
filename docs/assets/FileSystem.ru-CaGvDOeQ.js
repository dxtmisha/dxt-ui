import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/config/Classes/FileSystem - Оркестратор путей файловой системы`}),`
`,c.jsx(t.h1,{id:`класс-filesystem`,children:`Класс FileSystem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FileSystem`}),` — это комплексная статическая утилита, предназначенная для оркестрации всех задач, связанных с файловой системой. Он предоставляет кроссплатформенный интерфейс для манипуляций с путями, синхронного ввода-вывода, gzip-сжатия и рекурсивного управления директориями, гарантируя согласованность работы с файлами в различных операционных системах.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация путей`}),` — автоматически разрешает специфичные для ОС разделители путей и объединяет сегменты `,c.jsx(t.code,{children:`string | readonly string[]`}),` в стандартизированные строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивный обход`}),` — предоставляет методы для глубокого обхода структур директорий с поддержкой индексных файлов `,c.jsx(t.code,{children:`index.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронный ввод-вывод и сжатие`}),` — обрабатывает чтение (JSON/текст), запись с автоматическим созданием директорий и gzip/gunzip-сжатие.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Получение метаданных`}),` — извлекает временные метки файлов и `,c.jsx(t.code,{children:`fs.Stats`}),` для логики инвалидации кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасные операции`}),` — включает встроенные проверки существования записей, их типа (файл или директория) и статуса модуля.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь статическим классом, `,c.jsx(t.code,{children:`FileSystem`}),` самоинициализируется и готов к использованию сразу после импорта.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FileSystem } from '@dxtmisha/config'

// Проверка существования конфигурации
if (FileSystem.is('design.config.json')) {
  const config = FileSystem.readFile('design.config.json')
}

// Безопасное объединение путей (поддерживает readonly-кортежи)
const fullPath = FileSystem.joinPath(['src', 'tokens', 'colors.json'] as const)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`filesystempath`,children:c.jsx(t.code,{children:`FileSystemPath`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | readonly string[]`}),` — строка пути или readonly-массив сегментов пути.`]}),`
`,c.jsx(t.h3,{id:`filesystemvaluet--unknown`,children:c.jsx(t.code,{children:`FileSystemValue<T = unknown>`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | Record<string, T> | Buffer`}),` — поддерживаемые типы данных для записи в файл.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка-и-система`,children:`Проверка и система`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(path: FileSystemPath): boolean`}),` — синхронно проверяет существование файла или директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(path: FileSystemPath): boolean`}),` — определяет, указывает ли путь на директорию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModule(): boolean`}),` — определяет, подключён ли пакет как внешний модуль из `,c.jsx(t.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRoot(): string`}),` — возвращает текущий корневой путь директории (`,c.jsx(t.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stat(path: FileSystemPath): Stats | undefined`}),` — возвращает информацию `,c.jsx(t.code,{children:`fs.Stats`}),` о файле.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTime(path: FileSystemPath): string | undefined`}),` — возвращает время последней модификации в стандартном формате.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUrl(path: FileSystemPath): string`}),` — преобразует путь в абсолютный `,c.jsx(t.code,{children:`file://`}),` URL для динамических ESM-импортов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`работа-с-путями`,children:`Работа с путями`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`joinPath(path: FileSystemPath): string`}),` — объединяет сегменты пути в нормализованную строку пути ОС.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`joinPathByName(path: FileSystemPath, name: string, extension?: string): string`}),` — объединяет путь директории с именем файла в kebab-case и расширением (по умолчанию `,c.jsx(t.code,{children:`'json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFileName(name: string, extension?: string): string`}),` — форматирует имя файла в kebab-case с указанным расширением.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathDir(path: FileSystemPath): string`}),` — возвращает путь к директории, убирая имя файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathFile(path: FileSystemPath, name: string, extension?: string): string[]`}),` — возвращает массив сегментов пути с отформатированным именем файла в конце.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`splitForDir(path: FileSystemPath): string[]`}),` — разбивает путь директории на массив сегментов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parse(path: FileSystemPath): ParsedPath`}),` — парсит путь на составляющие (`,c.jsx(t.code,{children:`root`}),`, `,c.jsx(t.code,{children:`dir`}),`, `,c.jsx(t.code,{children:`base`}),`, `,c.jsx(t.code,{children:`ext`}),`, `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sep(): string`}),` — возвращает символ разделителя директорий текущей ОС.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toSep(path: string): string`}),` — заменяет разделители `,c.jsx(t.code,{children:`/`}),` на разделитель текущей ОС.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обход-директорий`,children:`Обход директорий`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDir(path: FileSystemPath): string[]`}),` — читает содержимое директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursive(path: FileSystemPath): string[]`}),` — рекурсивно собирает все пути к файлам в директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursiveWithIndex(path: FileSystemPath): string[]`}),` — рекурсивно собирает пути к файлам, останавливаясь на `,c.jsx(t.code,{children:`index.ts`}),` в поддиректориях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirOnlyRecursive(path: FileSystemPath): string[]`}),` — рекурсивно собирает только пути к директориям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[]`}),` — рекурсивно собирает пути к директориям и файлам.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`операции-ввода-вывода-сжатие-и-модификация`,children:`Операции ввода-вывода, сжатие и модификация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile<R>(path: FileSystemPath): R | undefined`}),` — читает и парсит файл (JSON или текст), возвращая `,c.jsx(t.code,{children:`undefined`}),` при отсутствии или ошибке чтения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFileOnly(path: FileSystemPath): string | undefined`}),` — читает сырое текстовое содержимое без преобразования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createDir(path: FileSystemPath): void`}),` — синхронно создаёт недостающие директории по пути.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void`}),` — записывает данные в именованный файл, создавая директории и форматируя объекты в JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void`}),` — записывает строку, JSON-объект или `,c.jsx(t.code,{children:`Buffer`}),` по указанному пути с нормализацией окончаний строк LF.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void`}),` — сжимает данные с помощью gzip и записывает на диск.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copy(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — копирует файл из `,c.jsx(t.code,{children:`pathsSrc`}),` в `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — распаковывает gzip-файл из `,c.jsx(t.code,{children:`pathsSrc`}),` и записывает в `,c.jsx(t.code,{children:`path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeDir(path: FileSystemPath): void`}),` — рекурсивно удаляет директорию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeFile(path: FileSystemPath): void`}),` — удаляет файл, если он существует.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rename(path: FileSystemPath, newPath: FileSystemPath): void`}),` — переименовывает или перемещает файл или директорию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`chmod(path: FileSystemPath, mode?: string | number): void`}),` — изменяет права доступа к файлу (по умолчанию `,c.jsx(t.code,{children:`0o755`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};