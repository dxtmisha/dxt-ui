import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsFileAmazon - Amazon S3 File Provider`}),`
`,c.jsx(t.h1,{id:`cmsfileamazon-class`,children:`CmsFileAmazon Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsFileAmazon`}),` class extends `,c.jsx(t.code,{children:`CmsFileAbstract`}),` to implement a `,c.jsx(t.code,{children:`CmsFileProvider`}),` backed by `,c.jsx(t.strong,{children:`Amazon S3`}),` (and S3-compatible object storage services) using the optional `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` peer dependency.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Official AWS SDK v3 Integration`}),` — lazily imports `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`, uploads binary files via `,c.jsx(t.code,{children:`PutObjectCommand`}),` with resolved MIME `,c.jsx(t.code,{children:`ContentType`}),`, and deletes objects via `,c.jsx(t.code,{children:`DeleteObjectCommand`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Shared Lazy Client`}),` — accepts a pre-configured `,c.jsx(t.code,{children:`client`}),` or `,c.jsx(t.code,{children:`clientConfig`}),`, safely creating one shared `,c.jsx(t.code,{children:`S3Client`}),` across concurrent calls and resetting cached SDK promises on transient import failures.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Public URL, Prefix Isolation & 404 Safety`}),` — inherits strict `,c.jsx(t.code,{children:`prefix`}),` containment, RFC 2397 data URL normalization, and `,c.jsx(t.code,{children:`publicUrl`}),` resolution from `,c.jsx(t.code,{children:`CmsFileAbstract`}),`, while ignoring `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),` errors during `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly bucket: string`}),` — Trimmed target S3 bucket name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly clientConfig?: S3ClientConfig`}),` — Optional AWS SDK v3 `,c.jsx(t.code,{children:`S3ClientConfig`}),` used for lazy client initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: S3Client`}),` — Cached `,c.jsx(t.code,{children:`S3Client`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected sdkPromise?: Promise<AwsSdkS3Module>`}),` — Cached dynamic import promise for `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsfileamazon`,children:c.jsx(t.code,{children:`new CmsFileAmazon`})}),`
`,c.jsxs(t.p,{children:[`Initializes the Amazon S3 file storage provider and validates `,c.jsx(t.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileAmazonOptions`}),` — Target S3 bucket, optional `,c.jsx(t.code,{children:`prefix`}),`/`,c.jsx(t.code,{children:`publicUrl`}),`, and optional `,c.jsx(t.code,{children:`client`}),` or `,c.jsx(t.code,{children:`clientConfig`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsFileAmazon`}),` — Configured S3 file storage provider instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileAmazon, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileAmazon({
  bucket: process.env.AWS_S3_BUCKET!,
  prefix: 'media',
  publicUrl: process.env.CDN_URL,
  clientConfig: { region: process.env.AWS_REGION }
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.h3,{id:`public-interface-inherited-from-cmsfileabstract`,children:[`Public Interface (Inherited from `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key into a public URL or normalized key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Normalizes and uploads binary bytes to S3, returning the stored key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes the object from S3, ignoring `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(t.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(t.code,{children:`CmsFile.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<S3Client>`}),` — Returns the configured `,c.jsx(t.code,{children:`S3Client`}),` or lazily creates a single shared instance from `,c.jsx(t.code,{children:`clientConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getSdk(): Promise<AwsSdkS3Module>`}),` — Lazily imports `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` via `,c.jsx(t.code,{children:`loadSdk()`}),`, caching the resolved module and clearing the cache on rejection.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — Sends `,c.jsx(t.code,{children:`DeleteObjectCommand`}),` for `,c.jsx(t.code,{children:`fileKey`}),`, ignoring `,c.jsx(t.code,{children:`isNotFoundError()`}),` responses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — Sends `,c.jsx(t.code,{children:`PutObjectCommand`}),` with `,c.jsx(t.code,{children:`Bucket`}),`, `,c.jsx(t.code,{children:`Key`}),`, `,c.jsx(t.code,{children:`Body`}),`, and `,c.jsx(t.code,{children:`ContentType`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsfileamazonoptions`,children:`CmsFileAmazonOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bucket: string`}),` — Target S3 bucket name (required, non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional key prefix isolating files inside shared buckets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: S3Client`}),` — Optional pre-configured `,c.jsx(t.code,{children:`S3Client`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clientConfig?: S3ClientConfig`}),` — Optional `,c.jsx(t.code,{children:`S3ClientConfig`}),` for lazy initialization.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};