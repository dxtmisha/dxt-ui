import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsStorageAbstract - Base Storage Provider (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsstorageabstract-class`,children:`CmsStorageAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` class extends `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` and is the `,c.jsx(t.strong,{children:`Abstract Base Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` implementing `,c.jsx(t.code,{children:`CmsStorageProvider`}),` for external key-value storage adapters (`,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(t.code,{children:`CmsStorageLocal`}),`). It inherits prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loading, and `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` routing from `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`, adding JSON serialization with TTL expiration and lazy expired-entry eviction under `,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Unified `,c.jsx(t.code,{children:`CmsStorageProvider`}),` Contract`]}),` — implements `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`clear`}),`, and `,c.jsx(t.code,{children:`toInitOptions()`}),`, binding all public handlers in the constructor so instances or destructured callbacks can be passed directly to `,c.jsx(t.code,{children:`CmsStorage.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Collision-Safe & Path-Traversal-Safe Isolation`}),` — separates ungrouped (`,c.jsx(t.code,{children:`root/<key>.json`}),`) and grouped (`,c.jsx(t.code,{children:`g/<group>/<key>.json`}),`) entries using `,c.jsx(t.code,{children:`encodeSegment()`}),` (percent-encoding URI characters and dot segments `,c.jsx(t.code,{children:`'.'`}),` / `,c.jsx(t.code,{children:`'..'`}),`) together with normalized `,c.jsx(t.code,{children:`prefix`}),` isolation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified JSON TTL Envelope`}),` — stores `,c.jsx(t.code,{children:`{ value, expiresAt? }`}),` and lazily removes expired entries during `,c.jsx(t.code,{children:`get()`}),`, tolerating best-effort cleanup failures without breaking reads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Handling`}),` — validates required configuration via `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, wraps missing optional SDK packages via `,c.jsx(t.code,{children:`loadSdk()`}),`, and routes serialization and backend operation failures through `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly errorGroup: string`}),` — `,c.jsx(t.code,{children:`ErrorCenter`}),` group name (`,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` / `,c.jsx(t.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly prefix: string`}),` — `,c.jsxs(t.em,{children:[`(Inherited from `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`)`]}),` Normalized key prefix isolating all entries owned by this provider instance (surrounding/duplicate POSIX & Windows slashes, dot segments, and NUL bytes removed).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsstorageabstract`,children:c.jsx(t.code,{children:`new CmsStorageAbstract`})}),`
`,c.jsxs(t.p,{children:[`Initializes the base storage provider, normalizes `,c.jsx(t.code,{children:`options.prefix`}),`, and binds `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, and `,c.jsx(t.code,{children:`clear`}),` to the instance context.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageBaseOptions = {}`}),` — Optional base storage configuration.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` — Base storage provider instance (invoked via `,c.jsx(t.code,{children:`super(options)`}),` in subclasses).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageAbstract, type CmsStorageBaseOptions } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-interface`,children:`Public Interface`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Reads and parses a stored value by key and optional group. Returns `,c.jsx(t.code,{children:`undefined`}),` when the key is invalid, missing, corrupted, or expired. Expired entries are deleted lazily from the backing store.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Storage key (normalized via `,c.jsx(t.code,{children:`CmsVerification.normalizeKey()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group (normalized via `,c.jsx(t.code,{children:`CmsVerification.normalizeGroup()`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Stored value or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const record = await storage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Serializes a JSON-compatible value with an optional millisecond TTL and writes it to the backing store. Ignores blank or non-string keys and routes serialization or backend write failures through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` with code `,c.jsx(t.code,{children:`'write'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: unknown`}),` — Storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — JSON-serializable value to store.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: number | null`}),` — Optional time-to-live in milliseconds (non-positive or non-finite values store persistently).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — Resolves once the entry is written.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.set('login:admin', { attempts: 1 }, 60_000, 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Deletes a stored entry by key and optional logical group from the backing store. Ignores blank or non-string keys.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — Resolves once the entry is removed.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`clear`,children:c.jsx(t.code,{children:`clear`})}),`
`,c.jsxs(t.p,{children:[`Deletes all entries belonging to the specified group, or all entries under the provider's normalized `,c.jsx(t.code,{children:`prefix`}),` when `,c.jsx(t.code,{children:`group`}),` is omitted or blank.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group to clear.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — Resolves once matching entries are cleared.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.clear('auth:rate-limit')
await storage.clear()
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Returns bound `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` callbacks compatible with `,c.jsx(t.code,{children:`CmsStorage.init()`}),` and `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` none.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Required<CmsStorageInitOptions>`}),` — Object containing bound storage handler callbacks.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({ directory: './.cms-storage', prefix: 'cms' })

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h3,{id:`protected-abstract-backend-methods`,children:`Protected Abstract Backend Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract clearByPrefix(prefix: string): Promise<void>`}),` — Deletes all backend entries whose keys start with `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract deleteRaw(storageKey: string): Promise<void>`}),` — Deletes a raw entry by full resolved storage key (no-op if missing).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readRaw(storageKey: string): Promise<string | undefined>`}),` — Reads a raw serialized UTF-8 string entry by storage key, returning `,c.jsx(t.code,{children:`undefined`}),` when missing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — Writes a serialized UTF-8 JSON entry string with optional normalized `,c.jsx(t.code,{children:`ttlMs`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-utility-methods`,children:`Protected Utility Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected parseEntry(raw: string): { expired: boolean, value: unknown }`}),` — Safely parses a raw JSON envelope string and evaluates finite numeric `,c.jsx(t.code,{children:`expiresAt`}),` expiration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected serializeEntry(value: unknown, ttlMs?: number): string`}),` — Serializes `,c.jsx(t.code,{children:`{ value, expiresAt? }`}),` into a JSON string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toGroupPrefix(group?: string | null): string`}),` — Resolves the backend key prefix for `,c.jsx(t.code,{children:`clear(group)`}),` (returns `,c.jsx(t.code,{children:`basePrefix`}),` when `,c.jsx(t.code,{children:`group`}),` is omitted, `,c.jsx(t.code,{children:`null`}),`, or empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toStorageKey(key: string, group?: string | null): string`}),` — Resolves the full collision-safe backend key (`,c.jsx(t.code,{children:`<prefix>/g/<group>/<key>.json`}),` or `,c.jsx(t.code,{children:`<prefix>/root/<key>.json`}),`) via `,c.jsx(t.code,{children:`buildScopedKey()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.em,{children:[`(Inherited from `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`)`]}),`: `,c.jsx(t.code,{children:`isNotFoundError()`}),`, `,c.jsx(t.code,{children:`getBasePrefix()`}),`, `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, `,c.jsx(t.code,{children:`buildScopedKey()`}),`, `,c.jsx(t.code,{children:`encodeSegment()`}),`, `,c.jsx(t.code,{children:`handleError()`}),`, `,c.jsx(t.code,{children:`handleSdkError()`}),`, `,c.jsx(t.code,{children:`loadSdk()`}),`, `,c.jsx(t.code,{children:`normalizePrefix()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`one-time-read`,children:`One-time Read`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads and deletes an entry via `,c.jsx(t.code,{children:`consumeRaw()`}),`. Backends with atomic transports override `,c.jsx(t.code,{children:`consumeRaw()`}),` for strict atomicity.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsstoragebaseoptions`,children:`CmsStorageBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Alias of `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional key prefix isolating storage entries in shared buckets or namespaces.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageentry`,children:`CmsStorageEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Stored JSON-serializable payload value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expiresAt?: number`}),` — Optional expiration timestamp in milliseconds since Unix epoch.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageinitoptions`,children:`CmsStorageInitOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get?: CmsStorageGetListener`}),` — Custom key read handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set?: CmsStorageSetListener`}),` — Custom key write handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: CmsStorageRemoveListener`}),` — Custom key remove handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear?: CmsStorageClearListener`}),` — Custom storage clear handler.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageprovider`,children:`CmsStorageProvider`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`Required<CmsStorageInitOptions>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — Returns bound storage handler callbacks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` extends `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` as the base class for external CMS key-value storage adapters:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — Shared prefix normalization, scoped key layout, segment encoding, SDK 404 detection, config validation, lazy SDK loader, and `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` integration.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` — JSON TTL envelope, lazy expiry eviction, group prefix helpers, and `,c.jsx(t.code,{children:`CmsStorageProvider`}),` contract.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — Cloudflare Workers KV adapter via `,c.jsx(t.code,{children:`cloudflare`}),` SDK REST API or Workers `,c.jsx(t.code,{children:`KVNamespace`}),` binding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageLocal`}),` — Local filesystem JSON key-value adapter using Node.js `,c.jsx(t.code,{children:`node:fs/promises`}),` and `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};