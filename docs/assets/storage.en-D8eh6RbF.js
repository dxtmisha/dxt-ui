import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/2. Data storage`}),`
`,c.jsx(t.h1,{id:`data-storage`,children:`Data storage`}),`
`,c.jsx(t.p,{children:`The library provides several tools for persistent data storage, including LocalStorage, SessionStorage, Cookies, and URL Hash management.`}),`
`,c.jsx(t.h2,{id:`local--session-storage-datastorage`,children:`Local & Session Storage (DataStorage)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DataStorage`}),` class simplifies working with browser storage by providing automatic JSON serialization, global key prefixing via `,c.jsx(t.code,{children:`setPrefix`}),` (defaulting to `,c.jsx(t.code,{children:`ui-storage`}),`), and a TTL caching mechanism. It ensures data consistency application-wide by returning the same instance for each key and gracefully handles SSR environments where the DOM is unavailable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { DataStorage } from '@dxtmisha/functional-basic'

// Set a global prefix (optional)
DataStorage.setPrefix('my-app')

// 1. Initialize (localStorage by default)
const storage = new DataStorage('user_settings')

// 2. Save data (automatically serialized to JSON)
storage.set({ theme: 'dark', language: 'en' })

// 3. Retrieve data with a default value
const settings = storage.get({ theme: 'light' })
`})}),`
`,c.jsx(t.h3,{id:`session-storage`,children:`Session Storage`}),`
`,c.jsxs(t.p,{children:[`To use `,c.jsx(t.code,{children:`sessionStorage`}),` (cleared when the tab is closed), pass `,c.jsx(t.code,{children:`true`}),` as the second argument:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const session = new DataStorage('temp_data', true)
`})}),`
`,c.jsx(t.h3,{id:`caching-ttl`,children:`Caching (TTL)`}),`
`,c.jsxs(t.p,{children:[`You can limit data validity by continuous TTL check during the `,c.jsx(t.code,{children:`get`}),` call. Specifying a lifetime (in seconds) allows the library to treat older data as expired without manual cleanup.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Retrieve data only if it was saved within the last hour (3600 sec)
const recentData = storage.get(undefined, 3600)
`})}),`
`,c.jsx(t.h2,{id:`cookies-cookie`,children:`Cookies (Cookie)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Cookie`}),` class provides a clean interface for browser cookies, abstracting the complexities of `,c.jsx(t.code,{children:`document.cookie`}),`. It automatically syncs existing browser data upon initialization, supports security settings like `,c.jsx(t.code,{children:`SameSite`}),`, and ensures reliable deletion via the `,c.jsx(t.code,{children:`remove()`}),` method.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

const myCookie = new Cookie('auth_token')

// Set cookie with custom options
myCookie.set('secure_value', { 
  age: 3600 * 24, // 1 day
  sameSite: 'lax'
})

// Get value
const token = myCookie.get()
`})}),`
`,c.jsx(t.h2,{id:`url-hash-hash`,children:`URL Hash (Hash)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`Hash`}),` class turns the URL hash into a reactive state store (`,c.jsx(t.code,{children:`#key:value;`}),`), ideal for shareable UI states like active tabs or filters. Data is automatically synchronized with the internal `,c.jsx(t.code,{children:`Hash`}),` object, allowing for instant interface updates as the address bar changes without a page reload.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// 1. Set values: URL changes to ...#tab:profile;filter:active
Hash.set('tab', 'profile')
Hash.set('filter', 'active')

// 2. Get a value (with an optional default)
const currentTab = Hash.get('tab', 'home')
`})}),`
`,c.jsx(t.h3,{id:`watching-changes`,children:`Watching Changes`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`addWatch`}),` method allows you to subscribe to changes of specific URL parameters. This is useful for performing actions when tabs are switched or filters are applied by the user.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// 1. Reactive watching
const onTabChange = (newTab) => {
  console.log('User switched to:', newTab)
}

Hash.addWatch('tab', onTabChange)

// 2. Remove watcher if needed
// Hash.removeWatch('tab', onTabChange)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};