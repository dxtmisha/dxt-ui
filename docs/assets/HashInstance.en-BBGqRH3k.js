import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/HashInstance - URL Hash Instance`}),`
`,c.jsx(t.h1,{id:`hashinstance-class`,children:`HashInstance Class`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`HashInstance`}),` is the core class that implements the logic for managing data in the URL hash. It provides state storage, mechanisms for subscribing to changes, and synchronization with the browser API.`]}),`
`,c.jsxs(t.p,{children:[`You can use this class directly if you need isolated hash management separate from the global `,c.jsx(t.code,{children:`Hash`}),` state.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolated State`}),` — Stores its own set of hash variables.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — Most methods return `,c.jsx(t.code,{children:`this`}),`, allowing for concise code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Synchronization`}),` — Upon initialization, it reads data from the URL and subscribes to the `,c.jsx(t.code,{children:`hashchange`}),` event.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Compatibility`}),` — Avoids browser API access in server-side environments.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To create an instance, use the `,c.jsx(t.code,{children:`HashInstance()`}),` constructor.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { HashInstance } from '@dxtmisha/functional-basic'

const myHash = new HashInstance()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`reading-and-writing`,children:`Reading and Writing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Returns the value of a variable. If it doesn't exist, sets `,c.jsx(t.code,{children:`defaultValue`}),` and returns it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — Updates the variable's value and synchronizes the URL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hash updates preserve the existing `,c.jsx(t.code,{children:`history.state`}),`: writing parameters does not discard the current history entry state, such as router data.`]}),`
`,c.jsxs(t.p,{children:[`Malformed URI sequences are reported through `,c.jsx(t.code,{children:`ErrorCenter`}),` as `,c.jsx(t.code,{children:`transformation/error`}),`, and the raw key or value is retained. Failed `,c.jsx(t.code,{children:`history.replaceState`}),` calls are reported as `,c.jsx(t.code,{children:`storage/error`}),`; local state remains available, and the write block is released after 120 ms.`]}),`
`,c.jsx(t.h3,{id:`watchers`,children:`Watchers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — Adds a handler for variable changes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — Removes a handler.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The new state is published before watchers run: `,c.jsx(t.code,{children:`get()`}),` inside a callback reads the new values, and synchronous writes through `,c.jsx(t.code,{children:`set()`}),` are preserved in the current state.`]}),`
`,c.jsx(t.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reload(): this`}),` — Refreshes the internal state from the current URL hash. The first call initializes both data and the listener; subsequent calls refresh data without registering the listener again.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Destroys the instance, clears timers, and removes window event listeners.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`using-an-isolated-instance`,children:`Using an Isolated Instance`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const searchHash = new HashInstance()

// Subscribe
searchHash.addWatch('query', (q) => {
  console.log('Search:', q)
})

// Set value (will update URL)
searchHash.set('query', 'smartphones')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};