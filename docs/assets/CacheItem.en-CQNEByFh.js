import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/CacheItem - Advanced Cache Management`}),`
`,c.jsx(t.h1,{id:`cacheitem-class`,children:`CacheItem Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Deprecated`}),` — This class is obsolete and should not be used. / Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The internal engine driving individual cache entries. While `,c.jsx(t.code,{children:`Cache`}),` and `,c.jsx(t.code,{children:`CacheStatic`}),` provide the public interfaces for retrieving cached data across your application, it is the `,c.jsx(t.code,{children:`CacheItem`}),` class that securely manages the lifecycle, storage, and invalidation rules for each specific value.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CacheItem`}),` is an `,c.jsx(t.strong,{children:`auxiliary class`}),`, designed for internal management of individual cache entries. In most cases, it is recommended to interact with caching through the `,c.jsx(t.code,{children:`Cache`}),` or `,c.jsx(t.code,{children:`CacheStatic`}),` classes.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dependency Tracking`}),` — maintains comparison arrays used to determine if a cached value remains valid.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Evaluation`}),` — ensures the expensive callback function only runs when dependencies have changed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Historical Memory`}),` — keeps a reference to the previously cached value (`,c.jsx(t.code,{children:`getCacheOld`}),`) even after a recalculation occurs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Async Support`}),` — natively handles both synchronous (`,c.jsx(t.code,{children:`getCache`}),`) and `,c.jsx(t.code,{children:`Promise`}),`-based asynchronous (`,c.jsx(t.code,{children:`getCacheAsync`}),`) data loading.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Strict Invalidation`}),` — shallowly compares dependency array elements; objects are compared by reference.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`As an auxiliary component, `,c.jsx(t.code,{children:`CacheItem`}),` is usually instantiated by higher-level managers. However, it can be created manually if custom, isolated caching logic is required.`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(t.p,{children:`The class supports the following generic to ensure strict typing of the cached value:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T`}),` — The type of the value being cached.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — a function that will generate or fetch data for the cache.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CacheItem } from '@dxtmisha/functional-basic'

// 1. Initialization with a data retrieval function
const userCache = new CacheItem(() => fetchUserData())

// 2. Using generics for strict typing
const numberCache = new CacheItem<number>(() => Math.random())
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`cache-access`,children:`Cache Access`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCache(comparison?: unknown[]): T`}),` — Retrieves the value from the cache. If the comparison dependencies have changed, it triggers a recalculation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCacheAsync(comparison?: unknown[]): Promise<T>`}),` — Asynchronous version of `,c.jsx(t.code,{children:`getCache`}),`. Returns a Promise that resolves to the cached or newly fetched data.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Concurrent calls matching the current pending operation share its computation. If a computation with different dependencies starts, only the latest computation may update the shared cache. Earlier calls still receive their own operation's result.`}),`
`,c.jsxs(t.p,{children:[`The value, dependencies, and history are committed only after successful computation. A thrown error or rejected Promise allows another call with the same dependencies to retry; the last successful value is preserved. Use `,c.jsx(t.code,{children:`getCacheAsync`}),` for callbacks that return a Promise.`]}),`
`,c.jsx(t.h3,{id:`history`,children:`History`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCacheOld(): T | undefined`}),` — Returns the value stored immediately before the last successful update. Failed and superseded computations do not change history.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`updating-the-factory`,children:`Updating the Factory`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback: () => T): this`}),` — Sets the factory for subsequent computations and returns the current instance. Calling this method does not invalidate the cache, compute a value, or change an operation that has already started.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`dependency-based-invalidation`,children:`Dependency-Based Invalidation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`let count = 0
const counterCache = new CacheItem(() => ++count)

// First call: evaluates and caches 1
counterCache.getCache([10]) // returns 1

// Second call: dependencies match [10], returns cached 1
counterCache.getCache([10]) // returns 1

// Third call: dependencies changed to [20], evaluates and caches 2
counterCache.getCache([20]) // returns 2

// Check history:
console.log(counterCache.getCacheOld()) // returns 1
`})}),`
`,c.jsx(t.h3,{id:`async-api-caching`,children:`Async API Caching`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const apiCache = new CacheItem(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Fetches from the network for the first 'v1' request
const data1 = await apiCache.getCacheAsync(['v1'])

// Returns from cache instantly for subsequent 'v1' requests
const data2 = await apiCache.getCacheAsync(['v1'])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};