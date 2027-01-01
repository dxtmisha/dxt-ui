import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/StorageCallback - Storage Callbacks`}),`
`,c.jsx(t.h1,{id:`storagecallback-class`,children:`StorageCallback Class`}),`
`,c.jsx(t.p,{children:`A utility class for managing groups of callback functions associated with specific storage keys. It ensures that multiple components or functions can react to storage changes or triggers in a coordinated, asynchronous manner.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Named Instances`}),` — facilitates a singleton-like pattern where instances are retrieved by name and group, ensuring different parts of the application share the same callback list for the same resource.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Group Separation`}),` — allows segregating callback lists by group (e.g., 'main', 'global', 'local'), preventing name collisions between different modules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Asynchronous Execution`}),` — supports `,c.jsx(t.code,{children:`Promise`}),`-based callbacks and executes them sequentially during the `,c.jsx(t.code,{children:`run`}),` process.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loading State Tracking`}),` — provides a built-in `,c.jsx(t.code,{children:`loading`}),` flag that is automatically managed during the callback execution phase.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`StorageCallback(name, group)`}),` constructor or use the static method `,c.jsx(t.code,{children:`getInstance(name, group)`}),`.`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsx(t.p,{children:`To ensure strict typing, the class supports the following generics:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`T = unknown`}),` — The type of data passed to callbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Callback = (value: T) => void | Promise<void>`}),` — The structure of the callback function.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — a unique identifier for the storage entry.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = 'main'`}),` — optional category to prevent name collisions.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { StorageCallback } from '@dxtmisha/functional-basic'

// 1. Simple initialization (group defaults to 'main')
const storage = new StorageCallback('user-data')

// 2. Using the singleton-like getInstance method
const sharedStorage = StorageCallback.getInstance('settings', 'global')

// 3. Using generics for strict typing
const numberStorage = new StorageCallback<number>('counter')
numberStorage.addCallback((value) => console.log(value + 1))
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — returns the storage instance name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLoading(): boolean`}),` — returns the current loading state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLoading(): boolean`}),` — returns the current loading state (alias for `,c.jsx(t.code,{children:`isLoading`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`management`,children:`Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: Callback, isOnce?: boolean): this`}),` — adds a new registration. With `,c.jsx(t.code,{children:`isOnce: true`}),`, it is consumed before its first invocation, including overlapping or nested `,c.jsx(t.code,{children:`run()`}),` calls.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: Callback): this`}),` — removes a specific callback from the list.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation(): this`}),` — prepares the state before execution (sets `,c.jsx(t.code,{children:`loading`}),` to `,c.jsx(t.code,{children:`true`}),`). Should be called manually when starting an asynchronous process.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`run(value: T): Promise<this>`}),` — executes a snapshot of callbacks sequentially with the provided value. Sets `,c.jsx(t.code,{children:`loading`}),` back to `,c.jsx(t.code,{children:`false`}),` after processing.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Each once registration is consumed separately: a new registration of the same function and its regular subscription are preserved. A callback added during `,c.jsx(t.code,{children:`run()`}),` enters the next snapshot. `,c.jsx(t.code,{children:`removeCallback()`}),` removes all registrations of the given function. Execution is sequential within one `,c.jsx(t.code,{children:`run()`}),`; separate runs can overlap. `,c.jsx(t.code,{children:`loading`}),` is set manually through `,c.jsx(t.code,{children:`preparation()`}),` and reset after each `,c.jsx(t.code,{children:`run()`}),` completes.`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.h3,{id:`manual-loading-management`,children:`Manual Loading Management`}),`
`,c.jsxs(t.p,{children:[`When data is fetched asynchronously from an external source (e.g., Figma storage), you can manage the `,c.jsx(t.code,{children:`loading`}),` state manually to coordinate multiple requests.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storage = new StorageCallback('figma-data')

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
`,c.jsx(t.h3,{id:`one-time-callback`,children:`One-time Callback`}),`
`,c.jsxs(t.p,{children:[`If you only need a function to trigger once (e.g., for initial data hydration), use the `,c.jsx(t.code,{children:`isOnce`}),` flag.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storage = new StorageCallback('initial-data')

storage.addCallback((data) => {
  console.log('Executed once:', data)
}, true)

await storage.run('update 1') // 'Executed once: update 1'
await storage.run('update 2') // (no output, callback removed)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};