import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesFile - Оркестратор путей файловой системы`}),`
`,c.jsx(t.h1,{id:`класс-propertiesfile`,children:`Класс PropertiesFile`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesFile`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesFile`}),` — это комплексная статическая утилита, предназначенная для оркестрации всех задач, связанных с файловой системой, в инструментарии дизайн-системы. Он предоставляет кроссплатформенный интерфейс для манипуляций с путями, синхронного ввода-вывода и рекурсивного управления директориями, гарантируя согласованность поиска файлов и сохранения данных в различных операционных системах и средах разработки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация путей`}),` — автоматически разрешает специфичные для ОС разделители путей и объединяет сегменты в стандартизированные строки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивный обход`}),` — предоставляет специализированные методы для глубокого исследования структур директорий с дополнительной индексацией.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронный ввод-вывод`}),` — обрабатывает чтение (JSON/текст) и запись файлов с автоматическим созданием необходимых директорий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Получение метаданных`}),` — извлекает временные метки файлов и статистические данные для логики аннулирования кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасные операции`}),` — включает встроенные проверки существования записей, их типа (файл или директория) и статуса модуля.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь статическим классом, `,c.jsx(t.code,{children:`PropertiesFile`}),` самоинициализируется и готов к использованию сразу после импорта.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Проверка существования конфигурации
if (PropertiesFile.is('design-ui.json')) {
  const config = PropertiesFile.readFile('design-ui.json')
}

