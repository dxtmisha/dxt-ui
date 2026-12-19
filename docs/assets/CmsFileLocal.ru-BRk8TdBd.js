import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileLocal - Локальный файловый провайдер`}),`
`,c.jsx(n.h1,{id:`класс-cmsfilelocal`,children:`Класс CmsFileLocal`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsFileLocal`}),` наследуется от `,c.jsx(n.code,{children:`CmsFileAbstract`}),` и реализует `,c.jsx(n.code,{children:`CmsFileProvider`}),`, сохраняя загруженные бинарные и медиа-файлы в `,c.jsx(n.strong,{children:`локальных папках и файлах на диске`}),` через лениво загружаемые `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Без внешних зависимостей`}),` — лениво импортирует встроенные модули `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),`, позволяя безопасно импортировать `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` в не-Node средах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Атомарная запись и структура папок`}),` — рекурсивно создаёт папки групп/префикса и атомарно записывает байты через уникальный временный файл + `,c.jsx(n.code,{children:`rename()`}),`, удаляя `,c.jsx(n.code,{children:`.tmp`}),` при сбое.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Строгая защита от path traversal и изоляция `,c.jsx(n.code,{children:`prefix`})]}),` — проверяет нахождение пути строго внутри `,c.jsx(n.code,{children:`directory`}),`, отклоняет POSIX/Windows-переходы и NUL-байты в `,c.jsx(n.code,{children:`resolveSafePath()`}),`, а также наследует строгий контроль `,c.jsx(n.code,{children:`prefix`}),` от `,c.jsx(n.code,{children:`CmsFileAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`publicUrl`})]}),` — при указании `,c.jsx(n.code,{children:`publicUrl`}),` (например, `,c.jsx(n.code,{children:`'/uploads'`}),`) автоматически формирует публичные URL в `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly directory: string`}),` — очищенный корневой путь к директории хранения папок и загруженных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected modulesPromise?: Promise<LocalFileModules>`}),` — кэшированный промис динамического импорта `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeSequence: number`}),` — монотонный счётчик экземпляра, гарантирующий уникальность `,c.jsx(n.code,{children:`.tmp`}),`-файлов при конкурентной атомарной записи.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsfilelocal`,children:c.jsx(n.code,{children:`new CmsFileLocal`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует локальный файловый провайдер и проверяет `,c.jsx(n.code,{children:`options.directory`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileLocalOptions`}),` — путь к корневой директории, необязательный `,c.jsx(n.code,{children:`prefix`}),` и необязательный `,c.jsx(n.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsFileLocal`}),` — настроенный экземпляр локального файлового провайдера.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileLocal({
  directory: './.cms-files',
  prefix: 'media',
  publicUrl: '/uploads'
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в URL с `,c.jsx(n.code,{children:`publicUrl`}),` или нормализованный ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — атомарно сохраняет бинарный/медиа-файл на диск и возвращает его ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет файл с диска, игнорируя `,c.jsx(n.code,{children:`ENOENT`}),` / `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ add, remove, get }`}),` для `,c.jsx(n.code,{children:`CmsFile.init()`}),` или `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — расширяет базовое определение 404 кодами файловой системы Node.js `,c.jsx(n.code,{children:`ENOENT`}),` и `,c.jsx(n.code,{children:`ENOTDIR`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getModules(): Promise<LocalFileModules>`}),` — лениво импортирует и кэширует `,c.jsx(n.code,{children:`node:fs/promises`}),` и `,c.jsx(n.code,{children:`node:path`}),` через `,c.jsx(n.code,{children:`loadSdk()`}),`, очищая кэш при ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — удаляет вычисленный файл через `,c.jsx(n.code,{children:`fs.unlink()`}),`, игнорируя ошибки отсутствующего файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveSafePath(path: NodePathModule, relativeKey: string): string`}),` — преобразует относительный ключ в абсолютный путь строго внутри `,c.jsx(n.code,{children:`this.directory`}),`, отклоняя NUL-байты и POSIX/Windows path traversal.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array): Promise<void>`}),` — рекурсивно создаёт родительские папки и атомарно записывает `,c.jsx(n.code,{children:`bytes`}),` через `,c.jsx(n.code,{children:`.tmp`}),` + `,c.jsx(n.code,{children:`rename()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsfilelocaloptions`,children:`CmsFileLocalOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string`}),` — корневой путь к директории для хранения папок и загруженных файлов (обязательный, непустой).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс подпапок для изоляции файлов в общих директориях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileLocal`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};