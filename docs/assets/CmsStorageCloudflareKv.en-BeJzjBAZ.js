import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsStorageCloudflareKv - Cloudflare Workers KV Provider`}),`
`,c.jsx(t.h1,{id:`cmsstoragecloudflarekv-class`,children:`CmsStorageCloudflareKv Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` class extends `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` to implement a `,c.jsx(t.code,{children:`CmsStorageProvider`}),` backed by `,c.jsx(t.strong,{children:`Cloudflare Workers KV`}),`, supporting both the official optional `,c.jsx(t.code,{children:`cloudflare`}),` SDK REST API and direct Workers `,c.jsx(t.code,{children:`KVNamespace`}),` runtime bindings.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dual Mode (SDK REST API & Workers Binding)`}),` — works in Node.js servers via `,c.jsx(t.code,{children:`cloudflare`}),` SDK (`,c.jsx(t.code,{children:`accountId`}),`, `,c.jsx(t.code,{children:`namespaceId`}),`, `,c.jsx(t.code,{children:`apiToken`}),`) and directly inside Cloudflare Workers via `,c.jsx(t.code,{children:`namespace`}),` (`,c.jsx(t.code,{children:`KVNamespace`}),`), with binding mode taking precedence.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sub-Minute & Native TTL Support`}),` — sets native KV `,c.jsx(t.code,{children:`expiration_ttl`}),` / `,c.jsx(t.code,{children:`expirationTtl`}),` when `,c.jsx(t.code,{children:`Math.ceil(ttlMs / 1000) >= 60`}),` seconds and preserves exact millisecond `,c.jsx(t.code,{children:`expiresAt`}),` in the JSON payload for shorter TTLs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Paginated Bulk Clear & Bounded Concurrency`}),` — uses `,c.jsx(t.code,{children:`keys.list`}),` + `,c.jsx(t.code,{children:`bulkDelete`}),` (up to `,c.jsx(t.code,{children:`10,000`}),` keys per batch, surfacing `,c.jsx(t.code,{children:`unsuccessful_keys`}),` via `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`) in SDK mode, or paginated `,c.jsx(t.code,{children:`list`}),` + bounded-concurrency `,c.jsx(t.code,{children:`delete`}),` chunks (`,c.jsx(t.code,{children:`50`}),` per chunk) on `,c.jsx(t.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single Shared Lazy Client`}),` — safely instantiates a single shared `,c.jsx(t.code,{children:`Cloudflare`}),` SDK client even across concurrent initial REST API calls.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly namespace?: CmsStorageCloudflareKvNamespace`}),` — Optional Cloudflare Workers `,c.jsx(t.code,{children:`KVNamespace`}),` binding.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly accountId: string`}),` — Trimmed Cloudflare account identifier (required in REST API mode).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly namespaceId: string`}),` — Trimmed Cloudflare KV namespace identifier (required in REST API mode).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly apiToken?: string`}),` — Optional Cloudflare API token used when constructing `,c.jsx(t.code,{children:`Cloudflare`}),` lazily.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly clientOptions?: ClientOptions`}),` — Optional `,c.jsx(t.code,{children:`Cloudflare`}),` SDK client configuration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: Cloudflare`}),` — Cached `,c.jsx(t.code,{children:`Cloudflare`}),` SDK client instance.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsstoragecloudflarekv`,children:c.jsx(t.code,{children:`new CmsStorageCloudflareKv`})}),`
`,c.jsxs(t.p,{children:[`Initializes the Cloudflare Workers KV storage provider. Validates non-empty `,c.jsx(t.code,{children:`accountId`}),` and `,c.jsx(t.code,{children:`namespaceId`}),` via `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),` when `,c.jsx(t.code,{children:`options.namespace`}),` is not provided.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageCloudflareKvOptions`}),` — Cloudflare KV binding or REST API configuration.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — Configured Cloudflare KV storage provider instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageCloudflareKv, initCmsApi } from '@dxtmisha/cms-api'

