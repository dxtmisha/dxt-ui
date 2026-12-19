import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsStorageCloudflareKv - Cloudflare Workers KV Provider`}),`
`,c.jsx(n.h1,{id:`cmsstoragecloudflarekv-class`,children:`CmsStorageCloudflareKv Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` class extends `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` to implement a `,c.jsx(n.code,{children:`CmsStorageProvider`}),` backed by `,c.jsx(n.strong,{children:`Cloudflare Workers KV`}),`, supporting both the official optional `,c.jsx(n.code,{children:`cloudflare`}),` SDK REST API and direct Workers `,c.jsx(n.code,{children:`KVNamespace`}),` runtime bindings.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dual Mode (SDK REST API & Workers Binding)`}),` — works in Node.js servers via `,c.jsx(n.code,{children:`cloudflare`}),` SDK (`,c.jsx(n.code,{children:`accountId`}),`, `,c.jsx(n.code,{children:`namespaceId`}),`, `,c.jsx(n.code,{children:`apiToken`}),`) and directly inside Cloudflare Workers via `,c.jsx(n.code,{children:`namespace`}),` (`,c.jsx(n.code,{children:`KVNamespace`}),`), with binding mode taking precedence.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sub-Minute & Native TTL Support`}),` — sets native KV `,c.jsx(n.code,{children:`expiration_ttl`}),` / `,c.jsx(n.code,{children:`expirationTtl`}),` when `,c.jsx(n.code,{children:`Math.ceil(ttlMs / 1000) >= 60`}),` seconds and preserves exact millisecond `,c.jsx(n.code,{children:`expiresAt`}),` in the JSON payload for shorter TTLs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Paginated Bulk Clear & Bounded Concurrency`}),` — uses `,c.jsx(n.code,{children:`keys.list`}),` + `,c.jsx(n.code,{children:`bulkDelete`}),` (up to `,c.jsx(n.code,{children:`10,000`}),` keys per batch, surfacing `,c.jsx(n.code,{children:`unsuccessful_keys`}),` via `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`) in SDK mode, or paginated `,c.jsx(n.code,{children:`list`}),` + bounded-concurrency `,c.jsx(n.code,{children:`delete`}),` chunks (`,c.jsx(n.code,{children:`50`}),` per chunk) on `,c.jsx(n.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Shared Lazy Client`}),` — safely instantiates a single shared `,c.jsx(n.code,{children:`Cloudflare`}),` SDK client even across concurrent initial REST API calls.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties-and-constructor`,children:`Properties and Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly namespace?: CmsStorageCloudflareKvNamespace`}),` — Optional Cloudflare Workers `,c.jsx(n.code,{children:`KVNamespace`}),` binding.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly accountId: string`}),` — Trimmed Cloudflare account identifier (required in REST API mode).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly namespaceId: string`}),` — Trimmed Cloudflare KV namespace identifier (required in REST API mode).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly apiToken?: string`}),` — Optional Cloudflare API token used when constructing `,c.jsx(n.code,{children:`Cloudflare`}),` lazily.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly clientOptions?: ClientOptions`}),` — Optional `,c.jsx(n.code,{children:`Cloudflare`}),` SDK client configuration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: Cloudflare`}),` — Cached `,c.jsx(n.code,{children:`Cloudflare`}),` SDK client instance.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsstoragecloudflarekv`,children:c.jsx(n.code,{children:`new CmsStorageCloudflareKv`})}),`
`,c.jsxs(n.p,{children:[`Initializes the Cloudflare Workers KV storage provider. Validates non-empty `,c.jsx(n.code,{children:`accountId`}),` and `,c.jsx(n.code,{children:`namespaceId`}),` via `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),` when `,c.jsx(n.code,{children:`options.namespace`}),` is not provided.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageCloudflareKvOptions`}),` — Cloudflare KV binding or REST API configuration.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — Configured Cloudflare KV storage provider instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageCloudflareKv, initCms } from '@dxtmisha/cms-api'

// REST API mode (Node.js)
const storage = new CmsStorageCloudflareKv({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  namespaceId: process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  apiToken: process.env.CLOUDFLARE_API_TOKEN,
  prefix: 'cms-storage'
})

