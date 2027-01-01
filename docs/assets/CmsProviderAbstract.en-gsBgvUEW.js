import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsProviderAbstract - Base External Provider (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsproviderabstract-class`,children:`CmsProviderAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` class is the `,c.jsx(t.strong,{children:`shared root Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` extended by both `,c.jsx(t.code,{children:`CmsFileAbstract`}),` (binary/media file providers) and `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` (key-value storage providers). It unifies prefix normalization, path-traversal-safe segment encoding and scoped key formatting, SDK `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NotFound`}),` detection, required configuration validation, lazy optional SDK loading, and centralized `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` error routing.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prefix & Scoped Key Isolation`}),` — normalizes `,c.jsx(t.code,{children:`options.prefix`}),` (stripping duplicate/surrounding POSIX and Windows slashes, dot segments `,c.jsx(t.code,{children:`'.'`}),` / `,c.jsx(t.code,{children:`'..'`}),`, and NUL bytes) and builds collision-safe, path-traversal-safe keys under `,c.jsx(t.code,{children:`<prefix>/g/<group>/<item>`}),` or `,c.jsx(t.code,{children:`<prefix>/root/<item>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified SDK Error & Not-Found Handling`}),` — recognizes standard HTTP `,c.jsx(t.code,{children:`404`}),`, S3/R2 (`,c.jsx(t.code,{children:`NoSuchKey`}),`, `,c.jsx(t.code,{children:`$metadata.httpStatusCode`}),`), and GCS (`,c.jsx(t.code,{children:`NotFound`}),`, `,c.jsx(t.code,{children:`NotFoundError`}),`) shapes, and routes operational errors through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` under each subclass's `,c.jsx(t.code,{children:`errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Configuration & Optional SDK Loading`}),` — validates required non-empty strings via `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),` and lazily imports optional cloud/Node SDKs via `,c.jsx(t.code,{children:`loadSdk()`}),`, mapping missing packages to `,c.jsx(t.code,{children:`'config'`}),` errors.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly errorGroup: string`}),` — `,c.jsx(t.code,{children:`ErrorCenter`}),` group name used by subclasses (`,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` or `,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly prefix: string`}),` — Normalized key or folder prefix isolating entries owned by the provider instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsproviderabstract`,children:c.jsx(t.code,{children:`new CmsProviderAbstract`})}),`
`,c.jsxs(t.p,{children:[`Initializes the base provider and normalizes `,c.jsx(t.code,{children:`options.prefix`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsProviderBaseOptions = {}`}),` — Optional base provider configuration.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` — Base provider instance (invoked via `,c.jsx(t.code,{children:`super(options)`}),` in subclasses).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsProviderAbstract, type CmsProviderBaseOptions } from '@dxtmisha/cms-api'

export class CustomProvider extends CmsProviderAbstract {
  protected readonly errorGroup = 'cms-custom'

  constructor(options: CmsProviderBaseOptions = {}) {
    super(options)
  }

  buildKey(name: string, group?: string): string {
    return this.buildScopedKey(this.encodeSegment(name), group)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`protected-utility-methods`,children:`Protected Utility Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — Checks whether an underlying SDK error represents a missing resource (`,c.jsx(t.code,{children:`404`}),`, `,c.jsx(t.code,{children:`NoSuchKey`}),`, `,c.jsx(t.code,{children:`NotFound`}),`, `,c.jsx(t.code,{children:`NotFoundError`}),`, or `,c.jsx(t.code,{children:`$metadata.httpStatusCode === 404`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getBasePrefix(): string`}),` — Returns the normalized prefix with a trailing slash when non-empty, or `,c.jsx(t.code,{children:`''`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getRequiredConfigValue(value: unknown, message: string): string`}),` — Validates a required non-empty string configuration option or throws via `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),` with code `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildScopedKey(item: string, group?: string | null): string`}),` — Builds a scoped key under `,c.jsx(t.code,{children:`<basePrefix>g/<encodedGroup>/<item>`}),` when `,c.jsx(t.code,{children:`group`}),` is a non-empty string, or `,c.jsx(t.code,{children:`<basePrefix>root/<item>`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected encodeSegment(segment: string): string`}),` — Percent-encodes a single path segment, additionally escaping `,c.jsx(t.code,{children:`'.'`}),` (`,c.jsx(t.code,{children:`%2E`}),`) and `,c.jsx(t.code,{children:`'..'`}),` (`,c.jsx(t.code,{children:`%2E%2E`}),`) without colliding with literal `,c.jsx(t.code,{children:`%2E`}),` inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected handleError(code: string, error: unknown): never`}),` — Routes operational errors through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` using `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected handleSdkError(packageName: string, error: unknown): never`}),` — Reports a failed import of an optional package with code `,c.jsx(t.code,{children:`'config'`}),`. Attach it via `,c.jsx(t.code,{children:`.catch()`}),` directly to `,c.jsx(t.code,{children:`import()`}),`, so bundlers can build without that package.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected loadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule>`}),` — Lazily imports an optional SDK or Node.js built-in module and wraps missing-package errors with code `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizePrefix(prefix?: unknown): string`}),` — Strips surrounding/duplicate POSIX and Windows slashes, whitespace, dot segments (`,c.jsx(t.code,{children:`'.'`}),`, `,c.jsx(t.code,{children:`'..'`}),`), and NUL-byte segments from the optional prefix.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`static-checks`,children:`Static Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isProvider<TProvider>(value: unknown): value is TProvider`}),` — Checks whether a value implements the provider contract exposing `,c.jsx(t.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsproviderbaseoptions`,children:`CmsProviderBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional key or folder prefix isolating entries in shared buckets, namespaces, or directories.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — Shared prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loader, and `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` routing.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAbstract`}),` — Abstract base class for binary/media file providers (`,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(t.code,{children:`CmsFileGoogle`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` — Abstract base class for key-value storage providers (`,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(t.code,{children:`CmsStorageLocal`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};