// REST API mode (Node.js)
const storage = new CmsStorageCloudflareKv({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  namespaceId: process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  apiToken: process.env.CLOUDFLARE_API_TOKEN,
  prefix: 'cms-storage'
})

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.h3,{id:`public-interface-inherited-from-cmsstorageabstract`,children:[`Public Interface (Inherited from `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads and parses a non-expired JSON entry from Cloudflare KV, lazily deleting expired entries.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — Serializes and stores a JSON entry with native TTL when >= `,c.jsx(t.code,{children:`60`}),` seconds and JSON `,c.jsx(t.code,{children:`expiresAt`}),` enforcement.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — Deletes a KV entry by key and optional group, ignoring `,c.jsx(t.code,{children:`404`}),` responses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(group?: string | null): Promise<void>`}),` — Lists and deletes all KV keys matching the group prefix or provider prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — Returns bound `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` callbacks for `,c.jsx(t.code,{children:`CmsStorage.init()`}),` or `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`protected-implementation-methods`,children:`Protected Implementation Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<Cloudflare>`}),` — Returns the configured `,c.jsx(t.code,{children:`Cloudflare`}),` SDK client, lazily importing `,c.jsx(t.code,{children:`cloudflare`}),` and creating a single shared instance when omitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearBindingByPrefix(namespace: CmsStorageCloudflareKvNamespace, prefix: string): Promise<void>`}),` — Paginates `,c.jsx(t.code,{children:`namespace.list()`}),` and deletes matching keys in bounded concurrency chunks (`,c.jsx(t.code,{children:`50`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — Delegates to `,c.jsx(t.code,{children:`clearBindingByPrefix()`}),` in binding mode or iterates `,c.jsx(t.code,{children:`keys.list()`}),` and batches `,c.jsx(t.code,{children:`bulkDelete()`}),` (`,c.jsx(t.code,{children:`10,000`}),` keys per batch) in REST API mode.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — Deletes a key via `,c.jsx(t.code,{children:`namespace.delete()`}),` or `,c.jsx(t.code,{children:`values.delete()`}),`, ignoring `,c.jsx(t.code,{children:`404`}),` responses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRestBatch(client: Cloudflare, batch: string[]): Promise<void>`}),` — Executes `,c.jsx(t.code,{children:`bulkDelete()`}),` for a batch of keys and throws if `,c.jsx(t.code,{children:`unsuccessful_keys`}),` is non-empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — Reads a UTF-8 JSON string via `,c.jsx(t.code,{children:`namespace.get(key, 'text')`}),` or `,c.jsx(t.code,{children:`values.get()`}),`, returning `,c.jsx(t.code,{children:`undefined`}),` when missing (`,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`404`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined`}),` — Converts millisecond TTL to native seconds (`,c.jsx(t.code,{children:`>= 60`}),`) or returns `,c.jsx(t.code,{children:`undefined`}),` for shorter/non-positive/non-finite values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — Writes a serialized JSON entry via `,c.jsx(t.code,{children:`namespace.put()`}),` or `,c.jsx(t.code,{children:`values.update()`}),` with optional native TTL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsstoragecloudflarekvoptions`,children:`CmsStorageCloudflareKvOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accountId?: string`}),` — Cloudflare account identifier (required when `,c.jsx(t.code,{children:`namespace`}),` is omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`namespaceId?: string`}),` — Cloudflare KV namespace identifier (required when `,c.jsx(t.code,{children:`namespace`}),` is omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiToken?: string`}),` — Optional Cloudflare API token for lazy SDK client creation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: Cloudflare`}),` — Optional pre-configured `,c.jsx(t.code,{children:`Cloudflare`}),` SDK client instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clientOptions?: ClientOptions`}),` — Optional `,c.jsx(t.code,{children:`ClientOptions`}),` passed when creating a `,c.jsx(t.code,{children:`Cloudflare`}),` SDK client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`namespace?: CmsStorageCloudflareKvNamespace`}),` — Optional Cloudflare Workers `,c.jsx(t.code,{children:`KVNamespace`}),` binding (overrides REST API mode).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — Optional key prefix isolating stored entries.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstoragecloudflarekvnamespace`,children:`CmsStorageCloudflareKvNamespace`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(key: string, type?: 'text'): Promise<string | null>`}),` — Reads a UTF-8 text value by key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>`}),` — Writes a value with optional `,c.jsx(t.code,{children:`expirationTtl`}),` in seconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete(key: string): Promise<void>`}),` — Deletes a key from the namespace.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{ keys: Array<{ name: string }>, list_complete: boolean, cursor?: string }>`}),` — Lists keys matching an optional prefix and cursor.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};