import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileAmazon - Файловый провайдер Amazon S3`}),`
`,c.jsx(n.h1,{id:`класс-cmsfileamazon`,children:`Класс CmsFileAmazon`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsFileAmazon`}),` наследуется от `,c.jsx(n.code,{children:`CmsFileAbstract`}),` и реализует `,c.jsx(n.code,{children:`CmsFileProvider`}),` поверх `,c.jsx(n.strong,{children:`Amazon S3`}),` (и S3-совместимых объектных хранилищ) с использованием опциональной peer-зависимости `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с AWS SDK v3`}),` — лениво импортирует `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`, загружает бинарные файлы через `,c.jsx(n.code,{children:`PutObjectCommand`}),` с определённым MIME `,c.jsx(n.code,{children:`ContentType`}),` и удаляет объекты через `,c.jsx(n.code,{children:`DeleteObjectCommand`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый ленивый клиент`}),` — принимает готовый `,c.jsx(n.code,{children:`client`}),` или `,c.jsx(n.code,{children:`clientConfig`}),`, безопасно создавая один общий `,c.jsx(n.code,{children:`S3Client`}),` даже при конкурентных вызовах и сбрасывая кэш промиса SDK при ошибке загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`publicUrl`}),`, изоляции `,c.jsx(n.code,{children:`prefix`}),` и 404`]}),` — наследует строгий контроль `,c.jsx(n.code,{children:`prefix`}),`, нормализацию RFC 2397 data URL и `,c.jsx(n.code,{children:`publicUrl`}),` от `,c.jsx(n.code,{children:`CmsFileAbstract`}),`, игнорируя `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),` при удалении.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`свойства-и-конструктор`,children:`Свойства и конструктор`}),`
`,c.jsx(n.h3,{id:`защищённые-свойства`,children:`Защищённые свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly bucket: string`}),` — очищенное имя целевого бакета S3.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly clientConfig?: S3ClientConfig`}),` — необязательные настройки `,c.jsx(n.code,{children:`S3ClientConfig`}),` AWS SDK v3 для ленивой инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: S3Client`}),` — кэшированный экземпляр `,c.jsx(n.code,{children:`S3Client`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected sdkPromise?: Promise<AwsSdkS3Module>`}),` — кэшированный промис динамического импорта `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsfileamazon`,children:c.jsx(n.code,{children:`new CmsFileAmazon`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует файловый провайдер Amazon S3 и проверяет `,c.jsx(n.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileAmazonOptions`}),` — целевой бакет S3, необязательные `,c.jsx(n.code,{children:`prefix`}),`/`,c.jsx(n.code,{children:`publicUrl`}),` и необязательные `,c.jsx(n.code,{children:`client`}),` или `,c.jsx(n.code,{children:`clientConfig`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsFileAmazon`}),` — настроенный экземпляр файлового провайдера S3.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileAmazon, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileAmazon({
  bucket: process.env.AWS_S3_BUCKET!,
  prefix: 'media',
  publicUrl: process.env.CDN_URL,
  clientConfig: { region: process.env.AWS_REGION }
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract`,children:[`Публичный интерфейс (унаследован от `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в публичный URL или нормализованный ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — нормализует и загружает бинарный файл в S3, возвращая его ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет объект из S3, игнорируя `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ add, remove, get }`}),` для `,c.jsx(n.code,{children:`CmsFile.init()`}),` или `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<S3Client>`}),` — возвращает переданный `,c.jsx(n.code,{children:`S3Client`}),` или лениво создаёт единый экземпляр из `,c.jsx(n.code,{children:`clientConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getSdk(): Promise<AwsSdkS3Module>`}),` — лениво импортирует `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` через `,c.jsx(n.code,{children:`loadSdk()`}),`, кэшируя модуль и очищая кэш при ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — отправляет `,c.jsx(n.code,{children:`DeleteObjectCommand`}),` для `,c.jsx(n.code,{children:`fileKey`}),`, игнорируя ответы `,c.jsx(n.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — отправляет `,c.jsx(n.code,{children:`PutObjectCommand`}),` с `,c.jsx(n.code,{children:`Bucket`}),`, `,c.jsx(n.code,{children:`Key`}),`, `,c.jsx(n.code,{children:`Body`}),` и `,c.jsx(n.code,{children:`ContentType`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsfileamazonoptions`,children:`CmsFileAmazonOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bucket: string`}),` — имя целевого бакета S3 (обязательное, непустое).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — необязательный префикс ключей для изоляции файлов в общих бакетах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — необязательный публичный базовый URL для `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: S3Client`}),` — необязательный готовый `,c.jsx(n.code,{children:`S3Client`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clientConfig?: S3ClientConfig`}),` — необязательные параметры `,c.jsx(n.code,{children:`S3ClientConfig`}),` для ленивой инициализации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};