import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/ApiCache - API Response Caching`}),`
`,c.jsx(t.h1,{id:`apicache-class`,children:`ApiCache Class`}),`
`,c.jsx(t.p,{children:`A class for caching API responses. It allows storing query results in memory or an external storage, preventing redundant network calls within a specified period. In the current implementation, caching is active by default only on the server side (SSR) to speed up rendering and reduce API load during concurrent requests.`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ApiCache`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for low-level cache management. In most cases, it is recommended to interact with caching through the `,c.jsx(t.code,{children:`cache`}),` parameter in `,c.jsx(t.code,{children:`ApiInstance`}),` or the global `,c.jsx(t.code,{children:`Api`}),` object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Key Management`}),` — generates unique cache keys based on request parameters (path, method, body, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible TTL (Time To Live)`}),` — allows setting the storage duration for each request individually or using a default (24 hours).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Optimization`}),` — prevents unnecessary API calls in the Node.js environment. Disabled by default in the browser (only works if explicitly enabled through configuration parameters).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Listener Support`}),` — ability to connect external storage (e.g., Redis, Nitro Storage) via callback functions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Background Cleanup`}),` — automatically removes expired entries when accessing the cache.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.p,{children:`Methods for managing cache entries.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(key: string): Promise<T | undefined>`}),` — Retrieves a value from the cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByFetch<T>(fetch: ApiFetch): Promise<T | undefined>`}),` — Retrieves a value using request options as the key source.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(key: string, value: T, age?: number): Promise<void>`}),` — Stores a value in the cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByFetch<T>(fetch: ApiFetch, value: T): Promise<void>`}),` — Stores a value using request options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key: string): Promise<void>`}),` — Manually removes an entry.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(getListener, setListener, removeListener, cacheStepAgeClearOld?): void`}),` — Configures the cache with storage listeners.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Clears in-memory items and detaches listeners.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h4,{id:`apicacheitemt`,children:c.jsx(t.code,{children:`ApiCacheItem<T>`})}),`
`,c.jsx(t.p,{children:`The structure of a cached record.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — The cached data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age?: number`}),` — TTL in seconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheAge: number`}),` — Creation timestamp (ms).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`apicachelist`,children:c.jsx(t.code,{children:`ApiCacheList`})}),`
`,c.jsx(t.p,{children:`An internal dictionary for in-memory storage fallback.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[key: string]: ApiCacheItem`}),` — Key-value pairs of cached items.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization-and-external-storage`,children:`Initialization and External Storage`}),`
`,c.jsxs(t.p,{children:[`By default, `,c.jsx(t.code,{children:`ApiCache`}),` stores records in the process RAM and works only on the server side. While this is fast, it has limitations in production environments:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cluster Synchronization`}),`: In a multi-instance setup, caches are not shared between processes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Process Restarts`}),`: Memory is cleared whenever the server restarts or a serverless function "cold starts".`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Memory Limits`}),`: Storing large amounts of data in RAM can lead to increased memory consumption.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`To solve these issues, you must initialize `,c.jsx(t.code,{children:`ApiCache`}),` with the `,c.jsx(t.code,{children:`init`}),` method, providing listeners that bridge it to an external storage mechanism.`]}),`
`,c.jsxs(t.p,{children:[`If an external storage operation fails or throws an error, `,c.jsx(t.code,{children:`ApiCache`}),` reports it to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`api`}),` / `,c.jsx(t.code,{children:`cacheSet`}),`, `,c.jsx(t.code,{children:`cacheGet`}),`, `,c.jsx(t.code,{children:`cacheRemove`}),`) and keeps the value in memory. Reads use that value until its TTL expires, then check the external storage.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Important: You must call `,c.jsx(t.code,{children:`ApiCache.init()`}),` during your application's bootstrap phase (before the first API request) to ensure the cache is correctly configured.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`nodejs-custom-storage`,children:`Node.js (Custom Storage)`}),`
`,c.jsx(t.p,{children:`In a standard Node.js environment, you can use listeners to interact with a centralized database or a persistent cache like Redis.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiCache } from '@dxtmisha/functional-basic'

// Configuration with storage listeners
ApiCache.init(
  // 1. Get data from external storage
  async (key) => await myExternalStorage.get(key),
  
  // 2. Save data to external storage
  async (key, value) => {
    await myExternalStorage.put(key, value)
    return true // Return true to indicate successful external storage
  },
  
  // 3. Remove data from external storage
  async (key) => {
    await myExternalStorage.delete(key)
    return true
  },
  
  // 4. Optional: threshold for background cleanup trigger
  16384
)
`})}),`
`,c.jsx(t.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(t.p,{children:[`In Nuxt/Nitro, the recommended approach is to use the built-in `,c.jsx(t.code,{children:`useStorage`}),` helper within a server plugin. This allows you to leverage Redis, FS, or other Nitro-supported storage drivers.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/api-cache.ts
import { ApiCache } from '@dxtmisha/functional-basic'

export default defineNitroPlugin(() => {
  const storage = useStorage('cache') // Nitro Cache region

  ApiCache.init(
    async (key) => await storage.getItem(key),
    async (key, value) => {
      await storage.setItem(key, value)
      return true
    },
    async (key) => {
      await storage.removeItem(key)
      return true
    }
  )
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};