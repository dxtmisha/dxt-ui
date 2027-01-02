import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileLocal - Локальный файловый провайдер`}),`
`,c.jsx(t.h1,{id:`класс-cmsfilelocal`,children:`Класс CmsFileLocal`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsFileLocal`}),` наследуется от `,c.jsx(t.code,{children:`CmsFileAbstract`}),` и реализует `,c.jsx(t.code,{children:`CmsFileProvider`}),`, сохраняя загруженные бинарные и медиа-файлы в `,c.jsx(t.strong,{children:`локальных папках и файлах на диске`}),` через лениво загружаемые `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Без внешних зависимостей`}),` — лениво импортирует встроенные модули `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),`, позволяя безопасно импортировать `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` в не-Node средах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Атомарная запись и структура папок`}),` — рекурсивно создаёт папки групп/префикса и атомарно записывает байты через уникальный временный файл + `,c.jsx(t.code,{children:`rename()`}),`, удаляя `,c.jsx(t.code,{children:`.tmp`}),` при сбое.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Строгая защита от path traversal и изоляция `,c.jsx(t.code,{children:`prefix`})]}),` — проверяет нахождение пути строго внутри `,c.jsx(t.code,{children:`directory`}),`, отклоняет POSIX/Windows-переходы и NUL-байты в `,c.jsx(t.code,{children:`resolveSafePath()`}),`, а также наследует строгий контроль `,c.jsx(t.code,{children:`prefix`}),` от `,c.jsx(t.code,{children:`CmsFileAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`publicUrl`})]}),` — при указании `,c.jsx(t.code,{children:`publicUrl`}),` (например, `,c.jsx(t.code,{children:`'/uploads'`}),`) автоматически формирует публичные URL в `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly directory: string`}),` — очищенный корневой путь к директории хранения папок и загруженных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected modulesPromise?: Promise<LocalFileModules>`}),` — кэшированный промис динамического импорта `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeSequence: number`}),` — монотонный счётчик экземпляра, гарантирующий уникальность `,c.jsx(t.code,{children:`.tmp`}),`-файлов при конкурентной атомарной записи.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsfilelocal`,children:c.jsx(t.code,{children:`new CmsFileLocal`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует локальный файловый провайдер и проверяет `,c.jsx(t.code,{children:`options.directory`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileLocalOptions`}),` — путь к корневой директории, необязательный `,c.jsx(t.code,{children:`prefix`}),` и необязательный `,c.jsx(t.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsFileLocal`}),` — настроенный экземпляр локального файлового провайдера.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileLocal({
  directory: './.cms-files',
  prefix: 'media',
  publicUrl: '/uploads'
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в URL с `,c.jsx(t.code,{children:`publicUrl`}),` или нормализованный ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — атомарно сохраняет бинарный/медиа-файл на диск и возвращает его ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет файл с диска, игнорируя `,c.jsx(t.code,{children:`ENOENT`}),` / `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ add, remove, get }`}),` для `,c.jsx(t.code,{children:`CmsFile.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — расширяет базовое определение 404 кодами файловой системы Node.js `,c.jsx(t.code,{children:`ENOENT`}),` и `,c.jsx(t.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getModules(): Promise<LocalFileModules>`}),` — лениво импортирует и кэширует `,c.jsx(t.code,{children:`node:fs/promises`}),` и `,c.jsx(t.code,{children:`node:path`}),` через `,c.jsx(t.code,{children:`loadSdk()`}),`, очищая кэш при ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — удаляет вычисленный файл через `,c.jsx(t.code,{children:`fs.unlink()`}),`, игнорируя ошибки отсутствующего файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — преобразует относительный ключ в абсолютный путь строго внутри `,c.jsx(t.code,{children:`this.directory`}),`, отклоняя NUL-байты и POSIX/Windows path traversal.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array): Promise<void>`}),` — рекурсивно создаёт родительские папки и атомарно записывает `,c.jsx(t.code,{children:`bytes`}),` через `,c.jsx(t.code,{children:`.tmp`}),` + `,c.jsx(t.code,{children:`rename()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsfilelocaloptions`,children:`CmsFileLocalOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string`}),` — корневой путь к директории для хранения папок и загруженных файлов (обязательный, непустой).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс подпапок для изоляции файлов в общих директориях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileLocal`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};