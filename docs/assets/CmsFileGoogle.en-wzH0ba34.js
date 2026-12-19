import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsFileGoogle - Google Cloud Storage File Provider`}),`
`,c.jsx(n.h1,{id:`cmsfilegoogle-class`,children:`CmsFileGoogle Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsFileGoogle`}),` class extends `,c.jsx(n.code,{children:`CmsFileAbstract`}),` to implement a `,c.jsx(n.code,{children:`CmsFileProvider`}),` backed by `,c.jsx(n.strong,{children:`Google Cloud Storage`}),` using the optional `,c.jsx(n.code,{children:`@google-cloud/storage`}),` peer dependency.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Official Google Cloud SDK Integration`}),` — lazily imports `,c.jsx(n.code,{children:`@google-cloud/storage`}),`, uploads binary files via `,c.jsx(n.code,{children:`bucket.file(key).save(buffer, { contentType })`}),`, and deletes objects via `,c.jsx(n.code,{children:`delete({ ignoreNotFound: true })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Shared Lazy Client`}),` — accepts a pre-configured `,c.jsx(n.code,{children:`Storage`}),` client or `,c.jsx(n.code,{children:`storageOptions`}),`, safely instantiating a single shared client across concurrent calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Public URL, Prefix Isolation & 404 Safety`}),` — inherits strict `,c.jsx(n.code,{children:`prefix`}),` containment, RFC 2397 data URL normalization, and `,c.jsx(n.code,{children:`publicUrl`}),` resolution from `,c.jsx(n.code,{children:`CmsFileAbstract`}),`, while ignoring `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NotFound`}),` errors during `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly bucketName: string`}),` — Trimmed target Google Cloud Storage bucket name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly storageOptions?: StorageOptions`}),` — Optional GCS `,c.jsx(n.code,{children:`StorageOptions`}),` used for lazy client initialization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: Storage`}),` — Cached Google Cloud `,c.jsx(n.code,{children:`Storage`}),` client instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsfilegoogle`,children:c.jsx(n.code,{children:`new CmsFileGoogle`})}),`
`,c.jsxs(n.p,{children:[`Initializes the Google Cloud Storage file provider and validates `,c.jsx(n.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileGoogleOptions`}),` — Target GCS bucket, optional `,c.jsx(n.code,{children:`prefix`}),`/`,c.jsx(n.code,{children:`publicUrl`}),`, and optional `,c.jsx(n.code,{children:`client`}),` or `,c.jsx(n.code,{children:`storageOptions`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsFileGoogle`}),` — Configured GCS file storage provider instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileGoogle, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileGoogle({
  bucket: process.env.GCS_BUCKET!,
  prefix: 'media',
  publicUrl: \`https://storage.googleapis.com/\${process.env.GCS_BUCKET}\`,
  storageOptions: { projectId: process.env.GCP_PROJECT_ID }
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.h3,{id:`public-interface-inherited-from-cmsfileabstract`,children:[`Public Interface (Inherited from `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — Resolves a stored file key into a public URL or normalized key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — Normalizes and uploads binary bytes to GCS, returning the stored key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — Deletes the object from GCS, ignoring missing objects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound `,c.jsx(n.code,{children:`{ add, remove, get }`}),` callbacks for `,c.jsx(n.code,{children:`CmsFile.init()`}),` or `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getBucket(): Promise<Bucket>`}),` — Returns the target GCS `,c.jsx(n.code,{children:`Bucket`}),` handle for `,c.jsx(n.code,{children:`this.bucketName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<Storage>`}),` — Returns the configured `,c.jsx(n.code,{children:`Storage`}),` client or lazily imports `,c.jsx(n.code,{children:`@google-cloud/storage`}),` and creates a single shared instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — Deletes `,c.jsx(n.code,{children:`fileKey`}),` with `,c.jsx(n.code,{children:`{ ignoreNotFound: true }`}),`, ignoring `,c.jsx(n.code,{children:`isNotFoundError()`}),` responses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — Saves binary bytes as a zero-copy `,c.jsx(n.code,{children:`Buffer`}),` view with `,c.jsx(n.code,{children:`{ contentType }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsfilegoogleoptions`,children:`CmsFileGoogleOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bucket: string`}),` — Target Google Cloud Storage bucket name (required, non-empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional key prefix isolating files inside shared buckets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: Storage`}),` — Optional pre-configured `,c.jsx(n.code,{children:`Storage`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageOptions?: StorageOptions`}),` — Optional `,c.jsx(n.code,{children:`StorageOptions`}),` for lazy initialization.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileGoogle`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};