import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/Hash - URL Hash State`}),`
`,c.jsx(n.h1,{id:`hash-class`,children:`Hash Class`}),`
`,c.jsxs(n.p,{children:[`A static facade class for managing data stored in the URL hash (`,c.jsx(n.code,{children:`#`}),`). It delegates execution to the `,c.jsx(n.code,{children:`HashInstance`}),` class, providing centralized access and state isolation (e.g., for SSR).`]}),`
`,c.jsxs(n.p,{children:[`It automatically synchronizes application state with the URL — every `,c.jsx(n.code,{children:`set`}),` call updates the browser's hash string, while the `,c.jsx(n.code,{children:`hashchange`}),` event refreshes the internal state.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL Synchronization`}),` — Data is stored in a human-readable format in the hash string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactivity via Watchers`}),` — The `,c.jsx(n.code,{children:`addWatch`}),` method allows subscribing to changes on a specific variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Auto-initialization`}),` — When the page loads, data is automatically read from the URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Smart Typing`}),` — Values are deserialized from a string: numbers, booleans, and objects are restored to their original types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isolation`}),` — `,c.jsx(n.code,{children:`ServerStorage`}),` ensures a unique data instance for each request on the server.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`The class is static and initializes automatically upon the first access.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// URL: https://myapp.com/#page=2;filter=active

import { Hash } from '@dxtmisha/functional-basic'

const page = Hash.get('page')    // 2 (number)
const filter = Hash.get('filter') // 'active' (string)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`instance`,children:`Instance`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getItem(): HashInstance`}),` — Returns the current `,c.jsx(n.code,{children:`HashInstance`}),` (isolated for the current request).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`reading-and-writing`,children:`Reading and Writing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — Returns the value of a hash variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static set<T>(name: string, callback: T | (() => T)): void`}),` — Sets a variable's value and updates the URL hash.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Hash updates preserve the existing `,c.jsx(n.code,{children:`history.state`}),`: writing parameters does not discard the current history entry state, such as router data.`]}),`
`,c.jsx(n.h3,{id:`watchers`,children:`Watchers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static addWatch<T>(name: string, callback: (value: T) => void): void`}),` — Subscribes to changes for a specific hash variable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static removeWatch<T>(name: string, callback: (value: T) => void): void`}),` — Unsubscribes from changes for a specific variable.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`The new state is published before watchers run: `,c.jsx(n.code,{children:`get()`}),` inside a callback reads the new values, and synchronous writes through `,c.jsx(n.code,{children:`set()`}),` are preserved in the current state.`]}),`
`,c.jsx(n.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reload(): void`}),` — Forces synchronization of the state with the current URL hash. The first call initializes both data and the listener; subsequent calls refresh data without registering the listener again.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static reset(): void`}),` — Destroys the instance, removes its listeners and its entry from the current storage context. The next access creates a fresh instance using the current URL.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`reading-and-writing-1`,children:`Reading and Writing`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// Reading with a default value
const page = Hash.get<number>('page', 1)

// Writing (URL changes to #page=3)
Hash.set('page', 3)

// Writing via a function
Hash.set('page', () => page + 1)
`})}),`
`,c.jsx(n.h3,{id:`subscribing-to-changes`,children:`Subscribing to Changes`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`Hash.addWatch<string>('filter', (newFilter) => {
  console.log('Filter changed to:', newFilter)
})

// Unsubscribe (callback must be a reference to the same function)
Hash.removeWatch('filter', callback)
`})}),`
`,c.jsx(n.h3,{id:`managing-page-state`,children:`Managing Page State`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Initialize filters with a default value
const filter = Hash.get('filter', 'all')
const sort = Hash.get('sort', 'date')

// Change on user action
Hash.set('filter', 'active')
// URL: #filter=active;sort=date
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};