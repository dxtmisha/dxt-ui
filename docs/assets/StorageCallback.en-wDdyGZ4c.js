import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/StorageCallback - Storage Callbacks`}),`
`,c.jsx(n.h1,{id:`storagecallback-class`,children:`StorageCallback Class`}),`
`,c.jsx(n.p,{children:`A utility class for managing groups of callback functions associated with specific storage keys. It ensures that multiple components or functions can react to storage changes or triggers in a coordinated, asynchronous manner.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Named Instances`}),` — facilitates a singleton-like pattern where instances are retrieved by name and group, ensuring different parts of the application share the same callback list for the same resource.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Group Separation`}),` — allows segregating callback lists by group (e.g., 'main', 'global', 'local'), preventing name collisions between different modules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Asynchronous Execution`}),` — supports `,c.jsx(n.code,{children:`Promise`}),`-based callbacks and executes them sequentially during the `,c.jsx(n.code,{children:`run`}),` process.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loading State Tracking`}),` — provides a built-in `,c.jsx(n.code,{children:`loading`}),` flag that is automatically managed during the callback execution phase.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`StorageCallback(name, group)`}),` constructor or use the static method `,c.jsx(n.code,{children:`getInstance(name, group)`}),`.`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(n.p,{children:`To ensure strict typing, the class supports the following generics:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`T = unknown`}),` — The type of data passed to callbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Callback = (value: T) => void | Promise<void>`}),` — The structure of the callback function.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — a unique identifier for the storage entry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = 'main'`}),` — optional category to prevent name collisions.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StorageCallback } from '@dxtmisha/functional-basic'

// 1. Simple initialization (group defaults to 'main')
const storage = new StorageCallback('user-data')

// 2. Using the singleton-like getInstance method
const sharedStorage = StorageCallback.getInstance('settings', 'global')

// 3. Using generics for strict typing
const numberStorage = new StorageCallback<number>('counter')
numberStorage.addCallback((value) => console.log(value + 1))
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — returns the storage instance name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLoading(): boolean`}),` — returns the current loading state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLoading(): boolean`}),` — returns the current loading state (alias for `,c.jsx(n.code,{children:`isLoading`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: Callback, isOnce?: boolean): this`}),` — adds a new registration. With `,c.jsx(n.code,{children:`isOnce: true`}),`, it is consumed before its first invocation, including overlapping or nested `,c.jsx(n.code,{children:`run()`}),` calls.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: Callback): this`}),` — removes a specific callback from the list.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation(): this`}),` — prepares the state before execution (sets `,c.jsx(n.code,{children:`loading`}),` to `,c.jsx(n.code,{children:`true`}),`). Should be called manually when starting an asynchronous process.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`run(value: T): Promise<this>`}),` — executes a snapshot of callbacks sequentially with the provided value. Sets `,c.jsx(n.code,{children:`loading`}),` back to `,c.jsx(n.code,{children:`false`}),` after processing.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Each once registration is consumed separately: a new registration of the same function and its regular subscription are preserved. A callback added during `,c.jsx(n.code,{children:`run()`}),` enters the next snapshot. `,c.jsx(n.code,{children:`removeCallback()`}),` removes all registrations of the given function. Execution is sequential within one `,c.jsx(n.code,{children:`run()`}),`; separate runs can overlap. `,c.jsx(n.code,{children:`loading`}),` is set manually through `,c.jsx(n.code,{children:`preparation()`}),` and reset after each `,c.jsx(n.code,{children:`run()`}),` completes.`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.h3,{id:`manual-loading-management`,children:`Manual Loading Management`}),`
`,c.jsxs(n.p,{children:[`When data is fetched asynchronously from an external source (e.g., Figma storage), you can manage the `,c.jsx(n.code,{children:`loading`}),` state manually to coordinate multiple requests.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storage = new StorageCallback('figma-data')

// 1. Check if it is not already loading
if (!storage.isLoading()) {
  // 2. Set loading state to true
  storage.preparation()
  
  // 3. Request the data
  fetchFromFigma((data) => {
    // 4. Run callbacks (run will reset loading to false)
    storage.run(data)
  })
}
`})}),`
`,c.jsx(n.h3,{id:`one-time-callback`,children:`One-time Callback`}),`
`,c.jsxs(n.p,{children:[`If you only need a function to trigger once (e.g., for initial data hydration), use the `,c.jsx(n.code,{children:`isOnce`}),` flag.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storage = new StorageCallback('initial-data')

storage.addCallback((data) => {
  console.log('Executed once:', data)
}, true)

await storage.run('update 1') // 'Executed once: update 1'
await storage.run('update 2') // (no output, callback removed)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};