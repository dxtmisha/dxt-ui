import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PackageFile - Управление package.json`}),`
`,c.jsx(t.h1,{id:`класс-packagefile`,children:`Класс PackageFile`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PackageFile`}),` представляет собой `,c.jsx(t.strong,{children:`оболочку конфигурации пакета`}),`, предназначенную для чтения и анализа файлов `,c.jsx(t.code,{children:`package.json`}),` в рабочей области. Он разбирает метаданные пакета, скрипты, версионирование и флаги валидации, обеспечивая автоматизацию процессов сборки и публикации в монорепозитории.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение метаданных`}),` — Извлекает стандартные сведения, такие как имя, версия и пользовательские флаги.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка валидации`}),` — Проверяет согласованность версий и статус тестового или непубликуемого пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез команд`}),` — Определяет команды сборки и публикации на основе доступных скриптов в `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция путей`}),` — Взаимодействует с `,c.jsx(t.code,{children:`PropertiesFile`}),` для синхронной загрузки содержимого файлов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируется путем передачи пути к директории, содержащей файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PackageFile } from '@dxtmisha/scripts'

// Создание экземпляра для конкретной директории пакета
const pkg = new PackageFile('packages/constructor')

if (pkg.is()) {
  console.log(pkg.getName()) // "@dxtmisha/constructor"
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, содержит ли директория корректный файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVersionConsistency(version?: string): boolean`}),` — Проверяет, соответствует ли версия пакета указанной целевой версии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTest(): boolean`}),` — Проверяет, помечен ли пакет как тестовый (флаг `,c.jsx(t.code,{children:`ui-test`}),` равен true).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNoPublish(): boolean`}),` — Проверяет, не должен ли пакет публиковаться (флаг `,c.jsx(t.code,{children:`ui-no-publish`}),` или `,c.jsx(t.code,{children:`private`}),` равен true).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`данные-и-пути`,children:`Данные и пути`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Record<string, any>`}),` — Возвращает разобранное содержимое файла `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Возвращает имя пакета или путь к директории по умолчанию, если имя не определено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVersion(): string`}),` — Возвращает версию пакета (по умолчанию `,c.jsx(t.code,{children:`'0.0.0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScripts(): Record<string, string>`}),` — Возвращает скрипты, определенные в `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDir(): string[]`}),` — Возвращает сегменты пути к директории пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(): string[]`}),` — Возвращает сегменты пути к файлу `,c.jsx(t.code,{children:`package.json`}),` этого пакета.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`разрешение-команд`,children:`Разрешение команд`}),`
`,c.jsx(t.h3,{id:`getcodebuildorrecovery`,children:c.jsx(t.code,{children:`getCodeBuildOrRecovery`})}),`
`,c.jsxs(t.p,{children:[`Разрешает имя скрипта для сборки пакета, отдавая приоритет скриптам восстановления (`,c.jsx(t.code,{children:`build-recovery`}),`) перед стандартной сборкой (`,c.jsx(t.code,{children:`build`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const buildCmd = pkg.getCodeBuildOrRecovery()
// Возвращает: "build-recovery" (если есть) или "build" (если есть) или undefined
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`})]}),`
`,c.jsx(t.h3,{id:`getcodepublish`,children:c.jsx(t.code,{children:`getCodePublish`})}),`
`,c.jsx(t.p,{children:`Синтезирует терминальную команду, необходимую для публикации пакета в реестре npm.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const publishCmd = pkg.getCodePublish()
// Возвращает: "npm run publish-to-npm" (если скрипт существует) или "npm publish --access public"
`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`})]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};