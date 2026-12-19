import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/5. Lưu trữ Tệp tin & Key-Value`}),`
`,c.jsx(n.h1,{id:`lưu-trữ-tệp-tin--key-value`,children:`Lưu trữ Tệp tin & Key-Value`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` cung cấp kiến trúc provider thống nhất (`,c.jsx(n.code,{children:`CmsProviderAbstract`}),`) cho cả lưu trữ tệp tin và bộ nhớ đệm key-value.`]}),`
`,c.jsxs(n.h2,{id:`lưu-trữ-tệp-tin-cmsfile`,children:[`Lưu trữ Tệp tin (`,c.jsx(n.code,{children:`CmsFile`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsFile`}),` ủy quyền tải lên, đọc, tạo URL và xóa tệp cho các bộ chuyển đổi kế thừa `,c.jsx(n.code,{children:`CmsFileAbstract`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileLocal`}),` — hệ thống tệp cục bộ`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAmazon`}),` — lưu trữ tương thích Amazon S3`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — lưu trữ Cloudflare R2`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsFile, CmsFileLocal } from '@dxtmisha/cms-api'

CmsFile.init(new CmsFileLocal({ baseDir: './uploads', publicUrl: '/uploads' }))
`})}),`
`,c.jsxs(n.h2,{id:`lưu-trữ-key-value-cmsstorage`,children:[`Lưu trữ Key-Value (`,c.jsx(n.code,{children:`CmsStorage`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsStorage`}),` cung cấp giao diện bất đồng bộ thống nhất (`,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`clear`}),`) được dùng bởi `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),`, `,c.jsx(n.code,{children:`CmsVerification`}),` và logic máy chủ tùy chỉnh:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageLocal`}),` — lưu trữ cục bộ trong bộ nhớ`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — bộ chuyển đổi Cloudflare Workers KV`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`mã-xác-minh-cmsverification`,children:[`Mã xác minh (`,c.jsx(n.code,{children:`CmsVerification`}),`)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsVerification`}),` tạo, lưu trữ (qua `,c.jsx(n.code,{children:`CmsStorage`}),`) và xác thực mã xác minh tạm thời kèm thời hạn và giới hạn số lần thử.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};