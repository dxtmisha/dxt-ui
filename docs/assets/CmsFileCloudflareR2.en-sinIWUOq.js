import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsFileCloudflareR2 - Cloudflare R2 File Provider`}),`
`,c.jsx(n.h1,{id:`cmsfilecloudflarer2-class`,children:`CmsFileCloudflareR2 Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` class extends `,c.jsx(n.code,{children:`CmsFileAmazon`}),` to provide a turnkey `,c.jsx(n.strong,{children:`Cloudflare R2`}),` binary/media file storage adapter using `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` with automatic hostname-validated R2 endpoint resolution (`,c.jsx(n.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`) and `,c.jsx(n.code,{children:`'auto'`}),` region defaults.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic R2 Endpoint & Region`}),` — validates `,c.jsx(n.code,{children:`accountId`}),` against `,c.jsx(n.code,{children:`^[a-zA-Z0-9-]+$`}),` to prevent hostname injection, builds the R2 endpoint automatically, and defaults `,c.jsx(n.code,{children:`region`}),` to `,c.jsx(n.code,{children:`'auto'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Direct Credential Shorthand`}),` — trims and applies non-empty `,c.jsx(n.code,{children:`accessKeyId`}),` / `,c.jsx(n.code,{children:`secretAccessKey`}),` while honoring explicit `,c.jsx(n.code,{children:`clientConfig.credentials`}),`, custom `,c.jsx(n.code,{children:`clientConfig.endpoint`}),`, or a pre-configured `,c.jsx(n.code,{children:`client`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Full `,c.jsx(n.code,{children:`CmsFileAbstract`}),` & `,c.jsx(n.code,{children:`CmsFileAmazon`}),` Compatibility`]}),` — uploads binary files with MIME types, enforces strict `,c.jsx(n.code,{children:`prefix`}),` isolation, resolves `,c.jsx(n.code,{children:`publicUrl`}),`, and binds `,c.jsx(n.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmsfilecloudflarer2`,children:c.jsx(n.code,{children:`new CmsFileCloudflareR2`})}),`
`,c.jsxs(n.p,{children:[`Initializes the Cloudflare R2 file storage provider, resolves its S3-compatible `,c.jsx(n.code,{children:`clientConfig`}),`, and validates `,c.jsx(n.code,{children:`options.bucket`}),` and `,c.jsx(n.code,{children:`accountId`}),` (when neither `,c.jsx(n.code,{children:`client`}),` nor `,c.jsx(n.code,{children:`clientConfig.endpoint`}),` is provided).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileCloudflareR2Options`}),` — Target R2 bucket, `,c.jsx(n.code,{children:`accountId`}),` (or custom `,c.jsx(n.code,{children:`clientConfig.endpoint`}),` / `,c.jsx(n.code,{children:`client`}),`), optional credentials, `,c.jsx(n.code,{children:`prefix`}),`, and `,c.jsx(n.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — Configured Cloudflare R2 file provider instance.`]}),`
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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.h3,{id:`public-interface-inherited-from-cmsfileabstract--cmsfileamazon`,children:[`Public Interface (Inherited from `,c.jsx(n.code,{children:`CmsFileAbstract`}),` / `,c.jsx(n.code,{children:`CmsFileAmazon`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key into a public URL or normalized key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Normalizes and uploads binary bytes to Cloudflare R2, returning the stored key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes the object from Cloudflare R2, ignoring `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(n.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(n.code,{children:`CmsFile.init()`}),` or `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-static-methods`,children:`Protected Static Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static resolveClientConfig(options: CmsFileCloudflareR2Options): S3ClientConfig`}),` — Builds the non-mutated S3-compatible `,c.jsx(n.code,{children:`clientConfig`}),` for Cloudflare R2, validating `,c.jsx(n.code,{children:`accountId`}),` and resolving `,c.jsx(n.code,{children:`endpoint`}),`, `,c.jsx(n.code,{children:`region`}),`, and `,c.jsx(n.code,{children:`credentials`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsfilecloudflarer2options`,children:`CmsFileCloudflareR2Options`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsFileAmazonOptions`}),` (`,c.jsx(n.code,{children:`bucket`}),`, `,c.jsx(n.code,{children:`prefix?`}),`, `,c.jsx(n.code,{children:`publicUrl?`}),`, `,c.jsx(n.code,{children:`client?`}),`, `,c.jsx(n.code,{children:`clientConfig?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accountId?: string`}),` — Cloudflare account identifier used to build `,c.jsx(n.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accessKeyId?: string`}),` — Optional R2 access key ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secretAccessKey?: string`}),` — Optional R2 secret access key.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};