// Безопасное объединение путей
const fullPath = PropertiesFile.joinPath(['src', 'tokens', 'colors.json'])
`})}),`
`,c.jsx(t.h2,{id:`методы-проверки`,children:`Методы проверки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(path): boolean`}),` — синхронно проверяет существование файла или директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDir(path): boolean`}),` — определяет, указывает ли путь на директорию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isModule(): boolean`}),` — определяет, подключен ли текущий пакет как внешний модуль.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`дополнительные-системные-методы`,children:`Дополнительные системные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRootProject(rootProject?: string, maxDepth?: number): string | undefined`}),` — ищет корневой каталог монорепозитория.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`splitForDir(path: PropertiesFilePath): string[]`}),` — разделяет путь на сегменты директорий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parse(path: PropertiesFilePath): ParsedPath`}),` — парсит путь на компоненты (root, dir, base, ext, name).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stat(path: PropertiesFilePath): Stats | undefined`}),` — возвращает информацию fs.Stats о файле.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTime(path: PropertiesFilePath): string | undefined`}),` — возвращает время последней модификации в формате ISO.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirRecursiveWithIndex(path: PropertiesFilePath): string[]`}),` — рекурсивно считывает директорию с включением индексных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirOnlyRecursive(path: PropertiesFilePath): string[]`}),` — рекурсивно возвращает только список директорий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readDirAndFileRecursive(path: PropertiesFilePath, fullPath?: PropertiesFilePath, isIndex?: boolean): string[]`}),` — рекурсивно считывает директории и файлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rename(path: PropertiesFilePath, newPath: PropertiesFilePath): void`}),` — переименовывает или перемещает файл/папку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`chmod(path: PropertiesFilePath, mode?: string | number): void`}),` — устанавливает права доступа (permissions) для файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUrl(path: PropertiesFilePath): string`}),` — преобразует путь в абсолютный file URL для динамических ESM-импортов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы-работы-с-путями`,children:`Методы работы с путями`}),`
`,c.jsx(t.h3,{id:`joinpath`,children:c.jsx(t.code,{children:`joinPath`})}),`
`,c.jsx(t.p,{children:`Объединяет несколько сегментов пути в одну нормализованную строку пути, используя разделитель текущей ОС.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — массив сегментов или строка пути.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const path = PropertiesFile.joinPath(['src', 'styles', 'main.css'])
// Возвращает: "src/styles/main.css" (на Mac/Linux) или "src\\styles\\main.css" (на Windows)
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — объединенный и нормализованный путь.`]}),`
`,c.jsx(t.h3,{id:`joinpathbyname`,children:c.jsx(t.code,{children:`joinPathByName`})}),`
`,c.jsx(t.p,{children:`Формирует полный путь к файлу, объединяя путь к директории, имя файла и расширение.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — расширение файла (по умолчанию `,c.jsx(t.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const filePath = PropertiesFile.joinPathByName('data', 'user-profile', 'json')
// Возвращает: "data/user-profile.json"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`getpathdir`,children:c.jsx(t.code,{children:`getPathDir`})}),`
`,c.jsx(t.p,{children:`Извлекает путь к директории из полного пути. Если передан путь к директории, возвращает его без изменений.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к файлу или директории.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dirOnly = PropertiesFile.getPathDir('src/classes/App.ts')
// Возвращает: "src/classes"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`getpathfile`,children:c.jsx(t.code,{children:`getPathFile`})}),`
`,c.jsx(t.p,{children:`Формирует массив сегментов пути к файлу.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — базовый путь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — расширение (по умолчанию `,c.jsx(t.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const segments = PropertiesFile.getPathFile('dist', 'manifest')
// Возвращает: ["dist", "manifest.json"]
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`})]}),`
`,c.jsx(t.h3,{id:`getroot`,children:c.jsx(t.code,{children:`getRoot`})}),`
`,c.jsxs(t.p,{children:[`Возвращает текущий корневой путь проекта (`,c.jsx(t.code,{children:`process.cwd()`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const root = PropertiesFile.getRoot()
// Возвращает: "/Users/user/project"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`getfilename`,children:c.jsx(t.code,{children:`getFileName`})}),`
`,c.jsx(t.p,{children:`Преобразует имя в kebab-case и добавляет расширение.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — расширение (по умолчанию `,c.jsx(t.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const name = PropertiesFile.getFileName('UserProfile', 'ts')
// Возвращает: "user-profile.ts"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h3,{id:`sep`,children:c.jsx(t.code,{children:`sep`})}),`
`,c.jsxs(t.p,{children:[`Возвращает системный разделитель путей (`,c.jsx(t.code,{children:`/`}),` или `,c.jsx(t.code,{children:`\\`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const s = PropertiesFile.sep()
// Возвращает: "/"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]}),`
`,c.jsx(t.h2,{id:`методы-чтения`,children:`Методы чтения`}),`
`,c.jsx(t.h3,{id:`readfile`,children:c.jsx(t.code,{children:`readFile`})}),`
`,c.jsx(t.p,{children:`Синхронно читает и автоматически парсит содержимое файла. Если файл является JSON, возвращает объект, иначе — строку.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к файлу.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = PropertiesFile.readFile<{ name: string }>('config.json')
// Возвращает: { name: "DXT" } (объект)
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`R | undefined`}),` — спарсенные данные или `,c.jsx(t.code,{children:`undefined`}),`, если файл не найден.`]}),`
`,c.jsx(t.h3,{id:`readfileonly`,children:c.jsx(t.code,{children:`readFileOnly`})}),`
`,c.jsx(t.p,{children:`Читает содержимое файла как строку без преобразования.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к файлу.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = PropertiesFile.readFileOnly('README.md')
// Возвращает: "# Project Title..." (строка)
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`})]}),`
`,c.jsx(t.h3,{id:`readdir`,children:c.jsx(t.code,{children:`readDir`})}),`
`,c.jsx(t.p,{children:`Читает содержимое директории (список имен элементов).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const items = PropertiesFile.readDir('src')
// Возвращает: ["index.ts", "classes", "types"]
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`})]}),`
`,c.jsx(t.h3,{id:`readdirrecursive`,children:c.jsx(t.code,{children:`readDirRecursive`})}),`
`,c.jsx(t.p,{children:`Рекурсивно читает все файлы в директории и её поддиректориях.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const allFiles = PropertiesFile.readDirRecursive('src')
// Возвращает: ["index.ts", "classes/App.ts", "classes/DB.ts", ...]
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — список путей ко всем найденным файлам.`]}),`
`,c.jsx(t.h2,{id:`методы-модификации`,children:`Методы модификации`}),`
`,c.jsx(t.h3,{id:`write`,children:c.jsx(t.code,{children:`write`})}),`
`,c.jsx(t.p,{children:`Записывает данные в файл, автоматически создавая необходимые директории.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — имя файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — данные для записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — расширение (по умолчанию `,c.jsx(t.code,{children:`json`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`PropertiesFile.write('dist/cache', 'data', { id: 1 })
// Создает dist/cache/data.json с JSON содержимым
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`writebypath`,children:c.jsx(t.code,{children:`writeByPath`})}),`
`,c.jsx(t.p,{children:`Записывает данные по точному пути.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — полный путь к файлу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — данные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transform: boolean`}),` — нужно ли преобразовывать объект в JSON (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`PropertiesFile.writeByPath('logs/error.log', 'Critical error', false)
// Пишет строку в файл без JSON-трансформации
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`createdir`,children:c.jsx(t.code,{children:`createDir`})}),`
`,c.jsx(t.p,{children:`Рекурсивно создает директорию, если она не существует.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь для создания.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`PropertiesFile.createDir('storage/images/2024')
// Создает всю цепочку папок
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`copy`,children:c.jsx(t.code,{children:`copy`})}),`
`,c.jsx(t.p,{children:`Копирует файл из одного места в другое.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — целевой путь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathsSrc: PropertiesFilePath`}),` — исходный путь.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`PropertiesFile.copy('backup/config.json', 'config.json')
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`removefile`,children:c.jsx(t.code,{children:`removeFile`})}),`
`,c.jsx(t.p,{children:`Удаляет указанный файл.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к файлу.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`PropertiesFile.removeFile('temp.tmp')
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`removedir`,children:c.jsx(t.code,{children:`removeDir`})}),`
`,c.jsx(t.p,{children:`Рекурсивно удаляет директорию со всем содержимым.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: PropertiesFilePath`}),` — путь к директории.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`PropertiesFile.removeDir('dist/old-version')
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`поток-синхронизации-путей-и-ввода-вывода`,children:`Поток синхронизации путей и ввода-вывода`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesFile`}),` выступает в качестве низкоуровневого слоя синхронизации для всей библиотеки:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация путей`}),`: Каждый метод внутренне вызывает `,c.jsx(t.code,{children:`joinPath`}),` и `,c.jsx(t.code,{children:`toSep`}),`, которые преобразуют все входящие косые черты в специфичный для ОС разделитель (например, `,c.jsx(t.code,{children:`\\`}),` в Windows).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Атомарная запись`}),`: При вызове `,c.jsx(t.code,{children:`write()`}),` класс сначала определяет целевую директорию и выполняет `,c.jsx(t.code,{children:`createDir()`}),`, который рекурсивно создает любые недостающие папки перед записью содержимого через `,c.jsx(t.code,{children:`fs.writeFileSync`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивный контекст`}),`: Специализированные рекурсивные методы (`,c.jsx(t.code,{children:`readDirRecursive`}),` и др.) позволяют движкам документации и токенов обнаруживать каждый файл в дереве компонентов без ручного управления глубиной или лимитами рекурсии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение корня`}),`: Класс поддерживает внутреннее свойство `,c.jsx(t.code,{children:`root`}),` (на основе `,c.jsx(t.code,{children:`process.cwd()`}),`), чтобы сегменты относительных путей всегда разрешались относительно базовой директории проекта.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};