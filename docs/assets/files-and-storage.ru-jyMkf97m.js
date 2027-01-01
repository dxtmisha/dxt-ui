import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/5. Файлы и хранилища`}),`
`,c.jsx(n.h1,{id:`файлы-и-хранилища`,children:`Файлы и хранилища`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` предоставляет единую архитектуру провайдеров (`,c.jsx(n.code,{children:`CmsProviderAbstract`}),`) для работы с файлами и key-value хранилищами.`]}),`
`,c.jsxs(n.h2,{id:`файловые-провайдеры-cmsfile`,children:[`Файловые провайдеры (`,c.jsx(n.code,{children:`CmsFile`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsFile`}),` делегирует загрузку, чтение, получение URL и удаление файлов подключаемым адаптерам на базе `,c.jsx(n.code,{children:`CmsFileAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileLocal`}),` — локальная файловая система`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAmazon`}),` — хранилище Amazon S3`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — хранилище Cloudflare R2`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsFile, CmsFileLocal } from '@dxtmisha/cms-api'

CmsFile.init(new CmsFileLocal({ directory: './uploads', publicUrl: '/uploads' }))
`})}),`
`,c.jsxs(n.h2,{id:`key-value-хранилища-cmsstorage`,children:[`Key-Value хранилища (`,c.jsx(n.code,{children:`CmsStorage`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsStorage`}),` предоставляет единый асинхронный интерфейс (`,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`clear`}),`), который используется в `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`, `,c.jsx(n.code,{children:`CmsVerification`}),` и пользовательском коде:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageLocal`}),` — локальное хранилище в памяти`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — адаптер для Cloudflare Workers KV`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`коды-подтверждения-cmsverification`,children:[`Коды подтверждения (`,c.jsx(n.code,{children:`CmsVerification`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsVerification`}),` генерирует, сохраняет (через `,c.jsx(n.code,{children:`CmsStorage`}),`) и проверяет одноразовые коды подтверждения с ограничением времени жизни и числа попыток.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};