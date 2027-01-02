import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsStorage - Key-Value Storage (Static)`}),`
`,c.jsx(t.h1,{id:`cmsstorage-class`,children:`CmsStorage Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsStorage`}),` class is a `,c.jsx(t.strong,{children:`Static Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` for storing and retrieving cross-request key-value data with optional TTL expiration and logical grouping, supporting pluggable external backends (such as Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached, or Cloudflare KV). When no external listeners are configured via `,c.jsx(t.code,{children:`CmsStorage.init()`}),`, it automatically falls back to a lazily initialized, self-pruning in-memory `,c.jsx(t.code,{children:`Map`}),` with deep object cloning via `,c.jsx(t.code,{children:`copyObject()`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy In-Memory Fallback with TTL`}),` — allocates the backing `,c.jsx(t.code,{children:`Map`}),` only on the first write (`,c.jsx(t.code,{children:`set`}),`), lazily evicts expired keys on `,c.jsx(t.code,{children:`get`}),`, and prunes expired entries automatically when reaching `,c.jsx(t.code,{children:`1000`}),` entries.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pluggable External Providers (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — allows configuring `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, and `,c.jsx(t.code,{children:`clear`}),` callbacks independently for distributed multi-instance stores (Redis, KV, Nitro storage).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Logical Grouping (`,c.jsx(t.code,{children:`group`}),`)`]}),` — normalizes optional group names via `,c.jsx(t.code,{children:`CmsVerification.normalizeGroup()`}),` and isolates keys by group without collisions so `,c.jsx(t.code,{children:`clear(group)`}),` only removes entries within that group.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deep Immutability & Boundary Safety`}),` — deep-clones objects, arrays, and built-in types (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`) via `,c.jsx(t.code,{children:`copyObject()`}),`, ignores empty/whitespace/non-string keys, and safely stores falsy values (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(t.h4,{id:`cmsstorageinit`,children:c.jsx(t.code,{children:`CmsStorage.init`})}),`
`,c.jsxs(t.p,{children:[`Registers optional external storage listeners (e.g. Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached). Passing `,c.jsx(t.code,{children:`undefined`}),` for any listener leaves that operation on the built-in in-memory implementation.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListener?: CmsStorageGetListener`}),` — Custom synchronous or asynchronous handler for reading values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setListener?: CmsStorageSetListener`}),` — Custom synchronous or asynchronous handler for writing values with optional TTL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeListener?: CmsStorageRemoveListener`}),` — Custom synchronous or asynchronous handler for removing values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clearListener?: CmsStorageClearListener`}),` — Custom synchronous or asynchronous handler for clearing all or group-scoped entries.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`typeof CmsStorage`}),` — The `,c.jsx(t.code,{children:`CmsStorage`}),` class constructor for optional call chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:"import { CmsStorage } from '@dxtmisha/cms-api'\n\nCmsStorage.init(\n  async (key, group) => redis.get(`${group ?? 'default'}:${key}`),\n  async (key, value, ttlMs, group) => redis.set(`${group ?? 'default'}:${key}`, value, { px: ttlMs }),\n  async (key, group) => redis.del(`${group ?? 'default'}:${key}`),\n  async (group) => redis.clearGroup(group)\n)\n"})}),`
`,c.jsx(t.h4,{id:`cmsstoragereset`,children:c.jsx(t.code,{children:`CmsStorage.reset`})}),`
`,c.jsxs(t.p,{children:[`Resets all custom storage listeners back to the built-in in-memory implementation, clears all stored in-memory entries, and releases the internal `,c.jsx(t.code,{children:`Map`}),` reference.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

CmsStorage.reset()
`})}),`
`,c.jsx(t.h3,{id:`storage-operations`,children:`Storage Operations`}),`
`,c.jsx(t.h4,{id:`cmsstoragehas`,children:c.jsx(t.code,{children:`CmsStorage.has`})}),`
`,c.jsxs(t.p,{children:[`Checks whether a non-expired entry exists for the given key and optional group (including falsy stored values such as `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, or `,c.jsx(t.code,{children:`null`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if a non-expired value exists, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const exists = await CmsStorage.has('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageget`,children:c.jsx(t.code,{children:`CmsStorage.get`})}),`
`,c.jsxs(t.p,{children:[`Reads a value by normalized key and optional group from the configured external listener or the built-in in-memory store. Returns `,c.jsx(t.code,{children:`undefined`}),` when the key is empty, non-string, missing, or expired.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Deep-cloned stored value, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const record = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageset`,children:c.jsx(t.code,{children:`CmsStorage.set`})}),`
`,c.jsxs(t.p,{children:[`Stores a value with an optional TTL in milliseconds via the configured external listener or the built-in in-memory store. Does nothing when `,c.jsx(t.code,{children:`key`}),` is empty, whitespace-only, or non-string; non-positive or non-finite `,c.jsx(t.code,{children:`ttlMs`}),` values are treated as persistent (no expiration).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: unknown`}),` — Storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Value to store.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: number | null`}),` — Optional time-to-live in milliseconds (positive integer `,c.jsx(t.code,{children:`>= 1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.set('login:admin', { attempts: 1 }, 15 * 60 * 1000, 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageremove`,children:c.jsx(t.code,{children:`CmsStorage.remove`})}),`
`,c.jsx(t.p,{children:`Removes a stored value by normalized key and optional group via the configured external listener or the built-in in-memory store.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageclear`,children:c.jsx(t.code,{children:`CmsStorage.clear`})}),`
`,c.jsxs(t.p,{children:[`Clears all entries (or only entries belonging to the specified `,c.jsx(t.code,{children:`group`}),`) via the configured external listener or built-in in-memory store.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Optional logical storage group to clear. When omitted or blank, clears all entries.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.clear('auth:rate-limit')
await CmsStorage.clear()
`})}),`
`,c.jsx(t.h3,{id:`one-time-read`,children:`One-time Read`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorage.consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads a stored entry and deletes it in the same operation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsstoragegetlistener`,children:c.jsx(t.code,{children:`CmsStorageGetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, group?: string) => Promise<unknown> | unknown`}),` — Custom callback signature for reading a stored value.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstoragesetlistener`,children:c.jsx(t.code,{children:`CmsStorageSetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, value: unknown, ttlMs?: number, group?: string) => Promise<void> | void`}),` — Custom callback signature for writing a value with optional TTL.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageremovelistener`,children:c.jsx(t.code,{children:`CmsStorageRemoveListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, group?: string) => Promise<void> | void`}),` — Custom callback signature for removing a stored value.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageclearlistener`,children:c.jsx(t.code,{children:`CmsStorageClearListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(group?: string) => Promise<void> | void`}),` — Custom callback signature for clearing all or group-scoped entries.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageinitoptions`,children:c.jsx(t.code,{children:`CmsStorageInitOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get?: CmsStorageGetListener`}),` — Custom key read handler for `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set?: CmsStorageSetListener`}),` — Custom key write handler for `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: CmsStorageRemoveListener`}),` — Custom key remove handler for `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear?: CmsStorageClearListener`}),` — Custom clear handler for `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};