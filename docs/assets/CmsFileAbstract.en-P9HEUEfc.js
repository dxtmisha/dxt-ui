import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsFileAbstract - Base File Storage Provider (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsfileabstract-class`,children:`CmsFileAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsFileAbstract`}),` class extends `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` and is the `,c.jsx(t.strong,{children:`Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` implementing `,c.jsx(t.code,{children:`CmsFileProvider`}),` for binary and media file storage adapters (`,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(t.code,{children:`CmsFileGoogle`}),`). It inherits prefix normalization, scoped key building, segment encoding, SDK 404 detection, config validation, lazy SDK loading, and `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` routing from `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`, while unifying `,c.jsx(t.code,{children:`CmsFileValue`}),` binary normalization (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, RFC 2397 data URLs, strings, descriptor objects), collision-safe key generation, strict prefix containment, and `,c.jsx(t.code,{children:`publicUrl`}),` resolution under `,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Unified `,c.jsx(t.code,{children:`CmsFileProvider`}),` Contract`]}),` — implements `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`remove`}),`, and `,c.jsx(t.code,{children:`toInitOptions()`}),`, binding all handlers in the constructor for direct use with `,c.jsx(t.code,{children:`CmsFile.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Universal Binary Normalization`}),` — converts `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, sliced `,c.jsx(t.code,{children:`ArrayBufferView`}),`, RFC 2397 data URLs (with Base64, MIME parameters, and UTF-8 encoding), text strings, descriptor objects, and JSON objects into `,c.jsx(t.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Prefix Isolation & Public URL Resolution`}),` — isolates files by `,c.jsx(t.code,{children:`prefix`}),` and `,c.jsx(t.code,{children:`group`}),` (`,c.jsx(t.code,{children:`g/<group>/<timestamp>-<uuid>.<ext>`}),` or `,c.jsx(t.code,{children:`root/<timestamp>-<uuid>.<ext>`}),`), blocks cross-prefix keys and POSIX/Windows path traversal on `,c.jsx(t.code,{children:`get()`}),`/`,c.jsx(t.code,{children:`remove()`}),`, preserves external third-party URLs on `,c.jsx(t.code,{children:`get()`}),`, and ignores them on `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Handling`}),` — validates required configuration via `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, wraps missing optional SDKs via `,c.jsx(t.code,{children:`loadSdk()`}),`, and routes operational failures through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly errorGroup: string`}),` — `,c.jsx(t.code,{children:`ErrorCenter`}),` group name (`,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` / `,c.jsx(t.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly publicUrl: string`}),` — Normalized optional public base URL without trailing slashes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected fileSequence: number`}),` — Monotonic per-instance counter guaranteeing unique filenames when `,c.jsx(t.code,{children:`crypto.randomUUID`}),` is unavailable.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsfileabstract`,children:c.jsx(t.code,{children:`new CmsFileAbstract`})}),`
`,c.jsxs(t.p,{children:[`Initializes the base file provider, normalizes `,c.jsx(t.code,{children:`options.prefix`}),` and `,c.jsx(t.code,{children:`options.publicUrl`}),`, and binds `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`add`}),`, and `,c.jsx(t.code,{children:`remove`}),` to the instance context.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileBaseOptions = {}`}),` — Optional base file storage configuration.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsFileAbstract`}),` — Base file provider instance (invoked via `,c.jsx(t.code,{children:`super(options)`}),` in subclasses).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileAbstract, type CmsFileBaseOptions } from '@dxtmisha/cms-api'

export class CustomFileProvider extends CmsFileAbstract {
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
  }

  protected async writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void> {}
  protected async deleteFileRaw(fileKey: string): Promise<void> {}
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-interface`,children:`Public Interface`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Resolves a stored file key, matching `,c.jsx(t.code,{children:`publicUrl`}),`, or group-scoped filename into a public URL (when `,c.jsx(t.code,{children:`publicUrl`}),` is set) or normalized storage key. Preserves external third-party HTTP(S) URLs as-is and returns `,c.jsx(t.code,{children:`undefined`}),` for empty, invalid, path-traversal, or cross-prefix references.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — File identifier, stored key, or URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical file group (e.g. `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — Resolved public URL/key or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const avatarUrl = await fileProvider.get(storedKey, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsxs(t.p,{children:[`Normalizes any supported `,c.jsx(t.code,{children:`CmsFileValue`}),` payload and uploads it to the concrete backend, returning its collision-safe stored key. Returns `,c.jsx(t.code,{children:`undefined`}),` when `,c.jsx(t.code,{children:`file`}),` is `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — Binary file payload (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, string/data URL, or descriptor object).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical file group (e.g. `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — Stored file key or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storedKey = await fileProvider.add(avatarFile, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[`Deletes a stored file by its stored key, matching `,c.jsx(t.code,{children:`publicUrl`}),`, or group-scoped filename. Returns `,c.jsx(t.code,{children:`false`}),` without throwing for empty, invalid, cross-prefix, path-traversal, or third-party external URLs.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — File identifier, stored key, or public URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical file group (e.g. `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if removal completed, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await fileProvider.remove(storedKey, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Returns bound `,c.jsx(t.code,{children:`{ add, remove, get }`}),` callbacks compatible with `,c.jsx(t.code,{children:`CmsFile.init()`}),` and `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` none.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Required<CmsFileInitOptions>`}),` — Object containing bound file storage handler callbacks.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCmsApi } from '@dxtmisha/cms-api'

const file = new CmsFileLocal({ directory: './public/uploads', prefix: 'media', publicUrl: '/uploads' })

await initCmsApi({
  file: file.toInitOptions()
})
`})}),`
`,c.jsx(t.h3,{id:`protected-abstract-backend-methods`,children:`Protected Abstract Backend Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract deleteFileRaw(fileKey: string): Promise<void>`}),` — Deletes a file by full resolved key (no-op if missing).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — Uploads binary file bytes with its MIME `,c.jsx(t.code,{children:`contentType`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-utility-methods`,children:`Protected Utility Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildFileKey(group: string | undefined, extension: string): string`}),` — Builds a unique, collision-safe, scoped storage key (`,c.jsx(t.code,{children:`<prefix>/g/<group>/<ts>-<uuid><ext>`}),` or `,c.jsx(t.code,{children:`<prefix>/root/<ts>-<uuid><ext>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected decodeBase64(encoded: string): Uint8Array`}),` — Isomorphically decodes a Base64 string into binary bytes via `,c.jsx(t.code,{children:`globalThis.atob`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected extractExtension(fileName?: unknown, contentType?: unknown): string`}),` — Extracts a safe lowercase extension (including leading dot) from an optional filename or MIME type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload>`}),` — Normalizes any supported `,c.jsx(t.code,{children:`CmsFileValue`}),` into `,c.jsx(t.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizePublicUrl(publicUrl?: unknown): string`}),` — Trims whitespace and trailing slashes from the optional public base URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected parseDataUrl(value: string): CmsFilePayload | undefined`}),` — Parses an RFC 2397 `,c.jsx(t.code,{children:`data:`}),` URL (supporting MIME parameters and `,c.jsx(t.code,{children:`;base64`}),`) into a normalized payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveFileKey(rawFile: string, group?: string | null): string | undefined`}),` — Validates and resolves a file key or `,c.jsx(t.code,{children:`publicUrl`}),`, enforcing prefix containment and blocking path traversal/NUL bytes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveUrl(fileKey: string): Promise<string> | string`}),` — Resolves a stored key into a public URL (override in subclasses to generate pre-signed URLs).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsfilebaseoptions`,children:`CmsFileBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional path prefix isolating files inside shared buckets or folders.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(t.code,{children:`get()`}),` to build public file URLs.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfilepayload`,children:`CmsFilePayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bytes: Uint8Array`}),` — Binary file content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contentType: string`}),` — Resolved MIME content type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — Safe lowercase filename extension including leading dot (e.g. `,c.jsx(t.code,{children:`.png`}),`) or `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileprovider`,children:`CmsFileProvider`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`Required<CmsFileInitOptions>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound file handler callbacks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — Shared prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loader, and `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` routing.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAbstract`}),` — Binary normalization, unique file key generation, prefix-contained key resolution, `,c.jsx(t.code,{children:`publicUrl`}),` resolution, and `,c.jsx(t.code,{children:`CmsFileProvider`}),` contract.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileLocal`}),` — Local filesystem adapter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAmazon`}),` — Amazon S3 adapter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — Cloudflare R2 adapter.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage adapter.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};