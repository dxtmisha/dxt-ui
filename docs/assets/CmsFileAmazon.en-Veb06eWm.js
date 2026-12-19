import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsFileAmazon - Amazon S3 File Provider`}),`
`,c.jsx(n.h1,{id:`cmsfileamazon-class`,children:`CmsFileAmazon Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsFileAmazon`}),` class extends `,c.jsx(n.code,{children:`CmsFileAbstract`}),` to implement a `,c.jsx(n.code,{children:`CmsFileProvider`}),` backed by `,c.jsx(n.strong,{children:`Amazon S3`}),` (and S3-compatible object storage services) using the optional `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` peer dependency.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Official AWS SDK v3 Integration`}),` — lazily imports `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`, uploads binary files via `,c.jsx(n.code,{children:`PutObjectCommand`}),` with resolved MIME `,c.jsx(n.code,{children:`ContentType`}),`, and deletes objects via `,c.jsx(n.code,{children:`DeleteObjectCommand`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Shared Lazy Client`}),` — accepts a pre-configured `,c.jsx(n.code,{children:`client`}),` or `,c.jsx(n.code,{children:`clientConfig`}),`, safely creating one shared `,c.jsx(n.code,{children:`S3Client`}),` across concurrent calls and resetting cached SDK promises on transient import failures.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Public URL, Prefix Isolation & 404 Safety`}),` — inherits strict `,c.jsx(n.code,{children:`prefix`}),` containment, RFC 2397 data URL normalization, and `,c.jsx(n.code,{children:`publicUrl`}),` resolution from `,c.jsx(n.code,{children:`CmsFileAbstract`}),`, while ignoring `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),` errors during `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly bucket: string`}),` — Trimmed target S3 bucket name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly clientConfig?: S3ClientConfig`}),` — Optional AWS SDK v3 `,c.jsx(n.code,{children:`S3ClientConfig`}),` used for lazy client initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: S3Client`}),` — Cached `,c.jsx(n.code,{children:`S3Client`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected sdkPromise?: Promise<AwsSdkS3Module>`}),` — Cached dynamic import promise for `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsfileamazon`,children:c.jsx(n.code,{children:`new CmsFileAmazon`})}),`
`,c.jsxs(n.p,{children:[`Initializes the Amazon S3 file storage provider and validates `,c.jsx(n.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileAmazonOptions`}),` — Target S3 bucket, optional `,c.jsx(n.code,{children:`prefix`}),`/`,c.jsx(n.code,{children:`publicUrl`}),`, and optional `,c.jsx(n.code,{children:`client`}),` or `,c.jsx(n.code,{children:`clientConfig`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsFileAmazon`}),` — Configured S3 file storage provider instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileAmazon, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileAmazon({
  bucket: process.env.AWS_S3_BUCKET!,
  prefix: 'media',
  publicUrl: process.env.CDN_URL,
  clientConfig: { region: process.env.AWS_REGION }
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.h3,{id:`public-interface-inherited-from-cmsfileabstract`,children:[`Public Interface (Inherited from `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key into a public URL or normalized key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Normalizes and uploads binary bytes to S3, returning the stored key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes the object from S3, ignoring `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(n.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(n.code,{children:`CmsFile.init()`}),` or `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<S3Client>`}),` — Returns the configured `,c.jsx(n.code,{children:`S3Client`}),` or lazily creates a single shared instance from `,c.jsx(n.code,{children:`clientConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getSdk(): Promise<AwsSdkS3Module>`}),` — Lazily imports `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` via `,c.jsx(n.code,{children:`loadSdk()`}),`, caching the resolved module and clearing the cache on rejection.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — Sends `,c.jsx(n.code,{children:`DeleteObjectCommand`}),` for `,c.jsx(n.code,{children:`fileKey`}),`, ignoring `,c.jsx(n.code,{children:`isNotFoundError()`}),` responses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — Sends `,c.jsx(n.code,{children:`PutObjectCommand`}),` with `,c.jsx(n.code,{children:`Bucket`}),`, `,c.jsx(n.code,{children:`Key`}),`, `,c.jsx(n.code,{children:`Body`}),`, and `,c.jsx(n.code,{children:`ContentType`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsfileamazonoptions`,children:`CmsFileAmazonOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bucket: string`}),` — Target S3 bucket name (required, non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional key prefix isolating files inside shared buckets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: S3Client`}),` — Optional pre-configured `,c.jsx(n.code,{children:`S3Client`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clientConfig?: S3ClientConfig`}),` — Optional `,c.jsx(n.code,{children:`S3ClientConfig`}),` for lazy initialization.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};