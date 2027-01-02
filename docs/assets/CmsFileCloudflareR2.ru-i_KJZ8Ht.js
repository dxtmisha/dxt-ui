import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileCloudflareR2 - Файловый провайдер Cloudflare R2`}),`
`,c.jsx(t.h1,{id:`класс-cmsfilecloudflarer2`,children:`Класс CmsFileCloudflareR2`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` наследуется от `,c.jsx(t.code,{children:`CmsFileAmazon`}),` и предоставляет готовый адаптер файлового хранилища для `,c.jsx(t.strong,{children:`Cloudflare R2`}),` на базе `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` с автоматическим вычислением проверенного R2 endpoint (`,c.jsx(t.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`) и регионом `,c.jsx(t.code,{children:`'auto'`}),`.`]}),`
`,c.jsx(t.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автонастройка R2 endpoint и региона`}),` — валидирует `,c.jsx(t.code,{children:`accountId`}),` по `,c.jsx(t.code,{children:`^[a-zA-Z0-9-]+$`}),` (защита от инъекции хоста), автоматически формирует R2 endpoint и задаёт `,c.jsx(t.code,{children:`region: 'auto'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удобная передача ключей`}),` — обрезает пробелы и применяет непустые `,c.jsx(t.code,{children:`accessKeyId`}),` / `,c.jsx(t.code,{children:`secretAccessKey`}),`, отдавая приоритет `,c.jsx(t.code,{children:`clientConfig.credentials`}),`, пользовательскому `,c.jsx(t.code,{children:`clientConfig.endpoint`}),` или готовому `,c.jsx(t.code,{children:`client`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Полная совместимость с `,c.jsx(t.code,{children:`CmsFileAbstract`}),` и `,c.jsx(t.code,{children:`CmsFileAmazon`})]}),` — загружает бинарные файлы с MIME-типами, обеспечивает изоляцию `,c.jsx(t.code,{children:`prefix`}),`, поддерживает `,c.jsx(t.code,{children:`publicUrl`}),` и `,c.jsx(t.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmsfilecloudflarer2`,children:c.jsx(t.code,{children:`new CmsFileCloudflareR2`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует файловый провайдер Cloudflare R2, формирует S3-совместимую конфигурацию `,c.jsx(t.code,{children:`clientConfig`}),` и валидирует `,c.jsx(t.code,{children:`options.bucket`}),` и `,c.jsx(t.code,{children:`accountId`}),` (если не переданы `,c.jsx(t.code,{children:`client`}),` или `,c.jsx(t.code,{children:`clientConfig.endpoint`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileCloudflareR2Options`}),` — целевой бакет R2, `,c.jsx(t.code,{children:`accountId`}),` (или `,c.jsx(t.code,{children:`clientConfig.endpoint`}),` / `,c.jsx(t.code,{children:`client`}),`), необязательные ключи доступа, `,c.jsx(t.code,{children:`prefix`}),` и `,c.jsx(t.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — настроенный экземпляр файлового провайдера Cloudflare R2.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileCloudflareR2, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileCloudflareR2({
  bucket: process.env.R2_BUCKET!,
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  publicUrl: process.env.R2_PUBLIC_URL
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract--cmsfileamazon`,children:[`Публичный интерфейс (унаследован от `,c.jsx(t.code,{children:`CmsFileAbstract`}),` / `,c.jsx(t.code,{children:`CmsFileAmazon`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в публичный URL или нормализованный ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — нормализует и загружает бинарный файл в Cloudflare R2, возвращая его ключ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет объект из Cloudflare R2, игнорируя `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(t.code,{children:`{ add, remove, get }`}),` для `,c.jsx(t.code,{children:`CmsFile.init()`}),` или `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-статические-методы`,children:`Защищённые статические методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static resolveClientConfig(options: CmsFileCloudflareR2Options): S3ClientConfig`}),` — формирует S3-совместимую конфигурацию `,c.jsx(t.code,{children:`clientConfig`}),` для Cloudflare R2 без мутации входных данных, проверяя `,c.jsx(t.code,{children:`accountId`}),` и вычисляя `,c.jsx(t.code,{children:`endpoint`}),`, `,c.jsx(t.code,{children:`region`}),` и `,c.jsx(t.code,{children:`credentials`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsfilecloudflarer2options`,children:`CmsFileCloudflareR2Options`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsFileAmazonOptions`}),` (`,c.jsx(t.code,{children:`bucket`}),`, `,c.jsx(t.code,{children:`prefix?`}),`, `,c.jsx(t.code,{children:`publicUrl?`}),`, `,c.jsx(t.code,{children:`client?`}),`, `,c.jsx(t.code,{children:`clientConfig?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accountId?: string`}),` — идентификатор аккаунта Cloudflare для формирования `,c.jsx(t.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accessKeyId?: string`}),` — необязательный идентификатор ключа доступа R2.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secretAccessKey?: string`}),` — необязательный секретный ключ доступа R2.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};