import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/Hash - URL Hash State`}),`
`,c.jsx(t.h1,{id:`hash-class`,children:`Hash Class`}),`
`,c.jsxs(t.p,{children:[`A static facade class for managing data stored in the URL hash (`,c.jsx(t.code,{children:`#`}),`). It delegates execution to the `,c.jsx(t.code,{children:`HashInstance`}),` class, providing centralized access and state isolation (e.g., for SSR).`]}),`
`,c.jsxs(t.p,{children:[`It automatically synchronizes application state with the URL — every `,c.jsx(t.code,{children:`set`}),` call updates the browser's hash string, while the `,c.jsx(t.code,{children:`hashchange`}),` event refreshes the internal state.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL Synchronization`}),` — Data is stored in a human-readable format in the hash string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactivity via Watchers`}),` — The `,c.jsx(t.code,{children:`addWatch`}),` method allows subscribing to changes on a specific variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Auto-initialization`}),` — When the page loads, data is automatically read from the URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Smart Typing`}),` — Values are deserialized from a string: numbers, booleans, and objects are restored to their original types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isolation`}),` — `,c.jsx(t.code,{children:`ServerStorage`}),` ensures a unique data instance for each request on the server.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`The class is static and initializes automatically upon the first access.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// URL: https://myapp.com/#page=2;filter=active

import { Hash } from '@dxtmisha/functional-basic'

const page = Hash.get('page')    // 2 (number)
const filter = Hash.get('filter') // 'active' (string)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`instance`,children:`Instance`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getItem(): HashInstance`}),` — Returns the current `,c.jsx(t.code,{children:`HashInstance`}),` (isolated for the current request).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`reading-and-writing`,children:`Reading and Writing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Returns the value of a hash variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Sets a variable's value and updates the URL hash.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Hash updates preserve the existing `,c.jsx(t.code,{children:`history.state`}),`: writing parameters does not discard the current history entry state, such as router data.`]}),`
`,c.jsx(t.h3,{id:`watchers`,children:`Watchers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Subscribes to changes for a specific hash variable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Unsubscribes from changes for a specific variable.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`The new state is published before watchers run: `,c.jsx(t.code,{children:`get()`}),` inside a callback reads the new values, and synchronous writes through `,c.jsx(t.code,{children:`set()`}),` are preserved in the current state.`]}),`
`,c.jsx(t.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reload(): void`}),` — Forces synchronization of the state with the current URL hash. The first call initializes both data and the listener; subsequent calls refresh data without registering the listener again.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static reset(): void`}),` — Destroys the instance, removes its listeners and its entry from the current storage context. The next access creates a fresh instance using the current URL.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`reading-and-writing-1`,children:`Reading and Writing`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// Reading with a default value
const page = Hash.get<number>('page', 1)

// Writing (URL changes to #page=3)
Hash.set('page', 3)

// Writing via a function
Hash.set('page', () => page + 1)
`})}),`
`,c.jsx(t.h3,{id:`subscribing-to-changes`,children:`Subscribing to Changes`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`Hash.addWatch<string>('filter', (newFilter) => {
  console.log('Filter changed to:', newFilter)
})

// Unsubscribe (callback must be a reference to the same function)
Hash.removeWatch('filter', callback)
`})}),`
`,c.jsx(t.h3,{id:`managing-page-state`,children:`Managing Page State`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Initialize filters with a default value
const filter = Hash.get('filter', 'all')
const sort = Hash.get('sort', 'date')

// Change on user action
Hash.set('filter', 'active')
// URL: #filter=active;sort=date
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};