import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesFile - Оркестратор путей файловой системы`}),`
`,c.jsx(n.h1,{id:`класс-propertiesfile`,children:`Класс PropertiesFile`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesFile`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesFile`}),` — это комплексная статическая утилита, предназначенная для оркестрации всех задач, связанных с файловой системой, в инструментарии дизайн-системы. Он предоставляет кроссплатформенный интерфейс для манипуляций с путями, синхронного ввода-вывода и рекурсивного управления директориями, гарантируя согласованность поиска файлов и сохранения данных в различных операционных системах и средах разработки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация путей`}),` — автоматически разрешает специфичные для ОС разделители путей и объединяет сегменты в стандартизированные строки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивный обход`}),` — предоставляет специализированные методы для глубокого исследования структур директорий с дополнительной индексацией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронный ввод-вывод`}),` — обрабатывает чтение (JSON/текст) и запись файлов с автоматическим созданием необходимых директорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Получение метаданных`}),` — извлекает временные метки файлов и статистические данные для логики аннулирования кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасные операции`}),` — включает встроенные проверки существования записей, их типа (файл или директория) и статуса модуля.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Являясь статическим классом, `,c.jsx(n.code,{children:`PropertiesFile`}),` самоинициализируется и готов к использованию сразу после импорта.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Проверка существования конфигурации
if (PropertiesFile.is('design-ui.json')) {
  const config = PropertiesFile.readFile('design-ui.json')
}

