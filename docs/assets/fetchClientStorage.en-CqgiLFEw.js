import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/fetchClientStorage - Fetch client storage data`}),`
`,l.jsx(t.h1,{id:`fetchclientstorage`,children:l.jsx(t.code,{children:`fetchClientStorage`})}),`
`,l.jsx(t.p,{children:`A utility for fetching data from Figma's client storage. It facilitates communication between the Figma UI and the plugin side to retrieve stored values.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — The key name in the client storage.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: T) => void`}),` — The function executed once the data is retrieved.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue?: T`}),` — (Optional) A default value returned if the storage key does not exist.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isOnce: boolean = true`}),` — If `,l.jsx(t.code,{children:`true`}),`, the callback will be executed only once.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchClientStorage } from '@dxtmisha/figma'

// 1. Basic usage with a string value
fetchClientStorage<string>('user-theme', (theme) => {
console.log('Current theme:', theme)
}, 'light')

// 2. Fetching an object
interface UserSettings {
notifications: boolean
zoom: number
}

fetchClientStorage<UserSettings>('settings', (settings) => {
console.log('User settings:', settings)
}, { notifications: true, zoom: 100 })

// 3. Persistent subscription (isOnce = false)
fetchClientStorage<number>('counter', (count) => {
console.log('Counter updated:', count)
}, 0, false)
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};