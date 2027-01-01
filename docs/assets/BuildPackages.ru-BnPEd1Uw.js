import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/BuildPackages - Сборщик пакетов монорепозитория`}),`
`,c.jsx(t.h1,{id:`класс-buildpackages`,children:`Класс BuildPackages`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`BuildPackages`}),` — это оркестратор для сканирования, фильтрации, сортировки по приоритетам и инкрементальной сборки npm-пакетов в монорепозитории. Он отслеживает изменения версий пакетов с помощью локального файла кэша логов (`,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),` или пользовательского файла лога) и компилирует только те модули, версии которых изменились или еще не были собраны.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Сканирует директорию пакетов (`,c.jsx(t.code,{children:`packages/`}),`) и находит все активные модули, содержащие валидный файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сортировка по приоритету сборки (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`: Упорядочивает пакеты по свойству `,c.jsx(t.code,{children:`ui-priority`}),` из `,c.jsx(t.code,{children:`package.json`}),` (по умолчанию `,c.jsx(t.code,{children:`500`}),`, сортировка по возрастанию), гарантируя сборку низкоуровневых библиотек перед зависимыми пакетами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальное кэширование по версиям`}),`: Сравнивает версию пакета с кэшем лога для предотвращения повторной сборки неизмененного кода.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Пользовательский лог-файл и интеграция с `,c.jsx(t.code,{children:`.gitignore`})]}),`: Позволяет задавать имя файла лога и автоматически добавляет путь к файлу в `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальный выбор скрипта сборки`}),`: Поддерживает пользовательские команды/скрипты сборки (`,c.jsx(t.code,{children:`code`}),`) либо автоматически выбирает команду из `,c.jsx(t.code,{children:`package.json`}),` в строгом порядке приоритета:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepublishOnly`}),` (приоритет 1)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`build-recovery`}),` (приоритет 2)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`build`}),` (приоритет 3)`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация тестовых пакетов`}),`: Игнорирует пакеты, отмеченные свойством `,c.jsx(t.code,{children:`"ui-test": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сохранение лога`}),`: Записывает обновленные версии собранных пакетов в файл лога только при наличии успешно собранных пакетов (`,c.jsx(t.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(t.p,{children:[`Конструктор принимает один необязательный объект `,c.jsx(t.code,{children:`BuildPackagesOptions`}),` — путь к директории с пакетами `,c.jsx(t.code,{children:`path`}),` (по умолчанию константа `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(t.code,{children:`'packages'`}),`), команду сборки `,c.jsx(t.code,{children:`code`}),`, имя или путь к файлу лога `,c.jsx(t.code,{children:`logFile`}),` и флаг `,c.jsx(t.code,{children:`date`}),` — и загружает существующий кэш версий:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BuildPackages } from '@dxtmisha/scripts'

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
`,c.jsx(t.h3,{id:`свойства-класса`,children:`Свойства класса`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly options: BuildPackagesOptions`}),` — `,c.jsx(t.code,{children:`{ path?, code?, logFile?, date? }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — путь к корневой директории пакетов монорепозитория (по умолчанию `,c.jsx(t.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly code?: string`}),` — пользовательская команда сборки или имя npm-скрипта (например, `,c.jsx(t.code,{children:`'types'`}),` или `,c.jsx(t.code,{children:`'npm run types'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly logFile?: string`}),` — пользовательское имя или путь к файлу лога сборки (например, `,c.jsx(t.code,{children:`'ui-types'`}),` или `,c.jsx(t.code,{children:`'logs/ui-types.log.json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly date?: boolean`}),` — Пересобирать пакет не только при смене версии, но и при изменении даты модификации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly log: Record<string, string>`}),` — оперативная карта кэшированных версий пакетов вида `,c.jsx(t.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — основной метод оркестрации:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Получает отсортированный список валидных пакетов через `,c.jsx(t.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Выводит в консоль общее количество найденных пакетов (`,c.jsx(t.code,{children:`Build packages(N)...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Для каждого пакета проверяет необходимость обновления (`,c.jsx(t.code,{children:`isUpdate`}),`).`]}),`
`,c.jsxs(t.li,{children:[`При необходимости запускает сборку (`,c.jsx(t.code,{children:`build`}),`).`]}),`
`,c.jsxs(t.li,{children:[`При успешной сборке обновляет запись версии в оперативной памяти (`,c.jsx(t.code,{children:`updateLog`}),`) и увеличивает счетчик `,c.jsx(t.code,{children:`changed`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`changed > 0`}),`, сохраняет файл лога на диск (`,c.jsx(t.code,{children:`saveLog`}),`) и логирует `,c.jsx(t.code,{children:`Build packages changed: N`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Добавляет файл лога в `,c.jsx(t.code,{children:`.gitignore`}),` (`,c.jsx(t.code,{children:`initGitIgnore`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Если изменений не было, выводит `,c.jsx(t.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — проверяет необходимость сборки пакета путем вызова `,c.jsx(t.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCode(packageFile: PackageFile): string | undefined`}),` — возвращает команду сборки: использует переданный `,c.jsx(t.code,{children:`this.code`}),` (при необходимости преобразуя имя скрипта в `,c.jsx(t.code,{children:`npm run <script>`}),`) либо стандартный скрипт через `,c.jsx(t.code,{children:`packageFile.getCodeBuildOrRecovery()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getLogPath(): string[]`}),` — возвращает сегменты пути к файлу лога сборки на основе `,c.jsx(t.code,{children:`this.logFile`}),` (по умолчанию `,c.jsx(t.code,{children:`['.', 'logs', 'ui-build.log.json']`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getVersionLog(name: string): string`}),` — возвращает зафиксированную версию пакета из лога (возвращает `,c.jsx(t.code,{children:`'0.0.0'`}),`, если пакет ранее не кэшировался).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — обновляет запись версии в оперативной карте `,c.jsx(t.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected build(packageFile: PackageFile): Promise<boolean>`}),` — выполняет команду сборки для пакета:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Определяет скрипт через `,c.jsx(t.code,{children:`this.getCode(packageFile)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Выполняет команду сборки в директории пакета с помощью утилиты `,c.jsx(t.code,{children:`run`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Возвращает `,c.jsx(t.code,{children:`true`}),` при успешном завершении или `,c.jsx(t.code,{children:`false`}),` в случае ошибки / отсутствия скрипта сборки.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initGitIgnore(): void`}),` — добавляет путь к файлу лога сборки в `,c.jsx(t.code,{children:`.gitignore`}),` под секцией `,c.jsx(t.code,{children:`# Logs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected saveLog(): void`}),` — сохраняет текущую карту версий `,c.jsx(t.code,{children:`this.log`}),` в файл лога через `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`private getList(): PackageFile[]`}),` — сканирует директорию `,c.jsx(t.code,{children:`this.path`}),`, фильтрует папки (проверяет наличие `,c.jsx(t.code,{children:`package.json`}),` и отсутствие `,c.jsx(t.code,{children:`"ui-test": true`}),`) и сортирует пакеты по числовому значению `,c.jsx(t.code,{children:`ui-priority`}),` (по умолчанию `,c.jsx(t.code,{children:`500`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};