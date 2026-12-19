import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/HashInstance - URL Hash Instance`}),`
`,c.jsx(n.h1,{id:`hashinstance-class`,children:`HashInstance Class`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`HashInstance`}),` is the core class that implements the logic for managing data in the URL hash. It provides state storage, mechanisms for subscribing to changes, and synchronization with the browser API.`]}),`
`,c.jsxs(n.p,{children:[`You can use this class directly if you need isolated hash management separate from the global `,c.jsx(n.code,{children:`Hash`}),` state.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolated State`}),` — Stores its own set of hash variables.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — Most methods return `,c.jsx(n.code,{children:`this`}),`, allowing for concise code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Synchronization`}),` — Upon initialization, it reads data from the URL and subscribes to the `,c.jsx(n.code,{children:`hashchange`}),` event.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Compatibility`}),` — Avoids browser API access in server-side environments.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To create an instance, use the `,c.jsx(n.code,{children:`HashInstance()`}),` constructor.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { HashInstance } from '@dxtmisha/functional-basic'

const myHash = new HashInstance()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`reading-and-writing`,children:`Reading and Writing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Returns the value of a variable. If it doesn't exist, sets `,c.jsx(n.code,{children:`defaultValue`}),` and returns it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — Updates the variable's value and synchronizes the URL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Hash updates preserve the existing `,c.jsx(n.code,{children:`history.state`}),`: writing parameters does not discard the current history entry state, such as router data.`]}),`
`,c.jsxs(n.p,{children:[`Malformed URI sequences are reported through `,c.jsx(n.code,{children:`ErrorCenter`}),` as `,c.jsx(n.code,{children:`transformation/error`}),`, and the raw key or value is retained. Failed `,c.jsx(n.code,{children:`history.replaceState`}),` calls are reported as `,c.jsx(n.code,{children:`storage/error`}),`; local state remains available, and the write block is released after 120 ms.`]}),`
`,c.jsx(n.h3,{id:`watchers`,children:`Watchers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — Adds a handler for variable changes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — Removes a handler.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The new state is published before watchers run: `,c.jsx(n.code,{children:`get()`}),` inside a callback reads the new values, and synchronous writes through `,c.jsx(n.code,{children:`set()`}),` are preserved in the current state.`]}),`
`,c.jsx(n.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reload(): this`}),` — Refreshes the internal state from the current URL hash. The first call initializes both data and the listener; subsequent calls refresh data without registering the listener again.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Destroys the instance, clears timers, and removes window event listeners.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`using-an-isolated-instance`,children:`Using an Isolated Instance`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const searchHash = new HashInstance()

// Subscribe
searchHash.addWatch('query', (q) => {
  console.log('Search:', q)
})

// Set value (will update URL)
searchHash.set('query', 'smartphones')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};