await initCms({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.h3,{id:`public-interface-inherited-from-cmsstorageabstract`,children:[`Public Interface (Inherited from `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads and parses a non-expired JSON entry from Cloudflare KV, lazily deleting expired entries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — Serializes and stores a JSON entry with native TTL when >= `,c.jsx(n.code,{children:`60`}),` seconds and JSON `,c.jsx(n.code,{children:`expiresAt`}),` enforcement.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — Deletes a KV entry by key and optional group, ignoring `,c.jsx(n.code,{children:`404`}),` responses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(group?: string | null): Promise<void>`}),` — Lists and deletes all KV keys matching the group prefix or provider prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — Returns bound `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` callbacks for `,c.jsx(n.code,{children:`CmsStorage.init()`}),` or `,c.jsx(n.code,{children:`initCms({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-implementation-methods`,children:`Protected Implementation Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<Cloudflare>`}),` — Returns the configured `,c.jsx(n.code,{children:`Cloudflare`}),` SDK client, lazily importing `,c.jsx(n.code,{children:`cloudflare`}),` and creating a single shared instance when omitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearBindingByPrefix(namespace: CmsStorageCloudflareKvNamespace, prefix: string): Promise<void>`}),` — Paginates `,c.jsx(n.code,{children:`namespace.list()`}),` and deletes matching keys in bounded concurrency chunks (`,c.jsx(n.code,{children:`50`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — Delegates to `,c.jsx(n.code,{children:`clearBindingByPrefix()`}),` in binding mode or iterates `,c.jsx(n.code,{children:`keys.list()`}),` and batches `,c.jsx(n.code,{children:`bulkDelete()`}),` (`,c.jsx(n.code,{children:`10,000`}),` keys per batch) in REST API mode.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — Deletes a key via `,c.jsx(n.code,{children:`namespace.delete()`}),` or `,c.jsx(n.code,{children:`values.delete()`}),`, ignoring `,c.jsx(n.code,{children:`404`}),` responses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRestBatch(client: Cloudflare, batch: string[]): Promise<void>`}),` — Executes `,c.jsx(n.code,{children:`bulkDelete()`}),` for a batch of keys and throws if `,c.jsx(n.code,{children:`unsuccessful_keys`}),` is non-empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — Reads a UTF-8 JSON string via `,c.jsx(n.code,{children:`namespace.get(key, 'text')`}),` or `,c.jsx(n.code,{children:`values.get()`}),`, returning `,c.jsx(n.code,{children:`undefined`}),` when missing (`,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`404`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined`}),` — Converts millisecond TTL to native seconds (`,c.jsx(n.code,{children:`>= 60`}),`) or returns `,c.jsx(n.code,{children:`undefined`}),` for shorter/non-positive/non-finite values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — Writes a serialized JSON entry via `,c.jsx(n.code,{children:`namespace.put()`}),` or `,c.jsx(n.code,{children:`values.update()`}),` with optional native TTL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsstoragecloudflarekvoptions`,children:`CmsStorageCloudflareKvOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accountId?: string`}),` — Cloudflare account identifier (required when `,c.jsx(n.code,{children:`namespace`}),` is omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`namespaceId?: string`}),` — Cloudflare KV namespace identifier (required when `,c.jsx(n.code,{children:`namespace`}),` is omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiToken?: string`}),` — Optional Cloudflare API token for lazy SDK client creation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: Cloudflare`}),` — Optional pre-configured `,c.jsx(n.code,{children:`Cloudflare`}),` SDK client instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clientOptions?: ClientOptions`}),` — Optional `,c.jsx(n.code,{children:`ClientOptions`}),` passed when creating a `,c.jsx(n.code,{children:`Cloudflare`}),` SDK client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`namespace?: CmsStorageCloudflareKvNamespace`}),` — Optional Cloudflare Workers `,c.jsx(n.code,{children:`KVNamespace`}),` binding (overrides REST API mode).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — Optional key prefix isolating stored entries.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstoragecloudflarekvnamespace`,children:`CmsStorageCloudflareKvNamespace`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(key: string, type?: 'text'): Promise<string | null>`}),` — Reads a UTF-8 text value by key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>`}),` — Writes a value with optional `,c.jsx(n.code,{children:`expirationTtl`}),` in seconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete(key: string): Promise<void>`}),` — Deletes a key from the namespace.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{ keys: Array<{ name: string }>, list_complete: boolean, cursor?: string }>`}),` — Lists keys matching an optional prefix and cursor.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};