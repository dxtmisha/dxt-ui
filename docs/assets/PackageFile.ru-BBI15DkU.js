import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PackageFile - Управление package.json`}),`
`,c.jsx(n.h1,{id:`класс-packagefile`,children:`Класс PackageFile`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PackageFile`}),` представляет собой `,c.jsx(n.strong,{children:`оболочку конфигурации пакета`}),`, предназначенную для чтения и анализа файлов `,c.jsx(n.code,{children:`package.json`}),` в рабочей области. Он разбирает метаданные пакета, скрипты, версионирование и флаги валидации, обеспечивая автоматизацию процессов сборки и публикации в монорепозитории.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение метаданных`}),` — Извлекает стандартные сведения, такие как имя, версия и пользовательские флаги.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка валидации`}),` — Проверяет согласованность версий и статус тестового или непубликуемого пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез команд`}),` — Определяет команды сборки и публикации на основе доступных скриптов в `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция путей`}),` — Взаимодействует с `,c.jsx(n.code,{children:`PropertiesFile`}),` для синхронной загрузки содержимого файлов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируется путем передачи пути к директории, содержащей файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageFile } from '@dxtmisha/scripts'

// Создание экземпляра для конкретной директории пакета
const pkg = new PackageFile('packages/constructor')

if (pkg.is()) {
  console.log(pkg.getName()) // "@dxtmisha/constructor"
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка`,children:`Проверка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, содержит ли директория корректный файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVersionConsistency(version?: string): boolean`}),` — Проверяет, соответствует ли версия пакета указанной целевой версии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTest(): boolean`}),` — Проверяет, помечен ли пакет как тестовый (флаг `,c.jsx(n.code,{children:`ui-test`}),` равен true).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNoPublish(): boolean`}),` — Проверяет, не должен ли пакет публиковаться (флаг `,c.jsx(n.code,{children:`ui-no-publish`}),` или `,c.jsx(n.code,{children:`private`}),` равен true).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`данные-и-пути`,children:`Данные и пути`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Record<string, any>`}),` — Возвращает разобранное содержимое файла `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Возвращает имя пакета или путь к директории по умолчанию, если имя не определено.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVersion(): string`}),` — Возвращает версию пакета (по умолчанию `,c.jsx(n.code,{children:`'0.0.0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScripts(): Record<string, string>`}),` — Возвращает скрипты, определенные в `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDir(): string[]`}),` — Возвращает сегменты пути к директории пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(): string[]`}),` — Возвращает сегменты пути к файлу `,c.jsx(n.code,{children:`package.json`}),` этого пакета.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`разрешение-команд`,children:`Разрешение команд`}),`
`,c.jsx(n.h3,{id:`getcodebuildorrecovery`,children:c.jsx(n.code,{children:`getCodeBuildOrRecovery`})}),`
`,c.jsxs(n.p,{children:[`Разрешает имя скрипта для сборки пакета, отдавая приоритет скриптам восстановления (`,c.jsx(n.code,{children:`build-recovery`}),`) перед стандартной сборкой (`,c.jsx(n.code,{children:`build`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const buildCmd = pkg.getCodeBuildOrRecovery()
// Возвращает: "build-recovery" (если есть) или "build" (если есть) или undefined
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.h3,{id:`getcodepublish`,children:c.jsx(n.code,{children:`getCodePublish`})}),`
`,c.jsx(n.p,{children:`Синтезирует терминальную команду, необходимую для публикации пакета в реестре npm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const publishCmd = pkg.getCodePublish()
// Возвращает: "npm run publish-to-npm" (если скрипт существует) или "npm publish --access public"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};