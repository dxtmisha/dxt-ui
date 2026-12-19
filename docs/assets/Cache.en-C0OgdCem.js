import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Cache - Basic Caching`}),`
`,c.jsx(n.h1,{id:`cache-class`,children:`Cache Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Deprecated`}),` — This class is obsolete and should not be used.`]}),`
`]}),`
`,c.jsx(n.p,{children:`A lightweight, memory-based caching mechanism. It provides an efficient way to execute expensive data-fetching functions only when necessary, relying on "comparison arrays" to trigger cache invalidation and recalculation.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`On-Demand Evaluation`}),` — functions are only executed when the cached value is missing or invalidated.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comparison Array Invalidation`}),` — automatically recalculates the cache if the provided dependency array changes (similar to React's `,c.jsx(n.code,{children:`useMemo`}),` or `,c.jsx(n.code,{children:`useEffect`}),` dependency arrays).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Asynchronous Support`}),` — works seamlessly with `,c.jsx(n.code,{children:`Promise`}),`-based data fetching.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Any string can be an entry name, including `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`toString`}),`, and `,c.jsx(n.code,{children:`__proto__`}),`.`]}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`Cache()`}),` constructor.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Cache } from '@dxtmisha/functional-basic'

// 1. Storage initialization
const cache = new Cache()

// 2. Get or calculate value
const user = cache.get('user', () => 'Admin', [1])
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Use the `,c.jsx(n.code,{children:`get()`}),` method to retrieve a cached value or calculate it if it doesn't exist or is stale.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — a unique identifier for the cache entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — the function that computes the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies. If any value in this array changes relative to the last call, the cache is invalidated and `,c.jsx(n.code,{children:`callback`}),` runs again.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Each call stores the current `,c.jsx(n.code,{children:`callback`}),` factory for subsequent computations. Matching dependencies return the cached value; invalidation uses the factory from the current call.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T`}),` — the cached or freshly calculated value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`let counter = 0

// Will evaluate and cache "User 1"
const user1 = cache.get('user', () => \`User \${++counter}\`, [1])

// Does NOT evaluate, returns cached "User 1"
const unchanged = cache.get('user', () => \`User \${++counter}\`, [1])

// Dependency array changed from [1] to [2]
// Will evaluate and cache "User 2"
const changed = cache.get('user', () => \`User \${++counter}\`, [2])
`})}),`
`,c.jsx(n.h4,{id:`getasync`,children:c.jsx(n.code,{children:`getAsync`})}),`
`,c.jsxs(n.p,{children:[`Functions identically to `,c.jsx(n.code,{children:`get()`}),`, but designed for async calls.`]}),`
`,c.jsx(n.p,{children:`Matching calls share the current pending operation. Updating the factory does not change an operation that has already started; changed dependencies start a new computation using the new callback.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — a unique identifier for the cache entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => Promise<T>`}),` — the async function that computes the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T>`}),` — the cached or freshly calculated async value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`async function fetchUser(id) {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};