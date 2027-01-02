import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsStorageLocal - Провайдер локального файлового хранилища`}),`
`,c.jsx(t.h1,{id:`класс-cmsstoragelocal`,children:`Класс CmsStorageLocal`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsStorageLocal`}),` наследуется от `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` и реализует `,c.jsx(t.code,{children:`CmsStorageProvider`}),` поверх `,c.jsx(t.strong,{children:`локальной файловой системы`}),` (файлы и папки) с ленивой загрузкой встроенных модулей Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),`. Каждая запись атомарно сохраняется в виде UTF-8 JSON-файла (`,c.jsx(t.code,{children:`{ value, expiresAt? }`}),`) внутри вложенных папок по префиксу и логической группе.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без внешних зависимостей`}),` — использует встроенные модули Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),` с ленивым импортом через `,c.jsx(t.code,{children:`loadSdk()`}),`, не ломая загрузку пакета в не-Node средах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Атомарная запись и структура папок`}),` — автоматически создаёт вложенные папки (`,c.jsx(t.code,{children:`<directory>/<prefix>/g/<group>/<key>.json`}),` или `,c.jsx(t.code,{children:`<directory>/<prefix>/root/<key>.json`}),`) и записывает через временный файл + `,c.jsx(t.code,{children:`rename()`}),`, предотвращая чтение повреждённого JSON при конкурентных запросах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгая защита от path traversal`}),` — дополнительно проверяет через `,c.jsx(t.code,{children:`resolveSafePath()`}),`, что любой итоговый путь строго находится внутри заданной корневой `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная очистка`}),` — `,c.jsx(t.code,{children:`clear(group)`}),` удаляет только папку группы, `,c.jsx(t.code,{children:`clear()`}),` с `,c.jsx(t.code,{children:`prefix`}),` удаляет только папку префикса, а `,c.jsx(t.code,{children:`clear()`}),` без `,c.jsx(t.code,{children:`prefix`}),` удаляет только папки `,c.jsx(t.code,{children:`g/`}),` и `,c.jsx(t.code,{children:`root/`}),`, не затрагивая посторонние файлы в `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly directory: string`}),` — очищенный корневой путь к директории хранения, проверенный через `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected modulesPromise?: Promise<LocalStorageModules>`}),` — кэшированный промис динамического импорта `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),` (автоматически сбрасывается при ошибке загрузки).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeSequence: number`}),` — монотонный счётчик экземпляра для уникальности временных файлов при атомарной записи.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsstoragelocal`,children:c.jsx(t.code,{children:`new CmsStorageLocal`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует провайдер локального файлового хранилища и проверяет, что `,c.jsx(t.code,{children:`options.directory`}),` является непустой строкой.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageLocalOptions`}),` — путь к корневой директории и необязательный префикс ключей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsStorageLocal`}),` — настроенный экземпляр провайдера локального хранилища.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({
  directory: './.cms-storage',
  prefix: 'cms-cache'
})

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.h3,{id:`публичный-интерфейс-унаследован-от-cmsstorageabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — читает и разбирает неистёкший JSON-файл с диска, лениво удаляя просроченные файлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — атомарно сериализует и записывает JSON-файл с необязательным TTL, рекурсивно создавая родительские папки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — удаляет JSON-файл по ключу и необязательной группе, игнорируя отсутствие файла (`,c.jsx(t.code,{children:`ENOENT`}),` / `,c.jsx(t.code,{children:`ENOTDIR`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(group?: string | null): Promise<void>`}),` — рекурсивно удаляет папку указанной группы, папку префикса или папки хранилища `,c.jsx(t.code,{children:`g/`}),` и `,c.jsx(t.code,{children:`root/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` для `,c.jsx(t.code,{children:`CmsStorage.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы-реализации`,children:`Защищённые методы реализации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — дополняет базовую проверку отсутствующего ресурса кодами Node.js `,c.jsx(t.code,{children:`ENOENT`}),` и `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getModules(): Promise<LocalStorageModules>`}),` — лениво импортирует и кэширует `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),` через `,c.jsx(t.code,{children:`loadSdk()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — рекурсивно удаляет папку для `,c.jsx(t.code,{children:`prefix`}),` либо обе папки `,c.jsx(t.code,{children:`g/`}),` и `,c.jsx(t.code,{children:`root/`}),` при пустом `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — удаляет JSON-файл через `,c.jsx(t.code,{children:`fs.unlink()`}),`, игнорируя ошибку отсутствия файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — читает UTF-8 JSON-файл через `,c.jsx(t.code,{children:`fs.readFile()`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` при отсутствии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — преобразует ключ или префикс в абсолютный путь, строго ограниченный директорией `,c.jsx(t.code,{children:`directory`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeRaw(storageKey: string, payload: string): Promise<void>`}),` — атомарно записывает `,c.jsx(t.code,{children:`payload`}),` через уникальный временный файл и `,c.jsx(t.code,{children:`fs.rename()`}),`, удаляя временный файл при ошибке.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsstoragelocaloptions`,children:`CmsStorageLocalOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string`}),` — корневой путь к директории на диске для хранения папок и JSON-файлов (обязательный, непустой).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс подпапок для изоляции записей внутри общей корневой директории.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};