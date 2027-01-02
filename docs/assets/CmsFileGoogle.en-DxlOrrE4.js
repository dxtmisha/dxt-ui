import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsFileGoogle - Google Cloud Storage File Provider`}),`
`,c.jsx(t.h1,{id:`cmsfilegoogle-class`,children:`CmsFileGoogle Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsFileGoogle`}),` class extends `,c.jsx(t.code,{children:`CmsFileAbstract`}),` to implement a `,c.jsx(t.code,{children:`CmsFileProvider`}),` backed by `,c.jsx(t.strong,{children:`Google Cloud Storage`}),` using the optional `,c.jsx(t.code,{children:`@google-cloud/storage`}),` peer dependency.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Official Google Cloud SDK Integration`}),` — lazily imports `,c.jsx(t.code,{children:`@google-cloud/storage`}),`, uploads binary files via `,c.jsx(t.code,{children:`bucket.file(key).save(buffer, { contentType })`}),`, and deletes objects via `,c.jsx(t.code,{children:`delete({ ignoreNotFound: true })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Shared Lazy Client`}),` — accepts a pre-configured `,c.jsx(t.code,{children:`Storage`}),` client or `,c.jsx(t.code,{children:`storageOptions`}),`, safely instantiating a single shared client across concurrent calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Public URL, Prefix Isolation & 404 Safety`}),` — inherits strict `,c.jsx(t.code,{children:`prefix`}),` containment, RFC 2397 data URL normalization, and `,c.jsx(t.code,{children:`publicUrl`}),` resolution from `,c.jsx(t.code,{children:`CmsFileAbstract`}),`, while ignoring `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NotFound`}),` errors during `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly bucketName: string`}),` — Trimmed target Google Cloud Storage bucket name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly storageOptions?: StorageOptions`}),` — Optional GCS `,c.jsx(t.code,{children:`StorageOptions`}),` used for lazy client initialization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: Storage`}),` — Cached Google Cloud `,c.jsx(t.code,{children:`Storage`}),` client instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsfilegoogle`,children:c.jsx(t.code,{children:`new CmsFileGoogle`})}),`
`,c.jsxs(t.p,{children:[`Initializes the Google Cloud Storage file provider and validates `,c.jsx(t.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileGoogleOptions`}),` — Target GCS bucket, optional `,c.jsx(t.code,{children:`prefix`}),`/`,c.jsx(t.code,{children:`publicUrl`}),`, and optional `,c.jsx(t.code,{children:`client`}),` or `,c.jsx(t.code,{children:`storageOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsFileGoogle`}),` — Configured GCS file storage provider instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileGoogle, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileGoogle({
  bucket: process.env.GCS_BUCKET!,
  prefix: 'media',
  publicUrl: \`https://storage.googleapis.com/\${process.env.GCS_BUCKET}\`,
  storageOptions: { projectId: process.env.GCP_PROJECT_ID }
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.h3,{id:`public-interface-inherited-from-cmsfileabstract`,children:[`Public Interface (Inherited from `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key into a public URL or normalized key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Normalizes and uploads binary bytes to GCS, returning the stored key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes the object from GCS, ignoring missing objects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(t.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(t.code,{children:`CmsFile.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getBucket(): Promise<Bucket>`}),` — Returns the target GCS `,c.jsx(t.code,{children:`Bucket`}),` handle for `,c.jsx(t.code,{children:`this.bucketName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<Storage>`}),` — Returns the configured `,c.jsx(t.code,{children:`Storage`}),` client or lazily imports `,c.jsx(t.code,{children:`@google-cloud/storage`}),` and creates a single shared instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — Deletes `,c.jsx(t.code,{children:`fileKey`}),` with `,c.jsx(t.code,{children:`{ ignoreNotFound: true }`}),`, ignoring `,c.jsx(t.code,{children:`isNotFoundError()`}),` responses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — Saves binary bytes as a zero-copy `,c.jsx(t.code,{children:`Buffer`}),` view with `,c.jsx(t.code,{children:`{ contentType }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsfilegoogleoptions`,children:`CmsFileGoogleOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bucket: string`}),` — Target Google Cloud Storage bucket name (required, non-empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional key prefix isolating files inside shared buckets.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: Storage`}),` — Optional pre-configured `,c.jsx(t.code,{children:`Storage`}),` instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageOptions?: StorageOptions`}),` — Optional `,c.jsx(t.code,{children:`StorageOptions`}),` for lazy initialization.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileGoogle`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};