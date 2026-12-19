import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorageLocal - Провайдер локального файлового хранилища`}),`
`,c.jsx(n.h1,{id:`класс-cmsstoragelocal`,children:`Класс CmsStorageLocal`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsStorageLocal`}),` наследуется от `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` и реализует `,c.jsx(n.code,{children:`CmsStorageProvider`}),` поверх `,c.jsx(n.strong,{children:`локальной файловой системы`}),` (файлы и папки) с ленивой загрузкой встроенных модулей Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),`. Каждая запись атомарно сохраняется в виде UTF-8 JSON-файла (`,c.jsx(n.code,{children:`{ value, expiresAt? }`}),`) внутри вложенных папок по префиксу и логической группе.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без внешних зависимостей`}),` — использует встроенные модули Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),` с ленивым импортом через `,c.jsx(n.code,{children:`loadSdk()`}),`, не ломая загрузку пакета в не-Node средах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Атомарная запись и структура папок`}),` — автоматически создаёт вложенные папки (`,c.jsx(n.code,{children:`<directory>/<prefix>/g/<group>/<key>.json`}),` или `,c.jsx(n.code,{children:`<directory>/<prefix>/root/<key>.json`}),`) и записывает через временный файл + `,c.jsx(n.code,{children:`rename()`}),`, предотвращая чтение повреждённого JSON при конкурентных запросах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгая защита от path traversal`}),` — дополнительно проверяет через `,c.jsx(n.code,{children:`resolveSafePath()`}),`, что любой итоговый путь строго находится внутри заданной корневой `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная очистка`}),` — `,c.jsx(n.code,{children:`clear(group)`}),` удаляет только папку группы, `,c.jsx(n.code,{children:`clear()`}),` с `,c.jsx(n.code,{children:`prefix`}),` удаляет только папку префикса, а `,c.jsx(n.code,{children:`clear()`}),` без `,c.jsx(n.code,{children:`prefix`}),` удаляет только папки `,c.jsx(n.code,{children:`g/`}),` и `,c.jsx(n.code,{children:`root/`}),`, не затрагивая посторонние файлы в `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly directory: string`}),` — очищенный корневой путь к директории хранения, проверенный через `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected modulesPromise?: Promise<LocalStorageModules>`}),` — кэшированный промис динамического импорта `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),` (автоматически сбрасывается при ошибке загрузки).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeSequence: number`}),` — монотонный счётчик экземпляра для уникальности временных файлов при атомарной записи.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsstoragelocal`,children:c.jsx(n.code,{children:`new CmsStorageLocal`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует провайдер локального файлового хранилища и проверяет, что `,c.jsx(n.code,{children:`options.directory`}),` является непустой строкой.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageLocalOptions`}),` — путь к корневой директории и необязательный префикс ключей.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsStorageLocal`}),` — настроенный экземпляр провайдера локального хранилища.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCms } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({
  directory: './.cms-storage',
  prefix: 'cms-cache'
})

await initCms({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.h3,{id:`публичный-интерфейс-унаследован-от-cmsstorageabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — читает и разбирает неистёкший JSON-файл с диска, лениво удаляя просроченные файлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — атомарно сериализует и записывает JSON-файл с необязательным TTL, рекурсивно создавая родительские папки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — удаляет JSON-файл по ключу и необязательной группе, игнорируя отсутствие файла (`,c.jsx(n.code,{children:`ENOENT`}),` / `,c.jsx(n.code,{children:`ENOTDIR`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(group?: string | null): Promise<void>`}),` — рекурсивно удаляет папку указанной группы, папку префикса или папки хранилища `,c.jsx(n.code,{children:`g/`}),` и `,c.jsx(n.code,{children:`root/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` для `,c.jsx(n.code,{children:`CmsStorage.init()`}),` или `,c.jsx(n.code,{children:`initCms({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы-реализации`,children:`Защищённые методы реализации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — дополняет базовую проверку отсутствующего ресурса кодами Node.js `,c.jsx(n.code,{children:`ENOENT`}),` и `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getModules(): Promise<LocalStorageModules>`}),` — лениво импортирует и кэширует `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),` через `,c.jsx(n.code,{children:`loadSdk()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — рекурсивно удаляет папку для `,c.jsx(n.code,{children:`prefix`}),` либо обе папки `,c.jsx(n.code,{children:`g/`}),` и `,c.jsx(n.code,{children:`root/`}),` при пустом `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — удаляет JSON-файл через `,c.jsx(n.code,{children:`fs.unlink()`}),`, игнорируя ошибку отсутствия файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — читает UTF-8 JSON-файл через `,c.jsx(n.code,{children:`fs.readFile()`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` при отсутствии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — преобразует ключ или префикс в абсолютный путь, строго ограниченный директорией `,c.jsx(n.code,{children:`directory`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeRaw(storageKey: string, payload: string): Promise<void>`}),` — атомарно записывает `,c.jsx(n.code,{children:`payload`}),` через уникальный временный файл и `,c.jsx(n.code,{children:`fs.rename()`}),`, удаляя временный файл при ошибке.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsstoragelocaloptions`,children:`CmsStorageLocalOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string`}),` — корневой путь к директории на диске для хранения папок и JSON-файлов (обязательный, непустой).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс подпапок для изоляции записей внутри общей корневой директории.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};