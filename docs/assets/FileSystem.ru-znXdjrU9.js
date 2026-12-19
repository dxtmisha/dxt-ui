import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/config/Classes/FileSystem - Оркестратор путей файловой системы`}),`
`,c.jsx(n.h1,{id:`класс-filesystem`,children:`Класс FileSystem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FileSystem`}),` — это комплексная статическая утилита, предназначенная для оркестрации всех задач, связанных с файловой системой. Он предоставляет кроссплатформенный интерфейс для манипуляций с путями, синхронного ввода-вывода, gzip-сжатия и рекурсивного управления директориями, гарантируя согласованность работы с файлами в различных операционных системах.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация путей`}),` — автоматически разрешает специфичные для ОС разделители путей и объединяет сегменты `,c.jsx(n.code,{children:`string | readonly string[]`}),` в стандартизированные строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивный обход`}),` — предоставляет методы для глубокого обхода структур директорий с поддержкой индексных файлов `,c.jsx(n.code,{children:`index.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронный ввод-вывод и сжатие`}),` — обрабатывает чтение (JSON/текст), запись с автоматическим созданием директорий и gzip/gunzip-сжатие.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Получение метаданных`}),` — извлекает временные метки файлов и `,c.jsx(n.code,{children:`fs.Stats`}),` для логики инвалидации кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасные операции`}),` — включает встроенные проверки существования записей, их типа (файл или директория) и статуса модуля.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь статическим классом, `,c.jsx(n.code,{children:`FileSystem`}),` самоинициализируется и готов к использованию сразу после импорта.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FileSystem } from '@dxtmisha/config'

// Проверка существования конфигурации
if (FileSystem.is('design.config.json')) {
  const config = FileSystem.readFile('design.config.json')
}

// Безопасное объединение путей (поддерживает readonly-кортежи)
const fullPath = FileSystem.joinPath(['src', 'tokens', 'colors.json'] as const)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`filesystempath`,children:c.jsx(n.code,{children:`FileSystemPath`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | readonly string[]`}),` — строка пути или readonly-массив сегментов пути.`]}),`
`,c.jsx(n.h3,{id:`filesystemvaluet--unknown`,children:c.jsx(n.code,{children:`FileSystemValue<T = unknown>`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | Record<string, T> | Buffer`}),` — поддерживаемые типы данных для записи в файл.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-и-система`,children:`Проверка и система`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(path: FileSystemPath): boolean`}),` — синхронно проверяет существование файла или директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(path: FileSystemPath): boolean`}),` — определяет, указывает ли путь на директорию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModule(): boolean`}),` — определяет, подключён ли пакет как внешний модуль из `,c.jsx(n.code,{children:`node_modules`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRoot(): string`}),` — возвращает текущий корневой путь директории (`,c.jsx(n.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stat(path: FileSystemPath): Stats | undefined`}),` — возвращает информацию `,c.jsx(n.code,{children:`fs.Stats`}),` о файле.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTime(path: FileSystemPath): string | undefined`}),` — возвращает время последней модификации в стандартном формате.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUrl(path: FileSystemPath): string`}),` — преобразует путь в абсолютный `,c.jsx(n.code,{children:`file://`}),` URL для динамических ESM-импортов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`работа-с-путями`,children:`Работа с путями`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`joinPath(path: FileSystemPath): string`}),` — объединяет сегменты пути в нормализованную строку пути ОС.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`joinPathByName(path: FileSystemPath, name: string, extension?: string): string`}),` — объединяет путь директории с именем файла в kebab-case и расширением (по умолчанию `,c.jsx(n.code,{children:`'json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFileName(name: string, extension?: string): string`}),` — форматирует имя файла в kebab-case с указанным расширением.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathDir(path: FileSystemPath): string`}),` — возвращает путь к директории, убирая имя файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPathFile(path: FileSystemPath, name: string, extension?: string): string[]`}),` — возвращает массив сегментов пути с отформатированным именем файла в конце.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`splitForDir(path: FileSystemPath): string[]`}),` — разбивает путь директории на массив сегментов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parse(path: FileSystemPath): ParsedPath`}),` — парсит путь на составляющие (`,c.jsx(n.code,{children:`root`}),`, `,c.jsx(n.code,{children:`dir`}),`, `,c.jsx(n.code,{children:`base`}),`, `,c.jsx(n.code,{children:`ext`}),`, `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sep(): string`}),` — возвращает символ разделителя директорий текущей ОС.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toSep(path: string): string`}),` — заменяет разделители `,c.jsx(n.code,{children:`/`}),` на разделитель текущей ОС.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обход-директорий`,children:`Обход директорий`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDir(path: FileSystemPath): string[]`}),` — читает содержимое директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursive(path: FileSystemPath): string[]`}),` — рекурсивно собирает все пути к файлам в директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursiveWithIndex(path: FileSystemPath): string[]`}),` — рекурсивно собирает пути к файлам, останавливаясь на `,c.jsx(n.code,{children:`index.ts`}),` в поддиректориях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirOnlyRecursive(path: FileSystemPath): string[]`}),` — рекурсивно собирает только пути к директориям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirAndFileRecursive(path: FileSystemPath, fullPath?: FileSystemPath, isIndex?: boolean): string[]`}),` — рекурсивно собирает пути к директориям и файлам.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`операции-ввода-вывода-сжатие-и-модификация`,children:`Операции ввода-вывода, сжатие и модификация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile<R>(path: FileSystemPath): R | undefined`}),` — читает и парсит файл (JSON или текст), возвращая `,c.jsx(n.code,{children:`undefined`}),` при отсутствии или ошибке чтения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFileOnly(path: FileSystemPath): string | undefined`}),` — читает сырое текстовое содержимое без преобразования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createDir(path: FileSystemPath): void`}),` — синхронно создаёт недостающие директории по пути.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write<T extends FileSystemValue>(path: FileSystemPath, name: string, value: T, extension?: string): void`}),` — записывает данные в именованный файл, создавая директории и форматируя объекты в JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`writeByPath<T extends FileSystemValue>(path: FileSystemPath, value: T, transform?: boolean): void`}),` — записывает строку, JSON-объект или `,c.jsx(n.code,{children:`Buffer`}),` по указанному пути с нормализацией окончаний строк LF.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`writeGzip(path: FileSystemPath, value: string | Buffer, level?: number): void`}),` — сжимает данные с помощью gzip и записывает на диск.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copy(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — копирует файл из `,c.jsx(n.code,{children:`pathsSrc`}),` в `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`copyGunzip(path: FileSystemPath, pathsSrc: FileSystemPath): void`}),` — распаковывает gzip-файл из `,c.jsx(n.code,{children:`pathsSrc`}),` и записывает в `,c.jsx(n.code,{children:`path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeDir(path: FileSystemPath): void`}),` — рекурсивно удаляет директорию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeFile(path: FileSystemPath): void`}),` — удаляет файл, если он существует.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rename(path: FileSystemPath, newPath: FileSystemPath): void`}),` — переименовывает или перемещает файл или директорию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`chmod(path: FileSystemPath, mode?: string | number): void`}),` — изменяет права доступа к файлу (по умолчанию `,c.jsx(n.code,{children:`0o755`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};