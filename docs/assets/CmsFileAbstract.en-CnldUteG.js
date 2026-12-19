import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsFileAbstract - Base File Storage Provider (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsfileabstract-class`,children:`CmsFileAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsFileAbstract`}),` class extends `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` and is the `,c.jsx(n.strong,{children:`Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` implementing `,c.jsx(n.code,{children:`CmsFileProvider`}),` for binary and media file storage adapters (`,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(n.code,{children:`CmsFileGoogle`}),`). It inherits prefix normalization, scoped key building, segment encoding, SDK 404 detection, config validation, lazy SDK loading, and `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` routing from `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`, while unifying `,c.jsx(n.code,{children:`CmsFileValue`}),` binary normalization (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, RFC 2397 data URLs, strings, descriptor objects), collision-safe key generation, strict prefix containment, and `,c.jsx(n.code,{children:`publicUrl`}),` resolution under `,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Unified `,c.jsx(n.code,{children:`CmsFileProvider`}),` Contract`]}),` — implements `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`remove`}),`, and `,c.jsx(n.code,{children:`toInitOptions()`}),`, binding all handlers in the constructor for direct use with `,c.jsx(n.code,{children:`CmsFile.init()`}),` or `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Universal Binary Normalization`}),` — converts `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, sliced `,c.jsx(n.code,{children:`ArrayBufferView`}),`, RFC 2397 data URLs (with Base64, MIME parameters, and UTF-8 encoding), text strings, descriptor objects, and JSON objects into `,c.jsx(n.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Prefix Isolation & Public URL Resolution`}),` — isolates files by `,c.jsx(n.code,{children:`prefix`}),` and `,c.jsx(n.code,{children:`group`}),` (`,c.jsx(n.code,{children:`g/<group>/<timestamp>-<uuid>.<ext>`}),` or `,c.jsx(n.code,{children:`root/<timestamp>-<uuid>.<ext>`}),`), blocks cross-prefix keys and POSIX/Windows path traversal on `,c.jsx(n.code,{children:`get()`}),`/`,c.jsx(n.code,{children:`remove()`}),`, preserves external third-party URLs on `,c.jsx(n.code,{children:`get()`}),`, and ignores them on `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Handling`}),` — validates required configuration via `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, wraps missing optional SDKs via `,c.jsx(n.code,{children:`loadSdk()`}),`, and routes operational failures through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly errorGroup: string`}),` — `,c.jsx(n.code,{children:`ErrorCenter`}),` group name (`,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` / `,c.jsx(n.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly publicUrl: string`}),` — Normalized optional public base URL without trailing slashes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected fileSequence: number`}),` — Monotonic per-instance counter guaranteeing unique filenames when `,c.jsx(n.code,{children:`crypto.randomUUID`}),` is unavailable.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsfileabstract`,children:c.jsx(n.code,{children:`new CmsFileAbstract`})}),`
`,c.jsxs(n.p,{children:[`Initializes the base file provider, normalizes `,c.jsx(n.code,{children:`options.prefix`}),` and `,c.jsx(n.code,{children:`options.publicUrl`}),`, and binds `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`add`}),`, and `,c.jsx(n.code,{children:`remove`}),` to the instance context.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileBaseOptions = {}`}),` — Optional base file storage configuration.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsFileAbstract`}),` — Base file provider instance (invoked via `,c.jsx(n.code,{children:`super(options)`}),` in subclasses).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileAbstract, type CmsFileBaseOptions } from '@dxtmisha/cms-api'

