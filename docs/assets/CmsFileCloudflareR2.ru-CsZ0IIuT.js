import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsFileCloudflareR2 - Файловый провайдер Cloudflare R2`}),`
`,c.jsx(n.h1,{id:`класс-cmsfilecloudflarer2`,children:`Класс CmsFileCloudflareR2`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` наследуется от `,c.jsx(n.code,{children:`CmsFileAmazon`}),` и предоставляет готовый адаптер файлового хранилища для `,c.jsx(n.strong,{children:`Cloudflare R2`}),` на базе `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` с автоматическим вычислением проверенного R2 endpoint (`,c.jsx(n.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`) и регионом `,c.jsx(n.code,{children:`'auto'`}),`.`]}),`
`,c.jsx(n.h2,{id:`основные-возможности`,children:`Основные возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автонастройка R2 endpoint и региона`}),` — валидирует `,c.jsx(n.code,{children:`accountId`}),` по `,c.jsx(n.code,{children:`^[a-zA-Z0-9-]+$`}),` (защита от инъекции хоста), автоматически формирует R2 endpoint и задаёт `,c.jsx(n.code,{children:`region: 'auto'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удобная передача ключей`}),` — обрезает пробелы и применяет непустые `,c.jsx(n.code,{children:`accessKeyId`}),` / `,c.jsx(n.code,{children:`secretAccessKey`}),`, отдавая приоритет `,c.jsx(n.code,{children:`clientConfig.credentials`}),`, пользовательскому `,c.jsx(n.code,{children:`clientConfig.endpoint`}),` или готовому `,c.jsx(n.code,{children:`client`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Полная совместимость с `,c.jsx(n.code,{children:`CmsFileAbstract`}),` и `,c.jsx(n.code,{children:`CmsFileAmazon`})]}),` — загружает бинарные файлы с MIME-типами, обеспечивает изоляцию `,c.jsx(n.code,{children:`prefix`}),`, поддерживает `,c.jsx(n.code,{children:`publicUrl`}),` и `,c.jsx(n.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmsfilecloudflarer2`,children:c.jsx(n.code,{children:`new CmsFileCloudflareR2`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует файловый провайдер Cloudflare R2, формирует S3-совместимую конфигурацию `,c.jsx(n.code,{children:`clientConfig`}),` и валидирует `,c.jsx(n.code,{children:`options.bucket`}),` и `,c.jsx(n.code,{children:`accountId`}),` (если не переданы `,c.jsx(n.code,{children:`client`}),` или `,c.jsx(n.code,{children:`clientConfig.endpoint`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileCloudflareR2Options`}),` — целевой бакет R2, `,c.jsx(n.code,{children:`accountId`}),` (или `,c.jsx(n.code,{children:`clientConfig.endpoint`}),` / `,c.jsx(n.code,{children:`client`}),`), необязательные ключи доступа, `,c.jsx(n.code,{children:`prefix`}),` и `,c.jsx(n.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — настроенный экземпляр файлового провайдера Cloudflare R2.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileCloudflareR2, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileCloudflareR2({
  bucket: process.env.R2_BUCKET!,
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  publicUrl: process.env.R2_PUBLIC_URL
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.h3,{id:`публичный-интерфейс-унаследован-от-cmsfileabstract--cmsfileamazon`,children:[`Публичный интерфейс (унаследован от `,c.jsx(n.code,{children:`CmsFileAbstract`}),` / `,c.jsx(n.code,{children:`CmsFileAmazon`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — преобразует ключ файла в публичный URL или нормализованный ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — нормализует и загружает бинарный файл в Cloudflare R2, возвращая его ключ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — удаляет объект из Cloudflare R2, игнорируя `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — возвращает привязанные обработчики `,c.jsx(n.code,{children:`{ add, remove, get }`}),` для `,c.jsx(n.code,{children:`CmsFile.init()`}),` или `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-статические-методы`,children:`Защищённые статические методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static resolveClientConfig(options: CmsFileCloudflareR2Options): S3ClientConfig`}),` — формирует S3-совместимую конфигурацию `,c.jsx(n.code,{children:`clientConfig`}),` для Cloudflare R2 без мутации входных данных, проверяя `,c.jsx(n.code,{children:`accountId`}),` и вычисляя `,c.jsx(n.code,{children:`endpoint`}),`, `,c.jsx(n.code,{children:`region`}),` и `,c.jsx(n.code,{children:`credentials`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsfilecloudflarer2options`,children:`CmsFileCloudflareR2Options`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsFileAmazonOptions`}),` (`,c.jsx(n.code,{children:`bucket`}),`, `,c.jsx(n.code,{children:`prefix?`}),`, `,c.jsx(n.code,{children:`publicUrl?`}),`, `,c.jsx(n.code,{children:`client?`}),`, `,c.jsx(n.code,{children:`clientConfig?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accountId?: string`}),` — идентификатор аккаунта Cloudflare для формирования `,c.jsx(n.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accessKeyId?: string`}),` — необязательный идентификатор ключа доступа R2.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secretAccessKey?: string`}),` — необязательный секретный ключ доступа R2.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`иерархия-наследования`,children:`Иерархия наследования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};