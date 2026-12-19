import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/5. Files & Key-Value Storage`}),`
`,c.jsx(n.h1,{id:`files--key-value-storage`,children:`Files & Key-Value Storage`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` provides unified provider abstractions (`,c.jsx(n.code,{children:`CmsProviderAbstract`}),`) for both file storage and key-value caching/rate-limiting backends.`]}),`
`,c.jsxs(n.h2,{id:`file-storage-cmsfile`,children:[`File Storage (`,c.jsx(n.code,{children:`CmsFile`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsFile`}),` delegates file upload, retrieval, URL generation, and deletion to pluggable adapters extending `,c.jsx(n.code,{children:`CmsFileAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileLocal`}),` — local filesystem storage`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAmazon`}),` — Amazon S3 compatible storage`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — Cloudflare R2 storage`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsFile, CmsFileLocal } from '@dxtmisha/cms-api'

CmsFile.init(new CmsFileLocal({ baseDir: './uploads', publicUrl: '/uploads' }))
`})}),`
`,c.jsxs(n.h2,{id:`key-value-storage-cmsstorage`,children:[`Key-Value Storage (`,c.jsx(n.code,{children:`CmsStorage`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsStorage`}),` provides a unified async key-value interface (`,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`clear`}),`) used by `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`, `,c.jsx(n.code,{children:`CmsVerification`}),`, and custom server state:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageLocal`}),` — in-memory / local storage adapter`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — Cloudflare Workers KV adapter`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`verification-codes-cmsverification`,children:[`Verification Codes (`,c.jsx(n.code,{children:`CmsVerification`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsVerification`}),` generates, stores (via `,c.jsx(n.code,{children:`CmsStorage`}),`), and validates temporary verification codes with expiration and attempt limits.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};