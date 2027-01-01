import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsStorage - Key-Value Storage (Static)`}),`
`,c.jsx(n.h1,{id:`cmsstorage-class`,children:`CmsStorage Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsStorage`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for storing and retrieving cross-request key-value data with optional TTL expiration and logical grouping, supporting pluggable external backends (such as Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached, or Cloudflare KV). When no external listeners are configured via `,c.jsx(n.code,{children:`CmsStorage.init()`}),`, it automatically falls back to a lazily initialized, self-pruning in-memory `,c.jsx(n.code,{children:`Map`}),` with deep object cloning via `,c.jsx(n.code,{children:`copyObject()`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy In-Memory Fallback with TTL`}),` — allocates the backing `,c.jsx(n.code,{children:`Map`}),` only on the first write (`,c.jsx(n.code,{children:`set`}),`), lazily evicts expired keys on `,c.jsx(n.code,{children:`get`}),`, and prunes expired entries automatically when reaching `,c.jsx(n.code,{children:`1000`}),` entries.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Pluggable External Providers (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — allows configuring `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, and `,c.jsx(n.code,{children:`clear`}),` callbacks independently for distributed multi-instance stores (Redis, KV, Nitro storage).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Logical Grouping (`,c.jsx(n.code,{children:`group`}),`)`]}),` — normalizes optional group names via `,c.jsx(n.code,{children:`CmsVerification.normalizeGroup()`}),` and isolates keys by group without collisions so `,c.jsx(n.code,{children:`clear(group)`}),` only removes entries within that group.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deep Immutability & Boundary Safety`}),` — deep-clones objects, arrays, and built-in types (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`) via `,c.jsx(n.code,{children:`copyObject()`}),`, ignores empty/whitespace/non-string keys, and safely stores falsy values (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsx(n.h4,{id:`cmsstorageinit`,children:c.jsx(n.code,{children:`CmsStorage.init`})}),`
`,c.jsxs(n.p,{children:[`Registers optional external storage listeners (e.g. Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached). Passing `,c.jsx(n.code,{children:`undefined`}),` for any listener leaves that operation on the built-in in-memory implementation.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListener?: CmsStorageGetListener`}),` — Custom synchronous or asynchronous handler for reading values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setListener?: CmsStorageSetListener`}),` — Custom synchronous or asynchronous handler for writing values with optional TTL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeListener?: CmsStorageRemoveListener`}),` — Custom synchronous or asynchronous handler for removing values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clearListener?: CmsStorageClearListener`}),` — Custom synchronous or asynchronous handler for clearing all or group-scoped entries.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`typeof CmsStorage`}),` — The `,c.jsx(n.code,{children:`CmsStorage`}),` class constructor for optional call chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:"import { CmsStorage } from '@dxtmisha/cms-api'\n\nCmsStorage.init(\n  async (key, group) => redis.get(`${group ?? 'default'}:${key}`),\n  async (key, value, ttlMs, group) => redis.set(`${group ?? 'default'}:${key}`, value, { px: ttlMs }),\n  async (key, group) => redis.del(`${group ?? 'default'}:${key}`),\n  async (group) => redis.clearGroup(group)\n)\n"})}),`
`,c.jsx(n.h4,{id:`cmsstoragereset`,children:c.jsx(n.code,{children:`CmsStorage.reset`})}),`
`,c.jsxs(n.p,{children:[`Resets all custom storage listeners back to the built-in in-memory implementation, clears all stored in-memory entries, and releases the internal `,c.jsx(n.code,{children:`Map`}),` reference.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

CmsStorage.reset()
`})}),`
`,c.jsx(n.h3,{id:`storage-operations`,children:`Storage Operations`}),`
`,c.jsx(n.h4,{id:`cmsstoragehas`,children:c.jsx(n.code,{children:`CmsStorage.has`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a non-expired entry exists for the given key and optional group (including falsy stored values such as `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, or `,c.jsx(n.code,{children:`null`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if a non-expired value exists, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const exists = await CmsStorage.has('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageget`,children:c.jsx(n.code,{children:`CmsStorage.get`})}),`
`,c.jsxs(n.p,{children:[`Reads a value by normalized key and optional group from the configured external listener or the built-in in-memory store. Returns `,c.jsx(n.code,{children:`undefined`}),` when the key is empty, non-string, missing, or expired.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Deep-cloned stored value, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const record = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageset`,children:c.jsx(n.code,{children:`CmsStorage.set`})}),`
`,c.jsxs(n.p,{children:[`Stores a value with an optional TTL in milliseconds via the configured external listener or the built-in in-memory store. Does nothing when `,c.jsx(n.code,{children:`key`}),` is empty, whitespace-only, or non-string; non-positive or non-finite `,c.jsx(n.code,{children:`ttlMs`}),` values are treated as persistent (no expiration).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — Storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Value to store.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: number | null`}),` — Optional time-to-live in milliseconds (positive integer `,c.jsx(n.code,{children:`>= 1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.set('login:admin', { attempts: 1 }, 15 * 60 * 1000, 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageremove`,children:c.jsx(n.code,{children:`CmsStorage.remove`})}),`
`,c.jsx(n.p,{children:`Removes a stored value by normalized key and optional group via the configured external listener or the built-in in-memory store.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Storage key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group (for example, `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageclear`,children:c.jsx(n.code,{children:`CmsStorage.clear`})}),`
`,c.jsxs(n.p,{children:[`Clears all entries (or only entries belonging to the specified `,c.jsx(n.code,{children:`group`}),`) via the configured external listener or built-in in-memory store.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Optional logical storage group to clear. When omitted or blank, clears all entries.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.clear('auth:rate-limit')
await CmsStorage.clear()
`})}),`
`,c.jsx(n.h3,{id:`one-time-read`,children:`One-time Read`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorage.consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Reads a stored entry and deletes it in the same operation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsstoragegetlistener`,children:c.jsx(n.code,{children:`CmsStorageGetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, group?: string) => Promise<unknown> | unknown`}),` — Custom callback signature for reading a stored value.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstoragesetlistener`,children:c.jsx(n.code,{children:`CmsStorageSetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, value: unknown, ttlMs?: number, group?: string) => Promise<void> | void`}),` — Custom callback signature for writing a value with optional TTL.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageremovelistener`,children:c.jsx(n.code,{children:`CmsStorageRemoveListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, group?: string) => Promise<void> | void`}),` — Custom callback signature for removing a stored value.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageclearlistener`,children:c.jsx(n.code,{children:`CmsStorageClearListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(group?: string) => Promise<void> | void`}),` — Custom callback signature for clearing all or group-scoped entries.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageinitoptions`,children:c.jsx(n.code,{children:`CmsStorageInitOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get?: CmsStorageGetListener`}),` — Custom key read handler for `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set?: CmsStorageSetListener`}),` — Custom key write handler for `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: CmsStorageRemoveListener`}),` — Custom key remove handler for `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear?: CmsStorageClearListener`}),` — Custom clear handler for `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};