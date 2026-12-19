import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileGoogle - Файловый провайдер Google Cloud Storage`}),`
`,c.jsx(n.h1,{id:`класс-cmsfilegoogle`,children:`Класс CmsFileGoogle`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsFileGoogle`}),` наследуется от `,c.jsx(n.code,{children:`CmsFileAbstract`}),` и реализует `,c.jsx(n.code,{children:`CmsFileProvider`}),` поверх `,c.jsx(n.strong,{children:`Google Cloud Storage`}),` с использованием опциональной peer-зависимости `,c.jsx(n.code,{children:`@google-cloud/storage`}),`.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с официальным SDK Google Cloud`}),` — лениво импортирует `,c.jsx(n.code,{children:`@google-cloud/storage`}),`, загружает бинарные файлы через `,c.jsx(n.code,{children:`bucket.file(key).save(buffer, { contentType })`}),` и удаляет объекты через `,c.jsx(n.code,{children:`delete({ ignoreNotFound: true })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый ленивый клиент`}),` — принимает готовый `,c.jsx(n.code,{children:`Storage`}),` или `,c.jsx(n.code,{children:`storageOptions`}),`, безопасно создавая один общий экземпляр при конкурентных вызовах.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`publicUrl`}),`, изоляции `,c.jsx(n.code,{children:`prefix`}),` и 404`]}),` — наследует строгий контроль `,c.jsx(n.code,{children:`prefix`}),`, нормализацию RFC 2397 data URL и `,c.jsx(n.code,{children:`publicUrl`}),` от `,c.jsx(n.code,{children:`CmsFileAbstract`}),`, игнорируя `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NotFound`}),` при удалении.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly bucketName: string`}),` — очищенное имя целевого бакета Google Cloud Storage.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly storageOptions?: StorageOptions`}),` — необязательные настройки `,c.jsx(n.code,{children:`StorageOptions`}),` GCS для ленивой инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: Storage`}),` — кэшированный экземпляр клиента Google Cloud `,c.jsx(n.code,{children:`Storage`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsfilegoogle`,children:c.jsx(n.code,{children:`new CmsFileGoogle`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует файловый провайдер Google Cloud Storage и проверяет `,c.jsx(n.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileGoogleOptions`}),` — целевой бакет GCS, необязательные `,c.jsx(n.code,{children:`prefix`}),`/`,c.jsx(n.code,{children:`publicUrl`}),` и необязательные `,c.jsx(n.code,{children:`client`}),` или `,c.jsx(n.code,{children:`storageOptions`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsFileGoogle`}),` — настроенный экземпляр файлового провайдера GCS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileGoogle, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileGoogle({
  bucket: process.env.GCS_BUCKET!,
  prefix: 'media',
  publicUrl: \`https://storage.googleapis.com/\${process.env.GCS_BUCKET}\`,
  storageOptions: { projectId: process.env.GCP_PROJECT_ID }
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в публичный URL или нормализованный ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — нормализует и загружает бинарный файл в GCS, возвращая его ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет объект из GCS, игнорируя отсутствующие объекты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ add, remove, get }`}),` для `,c.jsx(n.code,{children:`CmsFile.init()`}),` или `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getBucket(): Promise<Bucket>`}),` — возвращает объект целевого бакета `,c.jsx(n.code,{children:`Bucket`}),` для `,c.jsx(n.code,{children:`this.bucketName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<Storage>`}),` — возвращает переданный `,c.jsx(n.code,{children:`Storage`}),` или лениво импортирует `,c.jsx(n.code,{children:`@google-cloud/storage`}),` и создаёт единый экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — удаляет `,c.jsx(n.code,{children:`fileKey`}),` с `,c.jsx(n.code,{children:`{ ignoreNotFound: true }`}),`, игнорируя ответы `,c.jsx(n.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — сохраняет байты через zero-copy представление `,c.jsx(n.code,{children:`Buffer`}),` с `,c.jsx(n.code,{children:`{ contentType }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsfilegoogleoptions`,children:`CmsFileGoogleOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bucket: string`}),` — имя целевого бакета Google Cloud Storage (обязательное, непустое).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции файлов в общих бакетах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: Storage`}),` — необязательный готовый экземпляр `,c.jsx(n.code,{children:`Storage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageOptions?: StorageOptions`}),` — необязательные параметры `,c.jsx(n.code,{children:`StorageOptions`}),` для ленивой инициализации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileGoogle`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};