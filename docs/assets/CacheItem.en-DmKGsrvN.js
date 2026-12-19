import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/CacheItem - Advanced Cache Management`}),`
`,c.jsx(n.h1,{id:`cacheitem-class`,children:`CacheItem Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Deprecated`}),` — This class is obsolete and should not be used. / Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The internal engine driving individual cache entries. While `,c.jsx(n.code,{children:`Cache`}),` and `,c.jsx(n.code,{children:`CacheStatic`}),` provide the public interfaces for retrieving cached data across your application, it is the `,c.jsx(n.code,{children:`CacheItem`}),` class that securely manages the lifecycle, storage, and invalidation rules for each specific value.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CacheItem`}),` is an `,c.jsx(n.strong,{children:`auxiliary class`}),`, designed for internal management of individual cache entries. In most cases, it is recommended to interact with caching through the `,c.jsx(n.code,{children:`Cache`}),` or `,c.jsx(n.code,{children:`CacheStatic`}),` classes.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dependency Tracking`}),` — maintains comparison arrays used to determine if a cached value remains valid.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Evaluation`}),` — ensures the expensive callback function only runs when dependencies have changed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Historical Memory`}),` — keeps a reference to the previously cached value (`,c.jsx(n.code,{children:`getCacheOld`}),`) even after a recalculation occurs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Async Support`}),` — natively handles both synchronous (`,c.jsx(n.code,{children:`getCache`}),`) and `,c.jsx(n.code,{children:`Promise`}),`-based asynchronous (`,c.jsx(n.code,{children:`getCacheAsync`}),`) data loading.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Invalidation`}),` — shallowly compares dependency array elements; objects are compared by reference.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`As an auxiliary component, `,c.jsx(n.code,{children:`CacheItem`}),` is usually instantiated by higher-level managers. However, it can be created manually if custom, isolated caching logic is required.`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(n.p,{children:`The class supports the following generic to ensure strict typing of the cached value:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T`}),` — The type of the value being cached.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — a function that will generate or fetch data for the cache.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CacheItem } from '@dxtmisha/functional-basic'

// 1. Initialization with a data retrieval function
const userCache = new CacheItem(() => fetchUserData())

// 2. Using generics for strict typing
const numberCache = new CacheItem<number>(() => Math.random())
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`cache-access`,children:`Cache Access`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCache(comparison?: unknown[]): T`}),` — Retrieves the value from the cache. If the comparison dependencies have changed, it triggers a recalculation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCacheAsync(comparison?: unknown[]): Promise<T>`}),` — Asynchronous version of `,c.jsx(n.code,{children:`getCache`}),`. Returns a Promise that resolves to the cached or newly fetched data.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Concurrent calls matching the current pending operation share its computation. If a computation with different dependencies starts, only the latest computation may update the shared cache. Earlier calls still receive their own operation's result.`}),`
`,c.jsxs(n.p,{children:[`The value, dependencies, and history are committed only after successful computation. A thrown error or rejected Promise allows another call with the same dependencies to retry; the last successful value is preserved. Use `,c.jsx(n.code,{children:`getCacheAsync`}),` for callbacks that return a Promise.`]}),`
`,c.jsx(n.h3,{id:`history`,children:`History`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCacheOld(): T | undefined`}),` — Returns the value stored immediately before the last successful update. Failed and superseded computations do not change history.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`updating-the-factory`,children:`Updating the Factory`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback: () => T): this`}),` — Sets the factory for subsequent computations and returns the current instance. Calling this method does not invalidate the cache, compute a value, or change an operation that has already started.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`dependency-based-invalidation`,children:`Dependency-Based Invalidation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`let count = 0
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
`,c.jsx(n.h3,{id:`async-api-caching`,children:`Async API Caching`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const apiCache = new CacheItem(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Fetches from the network for the first 'v1' request
const data1 = await apiCache.getCacheAsync(['v1'])

// Returns from cache instantly for subsequent 'v1' requests
const data2 = await apiCache.getCacheAsync(['v1'])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};