import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/2. Data storage`}),`
`,c.jsx(n.h1,{id:`data-storage`,children:`Data storage`}),`
`,c.jsx(n.p,{children:`The library provides several tools for persistent data storage, including LocalStorage, SessionStorage, Cookies, and URL Hash management.`}),`
`,c.jsx(n.h2,{id:`local--session-storage-datastorage`,children:`Local & Session Storage (DataStorage)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DataStorage`}),` class simplifies working with browser storage by providing automatic JSON serialization, global key prefixing via `,c.jsx(n.code,{children:`setPrefix`}),` (defaulting to `,c.jsx(n.code,{children:`ui-storage`}),`), and a TTL caching mechanism. It ensures data consistency application-wide by returning the same instance for each key and gracefully handles SSR environments where the DOM is unavailable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { DataStorage } from '@dxtmisha/functional-basic'

// Set a global prefix (optional)
DataStorage.setPrefix('my-app')

// 1. Initialize (localStorage by default)
const storage = new DataStorage('user_settings')

// 2. Save data (automatically serialized to JSON)
storage.set({ theme: 'dark', language: 'en' })

// 3. Retrieve data with a default value
const settings = storage.get({ theme: 'light' })
`})}),`
`,c.jsx(n.h3,{id:`session-storage`,children:`Session Storage`}),`
`,c.jsxs(n.p,{children:[`To use `,c.jsx(n.code,{children:`sessionStorage`}),` (cleared when the tab is closed), pass `,c.jsx(n.code,{children:`true`}),` as the second argument:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const session = new DataStorage('temp_data', true)
`})}),`
`,c.jsx(n.h3,{id:`caching-ttl`,children:`Caching (TTL)`}),`
`,c.jsxs(n.p,{children:[`You can limit data validity by continuous TTL check during the `,c.jsx(n.code,{children:`get`}),` call. Specifying a lifetime (in seconds) allows the library to treat older data as expired without manual cleanup.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Retrieve data only if it was saved within the last hour (3600 sec)
const recentData = storage.get(undefined, 3600)
`})}),`
`,c.jsx(n.h2,{id:`cookies-cookie`,children:`Cookies (Cookie)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Cookie`}),` class provides a clean interface for browser cookies, abstracting the complexities of `,c.jsx(n.code,{children:`document.cookie`}),`. It automatically syncs existing browser data upon initialization, supports security settings like `,c.jsx(n.code,{children:`SameSite`}),`, and ensures reliable deletion via the `,c.jsx(n.code,{children:`remove()`}),` method.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Cookie } from '@dxtmisha/functional-basic'

const myCookie = new Cookie('auth_token')

// Set cookie with custom options
myCookie.set('secure_value', { 
  age: 3600 * 24, // 1 day
  sameSite: 'lax'
})

// Get value
const token = myCookie.get()
`})}),`
`,c.jsx(n.h2,{id:`url-hash-hash`,children:`URL Hash (Hash)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`Hash`}),` class turns the URL hash into a reactive state store (`,c.jsx(n.code,{children:`#key:value;`}),`), ideal for shareable UI states like active tabs or filters. Data is automatically synchronized with the internal `,c.jsx(n.code,{children:`Hash`}),` object, allowing for instant interface updates as the address bar changes without a page reload.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Hash } from '@dxtmisha/functional-basic'

// 1. Set values: URL changes to ...#tab:profile;filter:active
Hash.set('tab', 'profile')
Hash.set('filter', 'active')

// 2. Get a value (with an optional default)
const currentTab = Hash.get('tab', 'home')
`})}),`
`,c.jsx(n.h3,{id:`watching-changes`,children:`Watching Changes`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`addWatch`}),` method allows you to subscribe to changes of specific URL parameters. This is useful for performing actions when tabs are switched or filters are applied by the user.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// 1. Reactive watching
const onTabChange = (newTab) => {
  console.log('User switched to:', newTab)
}

Hash.addWatch('tab', onTabChange)

// 2. Remove watcher if needed
// Hash.removeWatch('tab', onTabChange)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};