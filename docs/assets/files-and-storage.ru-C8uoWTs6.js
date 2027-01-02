import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/5. Файлы и хранилища`}),`
`,c.jsx(t.h1,{id:`файлы-и-хранилища`,children:`Файлы и хранилища`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` предоставляет единую архитектуру провайдеров (`,c.jsx(t.code,{children:`CmsProviderAbstract`}),`) для работы с файлами и key-value хранилищами.`]}),`
`,c.jsxs(t.h2,{id:`файловые-провайдеры-cmsfile`,children:[`Файловые провайдеры (`,c.jsx(t.code,{children:`CmsFile`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsFile`}),` делегирует загрузку, чтение, получение URL и удаление файлов подключаемым адаптерам на базе `,c.jsx(t.code,{children:`CmsFileAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileLocal`}),` — локальная файловая система`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAmazon`}),` — хранилище Amazon S3`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — хранилище Cloudflare R2`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsFile, CmsFileLocal } from '@dxtmisha/cms-api'

CmsFile.init(new CmsFileLocal({ directory: './uploads', publicUrl: '/uploads' }))
`})}),`
`,c.jsxs(t.h2,{id:`key-value-хранилища-cmsstorage`,children:[`Key-Value хранилища (`,c.jsx(t.code,{children:`CmsStorage`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsStorage`}),` предоставляет единый асинхронный интерфейс (`,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`clear`}),`), который используется в `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`, `,c.jsx(t.code,{children:`CmsVerification`}),` и пользовательском коде:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageLocal`}),` — локальное хранилище в памяти`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — адаптер для Cloudflare Workers KV`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`коды-подтверждения-cmsverification`,children:[`Коды подтверждения (`,c.jsx(t.code,{children:`CmsVerification`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsVerification`}),` генерирует, сохраняет (через `,c.jsx(t.code,{children:`CmsStorage`}),`) и проверяет одноразовые коды подтверждения с ограничением времени жизни и числа попыток.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};