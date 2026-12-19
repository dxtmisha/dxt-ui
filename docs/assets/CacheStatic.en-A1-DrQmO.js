import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/CacheStatic - Fast Global Cache`}),`
`,c.jsx(n.h1,{id:`cachestatic-class`,children:`CacheStatic Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`⚠️ Deprecated`}),` — This class is obsolete and should not be used. / Этот класс устарел и не рекомендуется к использованию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A wrapper class providing a globally accessible, static cache instance. It allows you to perform fast caching operations anywhere during code execution without needing to instantiate or pass around a dedicated `,c.jsx(n.code,{children:`Cache`}),` object.`]}),`
`,c.jsxs(n.p,{children:[`On the server, the `,c.jsx(n.code,{children:`Cache`}),` instance belongs to the active `,c.jsx(n.code,{children:`ServerStorage`}),` context: different requests must use distinct provider contexts. Static access does not imply a cache shared across server requests. Changed dependencies use the callback from the current call.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Accessibility`}),` — works as a singleton pattern using static methods, meaning the same cache pool is accessible throughout the application context.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Underlying Mechanism`}),` — internally delegates all calls to a standard `,c.jsx(n.code,{children:`Cache`}),` instance, giving you the same dependency tracking and lazy evaluation benefits.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Convenience`}),` — perfect for simple, shared data caching requirements across multiple unlinked components.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Since all methods are `,c.jsx(n.code,{children:`static`}),`, you never call `,c.jsx(n.code,{children:`new CacheStatic()`}),`. You interact with the class directly.`]}),`
`,c.jsx(n.h2,{id:`global-caching`,children:`Global Caching`}),`
`,c.jsx(n.h3,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Use the static `,c.jsx(n.code,{children:`get()`}),` method to retrieve a cached value or calculate it if missing.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — a unique identifier for the specific global cache entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => T`}),` — the function that computes the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies. Passing a new array (where values or length differ) invalidates the cache and forces a recalculation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T`}),` — the cached or freshly computed value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { CacheStatic } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`getasync`,children:c.jsx(n.code,{children:`getAsync`})}),`
`,c.jsxs(n.p,{children:[`Asynchronous version of the `,c.jsx(n.code,{children:`get()`}),` method. Useful when the callback function returns a `,c.jsx(n.code,{children:`Promise`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — a unique identifier for the specific global cache entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => Promise<T> | T`}),` — the asynchronous function that computes the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`comparison?: unknown[]`}),` — optional array of dependencies. Passing a new array (where values or length differ) invalidates the cache and forces a recalculation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<T>`}),` — a promise that resolves to the cached or computed value.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};