import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsStorageAbstract - Base Storage Provider (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsstorageabstract-class`,children:`CmsStorageAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` class extends `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` and is the `,c.jsx(n.strong,{children:`Abstract Base Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` implementing `,c.jsx(n.code,{children:`CmsStorageProvider`}),` for external key-value storage adapters (`,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(n.code,{children:`CmsStorageLocal`}),`). It inherits prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loading, and `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` routing from `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`, adding JSON serialization with TTL expiration and lazy expired-entry eviction under `,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Unified `,c.jsx(n.code,{children:`CmsStorageProvider`}),` Contract`]}),` — implements `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`clear`}),`, and `,c.jsx(n.code,{children:`toInitOptions()`}),`, binding all public handlers in the constructor so instances or destructured callbacks can be passed directly to `,c.jsx(n.code,{children:`CmsStorage.init()`}),` or `,c.jsx(n.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Collision-Safe & Path-Traversal-Safe Isolation`}),` — separates ungrouped (`,c.jsx(n.code,{children:`root/<key>.json`}),`) and grouped (`,c.jsx(n.code,{children:`g/<group>/<key>.json`}),`) entries using `,c.jsx(n.code,{children:`encodeSegment()`}),` (percent-encoding URI characters and dot segments `,c.jsx(n.code,{children:`'.'`}),` / `,c.jsx(n.code,{children:`'..'`}),`) together with normalized `,c.jsx(n.code,{children:`prefix`}),` isolation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified JSON TTL Envelope`}),` — stores `,c.jsx(n.code,{children:`{ value, expiresAt? }`}),` and lazily removes expired entries during `,c.jsx(n.code,{children:`get()`}),`, tolerating best-effort cleanup failures without breaking reads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Handling`}),` — validates required configuration via `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, wraps missing optional SDK packages via `,c.jsx(n.code,{children:`loadSdk()`}),`, and routes serialization and backend operation failures through `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly errorGroup: string`}),` — `,c.jsx(n.code,{children:`ErrorCenter`}),` group name (`,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` / `,c.jsx(n.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly prefix: string`}),` — `,c.jsxs(n.em,{children:[`(Inherited from `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`)`]}),` Normalized key prefix isolating all entries owned by this provider instance (surrounding/duplicate POSIX & Windows slashes, dot segments, and NUL bytes removed).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsstorageabstract`,children:c.jsx(n.code,{children:`new CmsStorageAbstract`})}),`
`,c.jsxs(n.p,{children:[`Initializes the base storage provider, normalizes `,c.jsx(n.code,{children:`options.prefix`}),`, and binds `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, and `,c.jsx(n.code,{children:`clear`}),` to the instance context.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageBaseOptions = {}`}),` — Optional base storage configuration.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` — Base storage provider instance (invoked via `,c.jsx(n.code,{children:`super(options)`}),` in subclasses).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageAbstract, type CmsStorageBaseOptions } from '@dxtmisha/cms-api'

export class CustomStorageProvider extends CmsStorageAbstract {
  constructor(options: CmsStorageBaseOptions = {}) {
    super(options)
  }

  protected async readRaw(storageKey: string): Promise<string | undefined> {
    return undefined
  }

  protected async writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void> {}
  protected async deleteRaw(storageKey: string): Promise<void> {}
  protected async clearByPrefix(prefix: string): Promise<void> {}
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-interface`,children:`Public Interface`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Reads and parses a stored value by key and optional group. Returns `,c.jsx(n.code,{children:`undefined`}),` when the key is invalid, missing, corrupted, or expired. Expired entries are deleted lazily from the backing store.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Storage key (normalized via `,c.jsx(n.code,{children:`CmsVerification.normalizeKey()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group (normalized via `,c.jsx(n.code,{children:`CmsVerification.normalizeGroup()`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Stored value or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const record = await storage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Serializes a JSON-compatible value with an optional millisecond TTL and writes it to the backing store. Ignores blank or non-string keys and routes serialization or backend write failures through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` with code `,c.jsx(n.code,{children:`'write'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — Storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — JSON-serializable value to store.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: number | null`}),` — Optional time-to-live in milliseconds (non-positive or non-finite values store persistently).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Resolves once the entry is written.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.set('login:admin', { attempts: 1 }, 60_000, 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Deletes a stored entry by key and optional logical group from the backing store. Ignores blank or non-string keys.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Resolves once the entry is removed.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`clear`,children:c.jsx(n.code,{children:`clear`})}),`
`,c.jsxs(n.p,{children:[`Deletes all entries belonging to the specified group, or all entries under the provider's normalized `,c.jsx(n.code,{children:`prefix`}),` when `,c.jsx(n.code,{children:`group`}),` is omitted or blank.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group to clear.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Resolves once matching entries are cleared.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.clear('auth:rate-limit')
await storage.clear()
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Returns bound `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` callbacks compatible with `,c.jsx(n.code,{children:`CmsStorage.init()`}),` and `,c.jsx(n.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` none.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Required<CmsStorageInitOptions>`}),` — Object containing bound storage handler callbacks.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({ directory: './.cms-storage', prefix: 'cms' })

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h3,{id:`protected-abstract-backend-methods`,children:`Protected Abstract Backend Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract clearByPrefix(prefix: string): Promise<void>`}),` — Deletes all backend entries whose keys start with `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract deleteRaw(storageKey: string): Promise<void>`}),` — Deletes a raw entry by full resolved storage key (no-op if missing).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readRaw(storageKey: string): Promise<string | undefined>`}),` — Reads a raw serialized UTF-8 string entry by storage key, returning `,c.jsx(n.code,{children:`undefined`}),` when missing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — Writes a serialized UTF-8 JSON entry string with optional normalized `,c.jsx(n.code,{children:`ttlMs`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-utility-methods`,children:`Protected Utility Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected parseEntry(raw: string): { expired: boolean, value: unknown }`}),` — Safely parses a raw JSON envelope string and evaluates finite numeric `,c.jsx(n.code,{children:`expiresAt`}),` expiration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected serializeEntry(value: unknown, ttlMs?: number): string`}),` — Serializes `,c.jsx(n.code,{children:`{ value, expiresAt? }`}),` into a JSON string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toGroupPrefix(group?: string | null): string`}),` — Resolves the backend key prefix for `,c.jsx(n.code,{children:`clear(group)`}),` (returns `,c.jsx(n.code,{children:`basePrefix`}),` when `,c.jsx(n.code,{children:`group`}),` is omitted, `,c.jsx(n.code,{children:`null`}),`, or empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toStorageKey(key: string, group?: string | null): string`}),` — Resolves the full collision-safe backend key (`,c.jsx(n.code,{children:`<prefix>/g/<group>/<key>.json`}),` or `,c.jsx(n.code,{children:`<prefix>/root/<key>.json`}),`) via `,c.jsx(n.code,{children:`buildScopedKey()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.em,{children:[`(Inherited from `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`)`]}),`: `,c.jsx(n.code,{children:`isNotFoundError()`}),`, `,c.jsx(n.code,{children:`getBasePrefix()`}),`, `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, `,c.jsx(n.code,{children:`buildScopedKey()`}),`, `,c.jsx(n.code,{children:`encodeSegment()`}),`, `,c.jsx(n.code,{children:`handleError()`}),`, `,c.jsx(n.code,{children:`handleSdkError()`}),`, `,c.jsx(n.code,{children:`loadSdk()`}),`, `,c.jsx(n.code,{children:`normalizePrefix()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`one-time-read`,children:`One-time Read`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads and deletes an entry via `,c.jsx(n.code,{children:`consumeRaw()`}),`. Backends with atomic transports override `,c.jsx(n.code,{children:`consumeRaw()`}),` for strict atomicity.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsstoragebaseoptions`,children:`CmsStorageBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Alias of `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional key prefix isolating storage entries in shared buckets or namespaces.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageentry`,children:`CmsStorageEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Stored JSON-serializable payload value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expiresAt?: number`}),` — Optional expiration timestamp in milliseconds since Unix epoch.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageinitoptions`,children:`CmsStorageInitOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get?: CmsStorageGetListener`}),` — Custom key read handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set?: CmsStorageSetListener`}),` — Custom key write handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: CmsStorageRemoveListener`}),` — Custom key remove handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear?: CmsStorageClearListener`}),` — Custom storage clear handler.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageprovider`,children:`CmsStorageProvider`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`Required<CmsStorageInitOptions>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — Returns bound storage handler callbacks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` extends `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` as the base class for external CMS key-value storage adapters:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — Shared prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loader, and `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` integration.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` — JSON TTL envelope, lazy expiry eviction, group prefix helpers, and `,c.jsx(n.code,{children:`CmsStorageProvider`}),` contract.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — Cloudflare Workers KV adapter via `,c.jsx(n.code,{children:`cloudflare`}),` SDK REST API or Workers `,c.jsx(n.code,{children:`KVNamespace`}),` binding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageLocal`}),` — Local filesystem JSON key-value adapter using Node.js `,c.jsx(n.code,{children:`node:fs/promises`}),` and `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};