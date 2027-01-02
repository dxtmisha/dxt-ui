import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/5. Lưu trữ Tệp tin & Key-Value`}),`
`,c.jsx(t.h1,{id:`lưu-trữ-tệp-tin--key-value`,children:`Lưu trữ Tệp tin & Key-Value`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` cung cấp kiến trúc provider thống nhất (`,c.jsx(t.code,{children:`CmsProviderAbstract`}),`) cho cả lưu trữ tệp tin và bộ nhớ đệm key-value.`]}),`
`,c.jsxs(t.h2,{id:`lưu-trữ-tệp-tin-cmsfile`,children:[`Lưu trữ Tệp tin (`,c.jsx(t.code,{children:`CmsFile`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsFile`}),` ủy quyền tải lên, đọc, tạo URL và xóa tệp cho các bộ chuyển đổi kế thừa `,c.jsx(t.code,{children:`CmsFileAbstract`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileLocal`}),` — hệ thống tệp cục bộ`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAmazon`}),` — lưu trữ tương thích Amazon S3`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — lưu trữ Cloudflare R2`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsFile, CmsFileLocal } from '@dxtmisha/cms-api'

CmsFile.init(new CmsFileLocal({ directory: './uploads', publicUrl: '/uploads' }))
`})}),`
`,c.jsxs(t.h2,{id:`lưu-trữ-key-value-cmsstorage`,children:[`Lưu trữ Key-Value (`,c.jsx(t.code,{children:`CmsStorage`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsStorage`}),` cung cấp giao diện bất đồng bộ thống nhất (`,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`clear`}),`) được dùng bởi `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),`, `,c.jsx(t.code,{children:`CmsVerification`}),` và logic máy chủ tùy chỉnh:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageLocal`}),` — lưu trữ cục bộ trong bộ nhớ`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — bộ chuyển đổi Cloudflare Workers KV`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`mã-xác-minh-cmsverification`,children:[`Mã xác minh (`,c.jsx(t.code,{children:`CmsVerification`}),`)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsVerification`}),` tạo, lưu trữ (qua `,c.jsx(t.code,{children:`CmsStorage`}),`) và xác thực mã xác minh tạm thời kèm thời hạn và giới hạn số lần thử.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};