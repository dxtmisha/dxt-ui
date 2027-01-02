import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/CookieBlock - Global Cookie Control`}),`
`,c.jsx(t.h1,{id:`cookieblock-class`,children:`CookieBlock Class`}),`
`,c.jsxs(t.p,{children:[`A static utility class that serves as a global "kill switch" for DOM cookie modifications. Provides a simple boolean state that other classes, specifically `,c.jsx(t.code,{children:`Cookie`}),`, check before attempting to write to `,c.jsx(t.code,{children:`document.cookie`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Includes tight integration with `,c.jsx(t.code,{children:`ServerStorage`}),` for request-level state isolation in SSR environments.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Global Truth`}),` — a single configuration point to halt cookie operations application-wide`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Privacy Compliance`}),` — extremely useful for implementing "Cookie Consent" banners`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Compatible`}),` — uses `,c.jsx(t.code,{children:`ServerStorage`}),` to reliably maintain the blocked state in isolated request contexts`]}),`
`]}),`
`,c.jsx(t.h2,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsx(t.h3,{id:`action`,children:`Action`}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Enables or disables cookie writing capabilities. When set to `,c.jsx(t.code,{children:`true`}),`, all write operations will only save data in memory without touching `,c.jsx(t.code,{children:`document.cookie`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: boolean = true`}),` — `,c.jsx(t.code,{children:`true`}),` to block cookie writes (default), `,c.jsx(t.code,{children:`false`}),` to allow them`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): boolean`}),` — Returns the current blocking status. `,c.jsx(t.code,{children:`true`}),` if cookie writing is blocked`]}),`
`]}),`
`,c.jsx(t.h3,{id:`instance`,children:`Instance`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): CookieBlockInstance`}),` — Returns the request-isolated `,c.jsx(t.code,{children:`CookieBlockInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// Block all future DOM cookie writes
CookieBlock.set(true)

if (CookieBlock.get()) {
  console.log('Cookie writes are currently blocked')
}

// Allow DOM cookie writes (default behavior)
CookieBlock.set(false)
`})}),`
`,c.jsx(t.h3,{id:`cookie-consent-banner-implementation`,children:`Cookie Consent Banner Implementation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CookieBlock, Cookie } from '@dxtmisha/functional-basic'

// Block cookies on app load
CookieBlock.set(true)

// After user accepts cookies
function onCookieConsentAccepted() {
  CookieBlock.set(false)
  
  // Now we can set cookies
  const theme = new Cookie('theme')
  theme.set('dark')
}
`})}),`
`,c.jsxs(t.h2,{id:`how-it-interacts-with-cookie`,children:[`How It Interacts With `,c.jsx(t.code,{children:`Cookie`})]}),`
`,c.jsxs(t.p,{children:[`The core `,c.jsx(t.code,{children:`Cookie`}),` class strictly monitors this block. If `,c.jsx(t.code,{children:`CookieBlock.get()`}),` returns `,c.jsx(t.code,{children:`true`}),`:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Your application logic can still technically call `,c.jsx(t.code,{children:`cookieInstance.set('value')`})]}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`Cookie`}),` instance will update its `,c.jsx(t.em,{children:`internal memory storage`}),` to the new value`]}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`Cookie`}),` instance `,c.jsx(t.strong,{children:`will silently refuse`}),` to execute the actual `,c.jsx(t.code,{children:`document.cookie = ...`}),` DOM write`]}),`
`]}),`
`,c.jsx(t.p,{children:`This guarantees your app doesn't break from undefined reads in memory while strictly honoring the browser's disk persistence settings.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};