// Безопасное объединение путей
const fullPath = PropertiesFile.joinPath(['src', 'tokens', 'colors.json'])
`})}),`
`,c.jsx(n.h2,{id:`методы-проверки`,children:`Методы проверки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(path): boolean`}),` — синхронно проверяет существование файла или директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDir(path): boolean`}),` — определяет, указывает ли путь на директорию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isModule(): boolean`}),` — определяет, подключен ли текущий пакет как внешний модуль.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`дополнительные-системные-методы`,children:`Дополнительные системные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — ищет корневой каталог монорепозитория.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`splitForDir(path: PropertiesFilePath): string[]`}),` — разделяет путь на сегменты директорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parse(path: PropertiesFilePath): ParsedPath`}),` — парсит путь на компоненты (root, dir, base, ext, name).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stat(path: PropertiesFilePath): Stats | undefined`}),` — возвращает информацию fs.Stats о файле.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTime(path: PropertiesFilePath): string | undefined`}),` — возвращает время последней модификации в формате ISO.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirRecursiveWithIndex(path: PropertiesFilePath): string[]`}),` — рекурсивно считывает директорию с включением индексных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirOnlyRecursive(path: PropertiesFilePath): string[]`}),` — рекурсивно возвращает только список директорий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readDirAndFileRecursive(path: PropertiesFilePath, fullPath?: PropertiesFilePath, isIndex?: boolean): string[]`}),` — рекурсивно считывает директории и файлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rename(path: PropertiesFilePath, newPath: PropertiesFilePath): void`}),` — переименовывает или перемещает файл/папку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`chmod(path: PropertiesFilePath, mode?: string | number): void`}),` — устанавливает права доступа (permissions) для файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUrl(path: PropertiesFilePath): string`}),` — преобразует путь в абсолютный file URL для динамических ESM-импортов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы-работы-с-путями`,children:`Методы работы с путями`}),`
`,c.jsx(n.h3,{id:`joinpath`,children:c.jsx(n.code,{children:`joinPath`})}),`
`,c.jsx(n.p,{children:`Объединяет несколько сегментов пути в одну нормализованную строку пути, используя разделитель текущей ОС.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — массив сегментов или строка пути.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const path = PropertiesFile.joinPath(['src', 'styles', 'main.css'])
// Возвращает: "src/styles/main.css" (на Mac/Linux) или "src\\styles\\main.css" (на Windows)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — объединенный и нормализованный путь.`]}),`
`,c.jsx(n.h3,{id:`joinpathbyname`,children:c.jsx(n.code,{children:`joinPathByName`})}),`
`,c.jsx(n.p,{children:`Формирует полный путь к файлу, объединяя путь к директории, имя файла и расширение.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — расширение файла (по умолчанию `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const filePath = PropertiesFile.joinPathByName('data', 'user-profile', 'json')
// Возвращает: "data/user-profile.json"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getpathdir`,children:c.jsx(n.code,{children:`getPathDir`})}),`
`,c.jsx(n.p,{children:`Извлекает путь к директории из полного пути. Если передан путь к директории, возвращает его без изменений.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к файлу или директории.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dirOnly = PropertiesFile.getPathDir('src/classes/App.ts')
// Возвращает: "src/classes"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getpathfile`,children:c.jsx(n.code,{children:`getPathFile`})}),`
`,c.jsx(n.p,{children:`Формирует массив сегментов пути к файлу.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — базовый путь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — расширение (по умолчанию `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const segments = PropertiesFile.getPathFile('dist', 'manifest')
// Возвращает: ["dist", "manifest.json"]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`})]}),`
`,c.jsx(n.h3,{id:`getroot`,children:c.jsx(n.code,{children:`getRoot`})}),`
`,c.jsxs(n.p,{children:[`Возвращает текущий корневой путь проекта (`,c.jsx(n.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const root = PropertiesFile.getRoot()
// Возвращает: "/Users/user/project"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`getfilename`,children:c.jsx(n.code,{children:`getFileName`})}),`
`,c.jsx(n.p,{children:`Преобразует имя в kebab-case и добавляет расширение.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — расширение (по умолчанию `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const name = PropertiesFile.getFileName('UserProfile', 'ts')
// Возвращает: "user-profile.ts"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h3,{id:`sep`,children:c.jsx(n.code,{children:`sep`})}),`
`,c.jsxs(n.p,{children:[`Возвращает системный разделитель путей (`,c.jsx(n.code,{children:`/`}),` или `,c.jsx(n.code,{children:`\\`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const s = PropertiesFile.sep()
// Возвращает: "/"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]}),`
`,c.jsx(n.h2,{id:`методы-чтения`,children:`Методы чтения`}),`
`,c.jsx(n.h3,{id:`readfile`,children:c.jsx(n.code,{children:`readFile`})}),`
`,c.jsx(n.p,{children:`Синхронно читает и автоматически парсит содержимое файла. Если файл является JSON, возвращает объект, иначе — строку.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к файлу.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = PropertiesFile.readFile<{ name: string }>('config.json')
// Возвращает: { name: "DXT" } (объект)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`R | undefined`}),` — спарсенные данные или `,c.jsx(n.code,{children:`undefined`}),`, если файл не найден.`]}),`
`,c.jsx(n.h3,{id:`readfileonly`,children:c.jsx(n.code,{children:`readFileOnly`})}),`
`,c.jsx(n.p,{children:`Читает содержимое файла как строку без преобразования.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к файлу.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = PropertiesFile.readFileOnly('README.md')
// Возвращает: "# Project Title..." (строка)
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.h3,{id:`readdir`,children:c.jsx(n.code,{children:`readDir`})}),`
`,c.jsx(n.p,{children:`Читает содержимое директории (список имен элементов).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = PropertiesFile.readDir('src')
// Возвращает: ["index.ts", "classes", "types"]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`})]}),`
`,c.jsx(n.h3,{id:`readdirrecursive`,children:c.jsx(n.code,{children:`readDirRecursive`})}),`
`,c.jsx(n.p,{children:`Рекурсивно читает все файлы в директории и её поддиректориях.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const allFiles = PropertiesFile.readDirRecursive('src')
// Возвращает: ["index.ts", "classes/App.ts", "classes/DB.ts", ...]
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — список путей ко всем найденным файлам.`]}),`
`,c.jsx(n.h2,{id:`методы-модификации`,children:`Методы модификации`}),`
`,c.jsx(n.h3,{id:`write`,children:c.jsx(n.code,{children:`write`})}),`
`,c.jsx(n.p,{children:`Записывает данные в файл, автоматически создавая необходимые директории.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — имя файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — данные для записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — расширение (по умолчанию `,c.jsx(n.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.write('dist/cache', 'data', { id: 1 })
// Создает dist/cache/data.json с JSON содержимым
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`writebypath`,children:c.jsx(n.code,{children:`writeByPath`})}),`
`,c.jsx(n.p,{children:`Записывает данные по точному пути.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — полный путь к файлу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transform: boolean`}),` — нужно ли преобразовывать объект в JSON (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.writeByPath('logs/error.log', 'Critical error', false)
// Пишет строку в файл без JSON-трансформации
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`createdir`,children:c.jsx(n.code,{children:`createDir`})}),`
`,c.jsx(n.p,{children:`Рекурсивно создает директорию, если она не существует.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь для создания.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.createDir('storage/images/2024')
// Создает всю цепочку папок
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`copy`,children:c.jsx(n.code,{children:`copy`})}),`
`,c.jsx(n.p,{children:`Копирует файл из одного места в другое.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — целевой путь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathsSrc: PropertiesFilePath`}),` — исходный путь.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.copy('backup/config.json', 'config.json')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`removefile`,children:c.jsx(n.code,{children:`removeFile`})}),`
`,c.jsx(n.p,{children:`Удаляет указанный файл.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к файлу.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.removeFile('temp.tmp')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`removedir`,children:c.jsx(n.code,{children:`removeDir`})}),`
`,c.jsx(n.p,{children:`Рекурсивно удаляет директорию со всем содержимым.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`PropertiesFile.removeDir('dist/old-version')
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-синхронизации-путей-и-ввода-вывода`,children:`Поток синхронизации путей и ввода-вывода`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesFile`}),` выступает в качестве низкоуровневого слоя синхронизации для всей библиотеки:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация путей`}),`: Каждый метод внутренне вызывает `,c.jsx(n.code,{children:`joinPath`}),` и `,c.jsx(n.code,{children:`toSep`}),`, которые преобразуют все входящие косые черты в специфичный для ОС разделитель (например, `,c.jsx(n.code,{children:`\\`}),` в Windows).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Атомарная запись`}),`: При вызове `,c.jsx(n.code,{children:`write()`}),` класс сначала определяет целевую директорию и выполняет `,c.jsx(n.code,{children:`createDir()`}),`, который рекурсивно создает любые недостающие папки перед записью содержимого через `,c.jsx(n.code,{children:`fs.writeFileSync`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивный контекст`}),`: Специализированные рекурсивные методы (`,c.jsx(n.code,{children:`readDirRecursive`}),` и др.) позволяют движкам документации и токенов обнаруживать каждый файл в дереве компонентов без ручного управления глубиной или лимитами рекурсии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение корня`}),`: Класс поддерживает внутреннее свойство `,c.jsx(n.code,{children:`root`}),` (на основе `,c.jsx(n.code,{children:`process.cwd()`}),`), чтобы сегменты относительных путей всегда разрешались относительно базовой директории проекта.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};