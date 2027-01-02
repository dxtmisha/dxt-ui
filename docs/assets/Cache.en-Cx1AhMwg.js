import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Cache - Basic Caching`}),`
`,c.jsx(t.h1,{id:`cache-class`,children:`Cache Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Deprecated`}),` — This class is obsolete and should not be used.`]}),`
`]}),`
`,c.jsx(t.p,{children:`A lightweight, memory-based caching mechanism. It provides an efficient way to execute expensive data-fetching functions only when necessary, relying on "comparison arrays" to trigger cache invalidation and recalculation.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`On-Demand Evaluation`}),` — functions are only executed when the cached value is missing or invalidated.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Comparison Array Invalidation`}),` — automatically recalculates the cache if the provided dependency array changes (similar to React's `,c.jsx(t.code,{children:`useMemo`}),` or `,c.jsx(t.code,{children:`useEffect`}),` dependency arrays).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Asynchronous Support`}),` — works seamlessly with `,c.jsx(t.code,{children:`Promise`}),`-based data fetching.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Any string can be an entry name, including `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`toString`}),`, and `,c.jsx(t.code,{children:`__proto__`}),`.`]}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`Cache()`}),` constructor.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Cache } from '@dxtmisha/functional-basic'

// 1. Storage initialization
const cache = new Cache()

// 2. Get or calculate value
const user = cache.get('user', () => 'Admin', [1])
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Use the `,c.jsx(t.code,{children:`get()`}),` method to retrieve a cached value or calculate it if it doesn't exist or is stale.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — a unique identifier for the cache entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — the function that computes the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies. If any value in this array changes relative to the last call, the cache is invalidated and `,c.jsx(t.code,{children:`callback`}),` runs again.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Each call stores the current `,c.jsx(t.code,{children:`callback`}),` factory for subsequent computations. Matching dependencies return the cached value; invalidation uses the factory from the current call.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T`}),` — the cached or freshly calculated value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`let counter = 0

// Will evaluate and cache "User 1"
const user1 = cache.get('user', () => \`User \${++counter}\`, [1])

// Does NOT evaluate, returns cached "User 1"
const unchanged = cache.get('user', () => \`User \${++counter}\`, [1])

// Dependency array changed from [1] to [2]
// Will evaluate and cache "User 2"
const changed = cache.get('user', () => \`User \${++counter}\`, [2])
`})}),`
`,c.jsx(t.h4,{id:`getasync`,children:c.jsx(t.code,{children:`getAsync`})}),`
`,c.jsxs(t.p,{children:[`Functions identically to `,c.jsx(t.code,{children:`get()`}),`, but designed for async calls.`]}),`
`,c.jsx(t.p,{children:`Matching calls share the current pending operation. Updating the factory does not change an operation that has already started; changed dependencies start a new computation using the new callback.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — a unique identifier for the cache entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => Promise<T>`}),` — the async function that computes the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<T>`}),` — the cached or freshly calculated async value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`async function fetchUser(id) {
  return cache.getAsync('user_api', async () => {
    const res = await fetch(\`/api/users/\${id}\`)
    return res.json()
  }, [id])
}

// First call hits the network
const u1 = await fetchUser(5)

// Second call returns cached data immediately (no network hit)
const u1Cached = await fetchUser(5)

// Dependency \`id\` changed (5 !== 6), hits the network again
const u2 = await fetchUser(6)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};