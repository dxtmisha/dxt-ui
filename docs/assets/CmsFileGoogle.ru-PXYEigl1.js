import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileGoogle - Файловый провайдер Google Cloud Storage`}),`
`,c.jsx(t.h1,{id:`класс-cmsfilegoogle`,children:`Класс CmsFileGoogle`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsFileGoogle`}),` наследуется от `,c.jsx(t.code,{children:`CmsFileAbstract`}),` и реализует `,c.jsx(t.code,{children:`CmsFileProvider`}),` поверх `,c.jsx(t.strong,{children:`Google Cloud Storage`}),` с использованием опциональной peer-зависимости `,c.jsx(t.code,{children:`@google-cloud/storage`}),`.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с официальным SDK Google Cloud`}),` — лениво импортирует `,c.jsx(t.code,{children:`@google-cloud/storage`}),`, загружает бинарные файлы через `,c.jsx(t.code,{children:`bucket.file(key).save(buffer, { contentType })`}),` и удаляет объекты через `,c.jsx(t.code,{children:`delete({ ignoreNotFound: true })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый ленивый клиент`}),` — принимает готовый `,c.jsx(t.code,{children:`Storage`}),` или `,c.jsx(t.code,{children:`storageOptions`}),`, безопасно создавая один общий экземпляр при конкурентных вызовах.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`publicUrl`}),`, изоляции `,c.jsx(t.code,{children:`prefix`}),` и 404`]}),` — наследует строгий контроль `,c.jsx(t.code,{children:`prefix`}),`, нормализацию RFC 2397 data URL и `,c.jsx(t.code,{children:`publicUrl`}),` от `,c.jsx(t.code,{children:`CmsFileAbstract`}),`, игнорируя `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NotFound`}),` при удалении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly bucketName: string`}),` — очищенное имя целевого бакета Google Cloud Storage.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly storageOptions?: StorageOptions`}),` — необязательные настройки `,c.jsx(t.code,{children:`StorageOptions`}),` GCS для ленивой инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: Storage`}),` — кэшированный экземпляр клиента Google Cloud `,c.jsx(t.code,{children:`Storage`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsfilegoogle`,children:c.jsx(t.code,{children:`new CmsFileGoogle`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует файловый провайдер Google Cloud Storage и проверяет `,c.jsx(t.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileGoogleOptions`}),` — целевой бакет GCS, необязательные `,c.jsx(t.code,{children:`prefix`}),`/`,c.jsx(t.code,{children:`publicUrl`}),` и необязательные `,c.jsx(t.code,{children:`client`}),` или `,c.jsx(t.code,{children:`storageOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsFileGoogle`}),` — настроенный экземпляр файлового провайдера GCS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileGoogle, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileGoogle({
  bucket: process.env.GCS_BUCKET!,
  prefix: 'media',
  publicUrl: \`https://storage.googleapis.com/\${process.env.GCS_BUCKET}\`,
  storageOptions: { projectId: process.env.GCP_PROJECT_ID }
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в публичный URL или нормализованный ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — нормализует и загружает бинарный файл в GCS, возвращая его ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет объект из GCS, игнорируя отсутствующие объекты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ add, remove, get }`}),` для `,c.jsx(t.code,{children:`CmsFile.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getBucket(): Promise<Bucket>`}),` — возвращает объект целевого бакета `,c.jsx(t.code,{children:`Bucket`}),` для `,c.jsx(t.code,{children:`this.bucketName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<Storage>`}),` — возвращает переданный `,c.jsx(t.code,{children:`Storage`}),` или лениво импортирует `,c.jsx(t.code,{children:`@google-cloud/storage`}),` и создаёт единый экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — удаляет `,c.jsx(t.code,{children:`fileKey`}),` с `,c.jsx(t.code,{children:`{ ignoreNotFound: true }`}),`, игнорируя ответы `,c.jsx(t.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — сохраняет байты через zero-copy представление `,c.jsx(t.code,{children:`Buffer`}),` с `,c.jsx(t.code,{children:`{ contentType }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsfilegoogleoptions`,children:`CmsFileGoogleOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bucket: string`}),` — имя целевого бакета Google Cloud Storage (обязательное, непустое).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции файлов в общих бакетах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: Storage`}),` — необязательный готовый экземпляр `,c.jsx(t.code,{children:`Storage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageOptions?: StorageOptions`}),` — необязательные параметры `,c.jsx(t.code,{children:`StorageOptions`}),` для ленивой инициализации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileGoogle`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};