export class CustomFileProvider extends CmsFileAbstract {
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
  }

  protected async writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void> {}
  protected async deleteFileRaw(fileKey: string): Promise<void> {}
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-interface`,children:`Public Interface`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Resolves a stored file key, matching `,c.jsx(n.code,{children:`publicUrl`}),`, or group-scoped filename into a public URL (when `,c.jsx(n.code,{children:`publicUrl`}),` is set) or normalized storage key. Preserves external third-party HTTP(S) URLs as-is and returns `,c.jsx(n.code,{children:`undefined`}),` for empty, invalid, path-traversal, or cross-prefix references.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — File identifier, stored key, or URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical file group (e.g. `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — Resolved public URL/key or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const avatarUrl = await fileProvider.get(storedKey, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsxs(n.p,{children:[`Normalizes any supported `,c.jsx(n.code,{children:`CmsFileValue`}),` payload and uploads it to the concrete backend, returning its collision-safe stored key. Returns `,c.jsx(n.code,{children:`undefined`}),` when `,c.jsx(n.code,{children:`file`}),` is `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — Binary file payload (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, string/data URL, or descriptor object).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical file group (e.g. `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — Stored file key or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storedKey = await fileProvider.add(avatarFile, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[`Deletes a stored file by its stored key, matching `,c.jsx(n.code,{children:`publicUrl`}),`, or group-scoped filename. Returns `,c.jsx(n.code,{children:`false`}),` without throwing for empty, invalid, cross-prefix, path-traversal, or third-party external URLs.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — File identifier, stored key, or public URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical file group (e.g. `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if removal completed, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await fileProvider.remove(storedKey, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Returns bound `,c.jsx(n.code,{children:`{ add, remove, get }`}),` callbacks compatible with `,c.jsx(n.code,{children:`CmsFile.init()`}),` and `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` none.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Required<CmsFileInitOptions>`}),` — Object containing bound file storage handler callbacks.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCms } from '@dxtmisha/cms-api'

const file = new CmsFileLocal({ directory: './public/uploads', prefix: 'media', publicUrl: '/uploads' })

await initCms({
  file: file.toInitOptions()
})
`})}),`
`,c.jsx(n.h3,{id:`protected-abstract-backend-methods`,children:`Protected Abstract Backend Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract deleteFileRaw(fileKey: string): Promise<void>`}),` — Deletes a file by full resolved key (no-op if missing).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — Uploads binary file bytes with its MIME `,c.jsx(n.code,{children:`contentType`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-utility-methods`,children:`Protected Utility Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildFileKey(group: string | undefined, extension: string): string`}),` — Builds a unique, collision-safe, scoped storage key (`,c.jsx(n.code,{children:`<prefix>/g/<group>/<ts>-<uuid><ext>`}),` or `,c.jsx(n.code,{children:`<prefix>/root/<ts>-<uuid><ext>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected decodeBase64(encoded: string): Uint8Array`}),` — Isomorphically decodes a Base64 string into binary bytes via `,c.jsx(n.code,{children:`globalThis.atob`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected extractExtension(fileName?: unknown, contentType?: unknown): string`}),` — Extracts a safe lowercase extension (including leading dot) from an optional filename or MIME type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload>`}),` — Normalizes any supported `,c.jsx(n.code,{children:`CmsFileValue`}),` into `,c.jsx(n.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizePublicUrl(publicUrl?: unknown): string`}),` — Trims whitespace and trailing slashes from the optional public base URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected parseDataUrl(value: string): CmsFilePayload | undefined`}),` — Parses an RFC 2397 `,c.jsx(n.code,{children:`data:`}),` URL (supporting MIME parameters and `,c.jsx(n.code,{children:`;base64`}),`) into a normalized payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveFileKey(rawFile: string, group?: string | null): string | undefined`}),` — Validates and resolves a file key or `,c.jsx(n.code,{children:`publicUrl`}),`, enforcing prefix containment and blocking path traversal/NUL bytes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveUrl(fileKey: string): Promise<string> | string`}),` — Resolves a stored key into a public URL (override in subclasses to generate pre-signed URLs).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsfilebaseoptions`,children:`CmsFileBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional path prefix isolating files inside shared buckets or folders.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — Optional public base URL used by `,c.jsx(n.code,{children:`get()`}),` to build public file URLs.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfilepayload`,children:`CmsFilePayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bytes: Uint8Array`}),` — Binary file content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contentType: string`}),` — Resolved MIME content type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — Safe lowercase filename extension including leading dot (e.g. `,c.jsx(n.code,{children:`.png`}),`) or `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileprovider`,children:`CmsFileProvider`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`Required<CmsFileInitOptions>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — Returns bound file handler callbacks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — Shared prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loader, and `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` routing.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAbstract`}),` — Binary normalization, unique file key generation, prefix-contained key resolution, `,c.jsx(n.code,{children:`publicUrl`}),` resolution, and `,c.jsx(n.code,{children:`CmsFileProvider`}),` contract.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileLocal`}),` — Local filesystem adapter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAmazon`}),` — Amazon S3 adapter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — Cloudflare R2 adapter.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileGoogle`}),` — Google Cloud Storage adapter.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};