import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/CacheStatic - Fast Global Cache`}),`
`,c.jsx(t.h1,{id:`cachestatic-class`,children:`CacheStatic Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`⚠️ Deprecated`}),` — This class is obsolete and should not be used. / Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A wrapper class providing a globally accessible, static cache instance. It allows you to perform fast caching operations anywhere during code execution without needing to instantiate or pass around a dedicated `,c.jsx(t.code,{children:`Cache`}),` object.`]}),`
`,c.jsxs(t.p,{children:[`On the server, the `,c.jsx(t.code,{children:`Cache`}),` instance belongs to the active `,c.jsx(t.code,{children:`ServerStorage`}),` context: different requests must use distinct provider contexts. Static access does not imply a cache shared across server requests. Changed dependencies use the callback from the current call.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Accessibility`}),` — works as a singleton pattern using static methods, meaning the same cache pool is accessible throughout the application context.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Underlying Mechanism`}),` — internally delegates all calls to a standard `,c.jsx(t.code,{children:`Cache`}),` instance, giving you the same dependency tracking and lazy evaluation benefits.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Convenience`}),` — perfect for simple, shared data caching requirements across multiple unlinked components.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Since all methods are `,c.jsx(t.code,{children:`static`}),`, you never call `,c.jsx(t.code,{children:`new CacheStatic()`}),`. You interact with the class directly.`]}),`
`,c.jsx(t.h2,{id:`global-caching`,children:`Global Caching`}),`
`,c.jsx(t.h3,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Use the static `,c.jsx(t.code,{children:`get()`}),` method to retrieve a cached value or calculate it if missing.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — a unique identifier for the specific global cache entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => T`}),` — the function that computes the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies. Passing a new array (where values or length differ) invalidates the cache and forces a recalculation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T`}),` — the cached or freshly computed value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { CacheStatic } from '@dxtmisha/functional-basic'

// File A.js
function calculateHeavyData(id) {
  return CacheStatic.get(
    \`heavy_data_\${id}\`,
    () => {
      console.log('Calculating...')
      return id * 100
    },
    [id] // Dependency
  )
}

// Will log 'Calculating...' and return 500
const res1 = calculateHeavyData(5) 

// File B.js
// Will NOT log 'Calculating...', instantly returns 500
const res2 = calculateHeavyData(5) 
`})}),`
`,c.jsx(t.h3,{id:`getasync`,children:c.jsx(t.code,{children:`getAsync`})}),`
`,c.jsxs(t.p,{children:[`Asynchronous version of the `,c.jsx(t.code,{children:`get()`}),` method. Useful when the callback function returns a `,c.jsx(t.code,{children:`Promise`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — a unique identifier for the specific global cache entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => Promise<T> | T`}),` — the asynchronous function that computes the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies. Passing a new array (where values or length differ) invalidates the cache and forces a recalculation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<T>`}),` — a promise that resolves to the cached or computed value.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};