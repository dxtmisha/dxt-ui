import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/5. Files & Key-Value Storage`}),`
`,c.jsx(t.h1,{id:`files--key-value-storage`,children:`Files & Key-Value Storage`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` provides unified provider abstractions (`,c.jsx(t.code,{children:`CmsProviderAbstract`}),`) for both file storage and key-value caching/rate-limiting backends.`]}),`
`,c.jsxs(t.h2,{id:`file-storage-cmsfile`,children:[`File Storage (`,c.jsx(t.code,{children:`CmsFile`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsFile`}),` delegates file upload, retrieval, URL generation, and deletion to pluggable adapters extending `,c.jsx(t.code,{children:`CmsFileAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileLocal`}),` — local filesystem storage`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAmazon`}),` — Amazon S3 compatible storage`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — Cloudflare R2 storage`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsFile, CmsFileLocal } from '@dxtmisha/cms-api'

CmsFile.init(new CmsFileLocal({ directory: './uploads', publicUrl: '/uploads' }))
`})}),`
`,c.jsxs(t.h2,{id:`key-value-storage-cmsstorage`,children:[`Key-Value Storage (`,c.jsx(t.code,{children:`CmsStorage`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsStorage`}),` provides a unified async key-value interface (`,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`clear`}),`) used by `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`, `,c.jsx(t.code,{children:`CmsVerification`}),`, and custom server state:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageLocal`}),` — in-memory / local storage adapter`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — Cloudflare Workers KV adapter`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`verification-codes-cmsverification`,children:[`Verification Codes (`,c.jsx(t.code,{children:`CmsVerification`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsVerification`}),` generates, stores (via `,c.jsx(t.code,{children:`CmsStorage`}),`), and validates temporary verification codes with expiration and attempt limits.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};