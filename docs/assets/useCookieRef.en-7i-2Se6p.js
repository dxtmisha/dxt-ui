import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useCookieRef - Cookie Management`}),`
`,c.jsx(n.h1,{id:`usecookieref`,children:c.jsx(n.code,{children:`useCookieRef`})}),`
`,c.jsxs(n.p,{children:[`A composable for working with browser cookies. It allows creating reactive variables that automatically synchronize with cookies. It also supports cross-tab synchronization via `,c.jsx(n.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(n.p,{children:[`In the browser, changes to values, nested objects, and arrays are batched on the next Vue update cycle. During SSR, writes are synchronous, including changes made in `,c.jsx(n.code,{children:`setup()`}),`. The server integration provides the cookie response writer through `,c.jsx(n.code,{children:`CookieStorage.init`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Cookie name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: T | string | (() => (T | string))`}),` — Default value. Can be a static value or a function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CookieOptions`}),` — Additional parameters for cookie management (expires, path, domain, etc.).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`Ref<T | string | undefined>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`A reactive reference to the cookie value.`}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useCookieRef } from '@dxtmisha/functional'

// Create a reference to 'theme' cookie with 'light' as default
const theme = useCookieRef('theme', 'light', { age: 365 * 24 * 60 * 60 })

// Update value (automatically saved to cookie)
theme.value = 'dark'

// The value will be synchronized across all browser tabs in real-time
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};