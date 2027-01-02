import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/BuildPublishPackages - Публикатор пакетов монорепозитория`}),`
`,c.jsx(t.h1,{id:`класс-buildpublishpackages`,children:`Класс BuildPublishPackages`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`BuildPublishPackages`}),` — это оркестратор для сканирования, фильтрации и автоматической публикации измененных npm-пакетов монорепозитория в реестр npm. Он отслеживает версии пакетов через локальный файл кэша логов (`,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`), автоматически регистрирует новые пакеты и публикует модули при повышении их версии.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Сканирует директорию пакетов (`,c.jsx(t.code,{children:`packages/`}),`) и находит все активные модули, содержащие валидный файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальное кэширование по версиям`}),`: Предотвращает повторную публикацию уже опубликованных версий благодаря фиксации версий в файле `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальный выбор команды публикации`}),`: Автоматически выполняет кастомный скрипт `,c.jsx(t.code,{children:`"publish-to-npm"`}),` из `,c.jsx(t.code,{children:`package.json`}),`, либо использует команду по умолчанию `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая синхронизация новых пакетов`}),`: Если пакет отсутствует в лог-кэше, его текущая версия регистрируется в кэше без повторной публикации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Исключение из публикации`}),`: Автоматически пропускает пакеты, помеченные свойством `,c.jsx(t.code,{children:`"private": true`}),` или `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Логирование вывода в реальном времени`}),`: При выполнении публикации выводит полные потоки stdout и stderr команды в консоль.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сохранение лога`}),`: Записывает обновленные версии в `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` только при наличии изменений (`,c.jsx(t.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(t.p,{children:[`Конструктор принимает путь к директории с пакетами (по умолчанию константа `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(t.code,{children:`'packages'`}),`) и загружает существующий кэш версий из файла `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BuildPublishPackages } from '@dxtmisha/scripts'

// Создание с директорией по умолчанию ('packages')
const publisher = new BuildPublishPackages()

// Или с указанием пользовательского пути к пакетам
const customPublisher = new BuildPublishPackages('custom-packages')
await customPublisher.make()
`})}),`
`,c.jsx(t.h3,{id:`свойства-класса`,children:`Свойства класса`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — путь к корневой директории пакетов монорепозитория (по умолчанию `,c.jsx(t.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly log: Record<string, string>`}),` — оперативная карта кэшированных версий опубликованных пакетов вида `,c.jsx(t.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — основной метод оркестрации:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Сканирует директорию `,c.jsx(t.code,{children:`this.path`}),` и получает список папок через `,c.jsx(t.code,{children:`PropertiesFile.readDir`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Выводит в консоль общее количество найденных директорий (`,c.jsx(t.code,{children:`Publish packages(N)...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Для каждой папки создает экземпляр `,c.jsx(t.code,{children:`PackageFile`}),`, проверяет наличие `,c.jsx(t.code,{children:`package.json`}),` и отсутствие исключений (`,c.jsx(t.code,{children:`!packageFile.isNoPublish()`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Если пакет еще не зарегистрирован в логе (`,c.jsx(t.code,{children:`this.log[name] === undefined`}),`), фиксирует его текущую версию в кэше и увеличивает `,c.jsx(t.code,{children:`changed`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если пакет уже есть в логе и его версия обновилась (`,c.jsx(t.code,{children:`isUpdate`}),`), запускает публикацию через `,c.jsx(t.code,{children:`packageFile.getCodePublish()`}),` с выводом логов stdout/stderr. При успехе обновляет кэш (`,c.jsx(t.code,{children:`updateLog`}),`) и увеличивает `,c.jsx(t.code,{children:`changed`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если `,c.jsx(t.code,{children:`changed > 0`}),`, сохраняет файл кэша на диск (`,c.jsx(t.code,{children:`saveLog`}),`) и логирует `,c.jsx(t.code,{children:`Publish packages changed: N`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Если изменений не было, выводит `,c.jsx(t.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — проверяет, отличается ли текущая версия в `,c.jsx(t.code,{children:`package.json`}),` от зафиксированной в логе (`,c.jsx(t.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getVersionLog(name: string): string`}),` — возвращает кэшированную версию пакета из лога (возвращает `,c.jsx(t.code,{children:`'0.0.0'`}),`, если пакет ранее не фиксировался).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — обновляет запись версии в оперативной карте `,c.jsx(t.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected saveLog(): void`}),` — сохраняет текущую карту версий `,c.jsx(t.code,{children:`this.log`}),` в файл `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` через `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};