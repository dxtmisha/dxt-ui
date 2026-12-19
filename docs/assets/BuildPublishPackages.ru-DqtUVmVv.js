import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/BuildPublishPackages - Публикатор пакетов монорепозитория`}),`
`,c.jsx(n.h1,{id:`класс-buildpublishpackages`,children:`Класс BuildPublishPackages`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`BuildPublishPackages`}),` — это оркестратор для сканирования, фильтрации и автоматической публикации измененных npm-пакетов монорепозитория в реестр npm. Он отслеживает версии пакетов через локальный файл кэша логов (`,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`), автоматически регистрирует новые пакеты и публикует модули при повышении их версии.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Сканирует директорию пакетов (`,c.jsx(n.code,{children:`packages/`}),`) и находит все активные модули, содержащие валидный файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальное кэширование по версиям`}),`: Предотвращает повторную публикацию уже опубликованных версий благодаря фиксации версий в файле `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальный выбор команды публикации`}),`: Автоматически выполняет кастомный скрипт `,c.jsx(n.code,{children:`"publish-to-npm"`}),` из `,c.jsx(n.code,{children:`package.json`}),`, либо использует команду по умолчанию `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая синхронизация новых пакетов`}),`: Если пакет отсутствует в лог-кэше, его текущая версия регистрируется в кэше без повторной публикации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Исключение из публикации`}),`: Автоматически пропускает пакеты, помеченные свойством `,c.jsx(n.code,{children:`"private": true`}),` или `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Логирование вывода в реальном времени`}),`: При выполнении публикации выводит полные потоки stdout и stderr команды в консоль.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сохранение лога`}),`: Записывает обновленные версии в `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` только при наличии изменений (`,c.jsx(n.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(n.p,{children:[`Конструктор принимает путь к директории с пакетами (по умолчанию константа `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(n.code,{children:`'packages'`}),`) и загружает существующий кэш версий из файла `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BuildPublishPackages } from '@dxtmisha/scripts'

// Создание с директорией по умолчанию ('packages')
const publisher = new BuildPublishPackages()

// Или с указанием пользовательского пути к пакетам
const customPublisher = new BuildPublishPackages('custom-packages')
await customPublisher.make()
`})}),`
`,c.jsx(n.h3,{id:`свойства-класса`,children:`Свойства класса`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — путь к корневой директории пакетов монорепозитория (по умолчанию `,c.jsx(n.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly log: Record<string, string>`}),` — оперативная карта кэшированных версий опубликованных пакетов вида `,c.jsx(n.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — основной метод оркестрации:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Сканирует директорию `,c.jsx(n.code,{children:`this.path`}),` и получает список папок через `,c.jsx(n.code,{children:`PropertiesFile.readDir`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Выводит в консоль общее количество найденных директорий (`,c.jsx(n.code,{children:`Publish packages(N)...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Для каждой папки создает экземпляр `,c.jsx(n.code,{children:`PackageFile`}),`, проверяет наличие `,c.jsx(n.code,{children:`package.json`}),` и отсутствие исключений (`,c.jsx(n.code,{children:`!packageFile.isNoPublish()`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Если пакет еще не зарегистрирован в логе (`,c.jsx(n.code,{children:`this.log[name] === undefined`}),`), фиксирует его текущую версию в кэше и увеличивает `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если пакет уже есть в логе и его версия обновилась (`,c.jsx(n.code,{children:`isUpdate`}),`), запускает публикацию через `,c.jsx(n.code,{children:`packageFile.getCodePublish()`}),` с выводом логов stdout/stderr. При успехе обновляет кэш (`,c.jsx(n.code,{children:`updateLog`}),`) и увеличивает `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если `,c.jsx(n.code,{children:`changed > 0`}),`, сохраняет файл кэша на диск (`,c.jsx(n.code,{children:`saveLog`}),`) и логирует `,c.jsx(n.code,{children:`Publish packages changed: N`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Если изменений не было, выводит `,c.jsx(n.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — проверяет, отличается ли текущая версия в `,c.jsx(n.code,{children:`package.json`}),` от зафиксированной в логе (`,c.jsx(n.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getVersionLog(name: string): string`}),` — возвращает кэшированную версию пакета из лога (возвращает `,c.jsx(n.code,{children:`'0.0.0'`}),`, если пакет ранее не фиксировался).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — обновляет запись версии в оперативной карте `,c.jsx(n.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected saveLog(): void`}),` — сохраняет текущую карту версий `,c.jsx(n.code,{children:`this.log`}),` в файл `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` через `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};