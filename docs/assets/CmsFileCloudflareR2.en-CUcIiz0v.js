import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsFileCloudflareR2 - Cloudflare R2 File Provider`}),`
`,c.jsx(t.h1,{id:`cmsfilecloudflarer2-class`,children:`CmsFileCloudflareR2 Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` class extends `,c.jsx(t.code,{children:`CmsFileAmazon`}),` to provide a turnkey `,c.jsx(t.strong,{children:`Cloudflare R2`}),` binary/media file storage adapter using `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` with automatic hostname-validated R2 endpoint resolution (`,c.jsx(t.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`) and `,c.jsx(t.code,{children:`'auto'`}),` region defaults.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic R2 Endpoint & Region`}),` — validates `,c.jsx(t.code,{children:`accountId`}),` against `,c.jsx(t.code,{children:`^[a-zA-Z0-9-]+$`}),` to prevent hostname injection, builds the R2 endpoint automatically, and defaults `,c.jsx(t.code,{children:`region`}),` to `,c.jsx(t.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Direct Credential Shorthand`}),` — trims and applies non-empty `,c.jsx(t.code,{children:`accessKeyId`}),` / `,c.jsx(t.code,{children:`secretAccessKey`}),` while honoring explicit `,c.jsx(t.code,{children:`clientConfig.credentials`}),`, custom `,c.jsx(t.code,{children:`clientConfig.endpoint`}),`, or a pre-configured `,c.jsx(t.code,{children:`client`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Full `,c.jsx(t.code,{children:`CmsFileAbstract`}),` & `,c.jsx(t.code,{children:`CmsFileAmazon`}),` Compatibility`]}),` — uploads binary files with MIME types, enforces strict `,c.jsx(t.code,{children:`prefix`}),` isolation, resolves `,c.jsx(t.code,{children:`publicUrl`}),`, and binds `,c.jsx(t.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmsfilecloudflarer2`,children:c.jsx(t.code,{children:`new CmsFileCloudflareR2`})}),`
`,c.jsxs(t.p,{children:[`Initializes the Cloudflare R2 file storage provider, resolves its S3-compatible `,c.jsx(t.code,{children:`clientConfig`}),`, and validates `,c.jsx(t.code,{children:`options.bucket`}),` and `,c.jsx(t.code,{children:`accountId`}),` (when neither `,c.jsx(t.code,{children:`client`}),` nor `,c.jsx(t.code,{children:`clientConfig.endpoint`}),` is provided).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileCloudflareR2Options`}),` — Target R2 bucket, `,c.jsx(t.code,{children:`accountId`}),` (or custom `,c.jsx(t.code,{children:`clientConfig.endpoint`}),` / `,c.jsx(t.code,{children:`client`}),`), optional credentials, `,c.jsx(t.code,{children:`prefix`}),`, and `,c.jsx(t.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — Configured Cloudflare R2 file provider instance.`]}),`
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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.h3,{id:`public-interface-inherited-from-cmsfileabstract--cmsfileamazon`,children:[`Public Interface (Inherited from `,c.jsx(t.code,{children:`CmsFileAbstract`}),` / `,c.jsx(t.code,{children:`CmsFileAmazon`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key into a public URL or normalized key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Normalizes and uploads binary bytes to Cloudflare R2, returning the stored key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes the object from Cloudflare R2, ignoring `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(t.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(t.code,{children:`CmsFile.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-static-methods`,children:`Protected Static Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static resolveClientConfig(options: CmsFileCloudflareR2Options): S3ClientConfig`}),` — Builds the non-mutated S3-compatible `,c.jsx(t.code,{children:`clientConfig`}),` for Cloudflare R2, validating `,c.jsx(t.code,{children:`accountId`}),` and resolving `,c.jsx(t.code,{children:`endpoint`}),`, `,c.jsx(t.code,{children:`region`}),`, and `,c.jsx(t.code,{children:`credentials`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsfilecloudflarer2options`,children:`CmsFileCloudflareR2Options`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsFileAmazonOptions`}),` (`,c.jsx(t.code,{children:`bucket`}),`, `,c.jsx(t.code,{children:`prefix?`}),`, `,c.jsx(t.code,{children:`publicUrl?`}),`, `,c.jsx(t.code,{children:`client?`}),`, `,c.jsx(t.code,{children:`clientConfig?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accountId?: string`}),` — Cloudflare account identifier used to build `,c.jsx(t.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accessKeyId?: string`}),` — Optional R2 access key ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secretAccessKey?: string`}),` — Optional R2 secret access key.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};