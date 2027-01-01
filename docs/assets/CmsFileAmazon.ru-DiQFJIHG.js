import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileAmazon - Файловый провайдер Amazon S3`}),`
`,c.jsx(t.h1,{id:`класс-cmsfileamazon`,children:`Класс CmsFileAmazon`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsFileAmazon`}),` наследуется от `,c.jsx(t.code,{children:`CmsFileAbstract`}),` и реализует `,c.jsx(t.code,{children:`CmsFileProvider`}),` поверх `,c.jsx(t.strong,{children:`Amazon S3`}),` (и S3-совместимых объектных хранилищ) с использованием опциональной peer-зависимости `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с AWS SDK v3`}),` — лениво импортирует `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`, загружает бинарные файлы через `,c.jsx(t.code,{children:`PutObjectCommand`}),` с определённым MIME `,c.jsx(t.code,{children:`ContentType`}),` и удаляет объекты через `,c.jsx(t.code,{children:`DeleteObjectCommand`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый ленивый клиент`}),` — принимает готовый `,c.jsx(t.code,{children:`client`}),` или `,c.jsx(t.code,{children:`clientConfig`}),`, безопасно создавая один общий `,c.jsx(t.code,{children:`S3Client`}),` даже при конкурентных вызовах и сбрасывая кэш промиса SDK при ошибке загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`publicUrl`}),`, изоляции `,c.jsx(t.code,{children:`prefix`}),` и 404`]}),` — наследует строгий контроль `,c.jsx(t.code,{children:`prefix`}),`, нормализацию RFC 2397 data URL и `,c.jsx(t.code,{children:`publicUrl`}),` от `,c.jsx(t.code,{children:`CmsFileAbstract`}),`, игнорируя `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),` при удалении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(t.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly bucket: string`}),` — очищенное имя целевого бакета S3.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly clientConfig?: S3ClientConfig`}),` — необязательные настройки `,c.jsx(t.code,{children:`S3ClientConfig`}),` AWS SDK v3 для ленивой инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: S3Client`}),` — кэшированный экземпляр `,c.jsx(t.code,{children:`S3Client`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected sdkPromise?: Promise<AwsSdkS3Module>`}),` — кэшированный промис динамического импорта `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsfileamazon`,children:c.jsx(t.code,{children:`new CmsFileAmazon`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует файловый провайдер Amazon S3 и проверяет `,c.jsx(t.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileAmazonOptions`}),` — целевой бакет S3, необязательные `,c.jsx(t.code,{children:`prefix`}),`/`,c.jsx(t.code,{children:`publicUrl`}),` и необязательные `,c.jsx(t.code,{children:`client`}),` или `,c.jsx(t.code,{children:`clientConfig`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsFileAmazon`}),` — настроенный экземпляр файлового провайдера S3.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileAmazon, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileAmazon({
  bucket: process.env.AWS_S3_BUCKET!,
  prefix: 'media',
  publicUrl: process.env.CDN_URL,
  clientConfig: { region: process.env.AWS_REGION }
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в публичный URL или нормализованный ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — нормализует и загружает бинарный файл в S3, возвращая его ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет объект из S3, игнорируя `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ add, remove, get }`}),` для `,c.jsx(t.code,{children:`CmsFile.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<S3Client>`}),` — возвращает переданный `,c.jsx(t.code,{children:`S3Client`}),` или лениво создаёт единый экземпляр из `,c.jsx(t.code,{children:`clientConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getSdk(): Promise<AwsSdkS3Module>`}),` — лениво импортирует `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` через `,c.jsx(t.code,{children:`loadSdk()`}),`, кэшируя модуль и очищая кэш при ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — отправляет `,c.jsx(t.code,{children:`DeleteObjectCommand`}),` для `,c.jsx(t.code,{children:`fileKey`}),`, игнорируя ответы `,c.jsx(t.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — отправляет `,c.jsx(t.code,{children:`PutObjectCommand`}),` с `,c.jsx(t.code,{children:`Bucket`}),`, `,c.jsx(t.code,{children:`Key`}),`, `,c.jsx(t.code,{children:`Body`}),` и `,c.jsx(t.code,{children:`ContentType`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsfileamazonoptions`,children:`CmsFileAmazonOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bucket: string`}),` — имя целевого бакета S3 (обязательное, непустое).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции файлов в общих бакетах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: S3Client`}),` — необязательный готовый `,c.jsx(t.code,{children:`S3Client`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clientConfig?: S3ClientConfig`}),` — необязательные параметры `,c.jsx(t.code,{children:`S3ClientConfig`}),` для ленивой инициализации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};