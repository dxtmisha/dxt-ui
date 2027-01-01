import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/BuildPackages - Сборщик пакетов монорепозитория`}),`
`,c.jsx(n.h1,{id:`класс-buildpackages`,children:`Класс BuildPackages`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`BuildPackages`}),` — это оркестратор для сканирования, фильтрации, сортировки по приоритетам и инкрементальной сборки npm-пакетов в монорепозитории. Он отслеживает изменения версий пакетов с помощью локального файла кэша логов (`,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),` или пользовательского файла лога) и компилирует только те модули, версии которых изменились или еще не были собраны.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Сканирует директорию пакетов (`,c.jsx(n.code,{children:`packages/`}),`) и находит все активные модули, содержащие валидный файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сортировка по приоритету сборки (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`: Упорядочивает пакеты по свойству `,c.jsx(n.code,{children:`ui-priority`}),` из `,c.jsx(n.code,{children:`package.json`}),` (по умолчанию `,c.jsx(n.code,{children:`500`}),`, сортировка по возрастанию), гарантируя сборку низкоуровневых библиотек перед зависимыми пакетами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальное кэширование по версиям`}),`: Сравнивает версию пакета с кэшем лога для предотвращения повторной сборки неизмененного кода.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Пользовательский лог-файл и интеграция с `,c.jsx(n.code,{children:`.gitignore`})]}),`: Позволяет задавать имя файла лога и автоматически добавляет путь к файлу в `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальный выбор скрипта сборки`}),`: Поддерживает пользовательские команды/скрипты сборки (`,c.jsx(n.code,{children:`code`}),`) либо автоматически выбирает команду из `,c.jsx(n.code,{children:`package.json`}),` в строгом порядке приоритета:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepublishOnly`}),` (приоритет 1)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`build-recovery`}),` (приоритет 2)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`build`}),` (приоритет 3)`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация тестовых пакетов`}),`: Игнорирует пакеты, отмеченные свойством `,c.jsx(n.code,{children:`"ui-test": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сохранение лога`}),`: Записывает обновленные версии собранных пакетов в файл лога только при наличии успешно собранных пакетов (`,c.jsx(n.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(n.p,{children:[`Конструктор принимает один необязательный объект `,c.jsx(n.code,{children:`BuildPackagesOptions`}),` — путь к директории с пакетами `,c.jsx(n.code,{children:`path`}),` (по умолчанию константа `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(n.code,{children:`'packages'`}),`), команду сборки `,c.jsx(n.code,{children:`code`}),`, имя или путь к файлу лога `,c.jsx(n.code,{children:`logFile`}),` и флаг `,c.jsx(n.code,{children:`date`}),` — и загружает существующий кэш версий:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BuildPackages } from '@dxtmisha/scripts'

// Создание с директорией по умолчанию ('packages')
const builder = new BuildPackages()

// Или с указанием пользовательского пути к пакетам, команды сборки и лог-файла
const customBuilder = new BuildPackages({
  path: 'custom-packages',
  code: 'npm run types',
  logFile: 'ui-types',
  date: true
})
await customBuilder.make()
`})}),`
`,c.jsx(n.h3,{id:`свойства-класса`,children:`Свойства класса`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly options: BuildPackagesOptions`}),` — `,c.jsx(n.code,{children:`{ path?, code?, logFile?, date? }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — путь к корневой директории пакетов монорепозитория (по умолчанию `,c.jsx(n.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly code?: string`}),` — пользовательская команда сборки или имя npm-скрипта (например, `,c.jsx(n.code,{children:`'types'`}),` или `,c.jsx(n.code,{children:`'npm run types'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly logFile?: string`}),` — пользовательское имя или путь к файлу лога сборки (например, `,c.jsx(n.code,{children:`'ui-types'`}),` или `,c.jsx(n.code,{children:`'logs/ui-types.log.json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly date?: boolean`}),` — Пересобирать пакет не только при смене версии, но и при изменении даты модификации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly log: Record<string, string>`}),` — оперативная карта кэшированных версий пакетов вида `,c.jsx(n.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — основной метод оркестрации:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Получает отсортированный список валидных пакетов через `,c.jsx(n.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Выводит в консоль общее количество найденных пакетов (`,c.jsx(n.code,{children:`Build packages(N)...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Для каждого пакета проверяет необходимость обновления (`,c.jsx(n.code,{children:`isUpdate`}),`).`]}),`
`,c.jsxs(n.li,{children:[`При необходимости запускает сборку (`,c.jsx(n.code,{children:`build`}),`).`]}),`
`,c.jsxs(n.li,{children:[`При успешной сборке обновляет запись версии в оперативной памяти (`,c.jsx(n.code,{children:`updateLog`}),`) и увеличивает счетчик `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`changed > 0`}),`, сохраняет файл лога на диск (`,c.jsx(n.code,{children:`saveLog`}),`) и логирует `,c.jsx(n.code,{children:`Build packages changed: N`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Добавляет файл лога в `,c.jsx(n.code,{children:`.gitignore`}),` (`,c.jsx(n.code,{children:`initGitIgnore`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Если изменений не было, выводит `,c.jsx(n.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — проверяет необходимость сборки пакета путем вызова `,c.jsx(n.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCode(packageFile: PackageFile): string | undefined`}),` — возвращает команду сборки: использует переданный `,c.jsx(n.code,{children:`this.code`}),` (при необходимости преобразуя имя скрипта в `,c.jsx(n.code,{children:`npm run <script>`}),`) либо стандартный скрипт через `,c.jsx(n.code,{children:`packageFile.getCodeBuildOrRecovery()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getLogPath(): string[]`}),` — возвращает сегменты пути к файлу лога сборки на основе `,c.jsx(n.code,{children:`this.logFile`}),` (по умолчанию `,c.jsx(n.code,{children:`['.', 'logs', 'ui-build.log.json']`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getVersionLog(name: string): string`}),` — возвращает зафиксированную версию пакета из лога (возвращает `,c.jsx(n.code,{children:`'0.0.0'`}),`, если пакет ранее не кэшировался).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — обновляет запись версии в оперативной карте `,c.jsx(n.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected build(packageFile: PackageFile): Promise<boolean>`}),` — выполняет команду сборки для пакета:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Определяет скрипт через `,c.jsx(n.code,{children:`this.getCode(packageFile)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Выполняет команду сборки в директории пакета с помощью утилиты `,c.jsx(n.code,{children:`run`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Возвращает `,c.jsx(n.code,{children:`true`}),` при успешном завершении или `,c.jsx(n.code,{children:`false`}),` в случае ошибки / отсутствия скрипта сборки.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initGitIgnore(): void`}),` — добавляет путь к файлу лога сборки в `,c.jsx(n.code,{children:`.gitignore`}),` под секцией `,c.jsx(n.code,{children:`# Logs`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected saveLog(): void`}),` — сохраняет текущую карту версий `,c.jsx(n.code,{children:`this.log`}),` в файл лога через `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`private getList(): PackageFile[]`}),` — сканирует директорию `,c.jsx(n.code,{children:`this.path`}),`, фильтрует папки (проверяет наличие `,c.jsx(n.code,{children:`package.json`}),` и отсутствие `,c.jsx(n.code,{children:`"ui-test": true`}),`) и сортирует пакеты по числовому значению `,c.jsx(n.code,{children:`ui-priority`}),` (по умолчанию `,c.jsx(n.code,{children:`500`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};