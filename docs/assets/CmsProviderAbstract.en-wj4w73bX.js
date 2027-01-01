import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsProviderAbstract - Base External Provider (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsproviderabstract-class`,children:`CmsProviderAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` class is the `,c.jsx(n.strong,{children:`shared root Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` extended by both `,c.jsx(n.code,{children:`CmsFileAbstract`}),` (binary/media file providers) and `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` (key-value storage providers). It unifies prefix normalization, path-traversal-safe segment encoding and scoped key formatting, SDK `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NotFound`}),` detection, required configuration validation, lazy optional SDK loading, and centralized `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` error routing.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prefix & Scoped Key Isolation`}),` — normalizes `,c.jsx(n.code,{children:`options.prefix`}),` (stripping duplicate/surrounding POSIX and Windows slashes, dot segments `,c.jsx(n.code,{children:`'.'`}),` / `,c.jsx(n.code,{children:`'..'`}),`, and NUL bytes) and builds collision-safe, path-traversal-safe keys under `,c.jsx(n.code,{children:`<prefix>/g/<group>/<item>`}),` or `,c.jsx(n.code,{children:`<prefix>/root/<item>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified SDK Error & Not-Found Handling`}),` — recognizes standard HTTP `,c.jsx(n.code,{children:`404`}),`, S3/R2 (`,c.jsx(n.code,{children:`NoSuchKey`}),`, `,c.jsx(n.code,{children:`$metadata.httpStatusCode`}),`), and GCS (`,c.jsx(n.code,{children:`NotFound`}),`, `,c.jsx(n.code,{children:`NotFoundError`}),`) shapes, and routes operational errors through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` under each subclass's `,c.jsx(n.code,{children:`errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Configuration & Optional SDK Loading`}),` — validates required non-empty strings via `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),` and lazily imports optional cloud/Node SDKs via `,c.jsx(n.code,{children:`loadSdk()`}),`, mapping missing packages to `,c.jsx(n.code,{children:`'config'`}),` errors.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly errorGroup: string`}),` — `,c.jsx(n.code,{children:`ErrorCenter`}),` group name used by subclasses (`,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` or `,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly prefix: string`}),` — Normalized key or folder prefix isolating entries owned by the provider instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsproviderabstract`,children:c.jsx(n.code,{children:`new CmsProviderAbstract`})}),`
`,c.jsxs(n.p,{children:[`Initializes the base provider and normalizes `,c.jsx(n.code,{children:`options.prefix`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsProviderBaseOptions = {}`}),` — Optional base provider configuration.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` — Base provider instance (invoked via `,c.jsx(n.code,{children:`super(options)`}),` in subclasses).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsProviderAbstract, type CmsProviderBaseOptions } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`protected-utility-methods`,children:`Protected Utility Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — Checks whether an underlying SDK error represents a missing resource (`,c.jsx(n.code,{children:`404`}),`, `,c.jsx(n.code,{children:`NoSuchKey`}),`, `,c.jsx(n.code,{children:`NotFound`}),`, `,c.jsx(n.code,{children:`NotFoundError`}),`, or `,c.jsx(n.code,{children:`$metadata.httpStatusCode === 404`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getBasePrefix(): string`}),` — Returns the normalized prefix with a trailing slash when non-empty, or `,c.jsx(n.code,{children:`''`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getRequiredConfigValue(value: unknown, message: string): string`}),` — Validates a required non-empty string configuration option or throws via `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` with code `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildScopedKey(item: string, group?: string | null): string`}),` — Builds a scoped key under `,c.jsx(n.code,{children:`<basePrefix>g/<encodedGroup>/<item>`}),` when `,c.jsx(n.code,{children:`group`}),` is a non-empty string, or `,c.jsx(n.code,{children:`<basePrefix>root/<item>`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected encodeSegment(segment: string): string`}),` — Percent-encodes a single path segment, additionally escaping `,c.jsx(n.code,{children:`'.'`}),` (`,c.jsx(n.code,{children:`%2E`}),`) and `,c.jsx(n.code,{children:`'..'`}),` (`,c.jsx(n.code,{children:`%2E%2E`}),`) without colliding with literal `,c.jsx(n.code,{children:`%2E`}),` inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected handleError(code: string, error: unknown): never`}),` — Routes operational errors through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` using `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected handleSdkError(packageName: string, error: unknown): never`}),` — Reports a failed import of an optional package with code `,c.jsx(n.code,{children:`'config'`}),`. Attach it via `,c.jsx(n.code,{children:`.catch()`}),` directly to `,c.jsx(n.code,{children:`import()`}),`, so bundlers can build without that package.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected loadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule>`}),` — Lazily imports an optional SDK or Node.js built-in module and wraps missing-package errors with code `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizePrefix(prefix?: unknown): string`}),` — Strips surrounding/duplicate POSIX and Windows slashes, whitespace, dot segments (`,c.jsx(n.code,{children:`'.'`}),`, `,c.jsx(n.code,{children:`'..'`}),`), and NUL-byte segments from the optional prefix.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`static-checks`,children:`Static Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isProvider<TProvider>(value: unknown): value is TProvider`}),` — Checks whether a value implements the provider contract exposing `,c.jsx(n.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsproviderbaseoptions`,children:`CmsProviderBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional key or folder prefix isolating entries in shared buckets, namespaces, or directories.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — Shared prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loader, and `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` routing.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAbstract`}),` — Abstract base class for binary/media file providers (`,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(n.code,{children:`CmsFileGoogle`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` — Abstract base class for key-value storage providers (`,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(n.code,{children:`CmsStorageLocal`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};