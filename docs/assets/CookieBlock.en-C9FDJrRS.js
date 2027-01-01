import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/CookieBlock - Global Cookie Control`}),`
`,c.jsx(n.h1,{id:`cookieblock-class`,children:`CookieBlock Class`}),`
`,c.jsxs(n.p,{children:[`A static utility class that serves as a global "kill switch" for DOM cookie modifications. Provides a simple boolean state that other classes, specifically `,c.jsx(n.code,{children:`Cookie`}),`, check before attempting to write to `,c.jsx(n.code,{children:`document.cookie`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Includes tight integration with `,c.jsx(n.code,{children:`ServerStorage`}),` for request-level state isolation in SSR environments.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Global Truth`}),` — a single configuration point to halt cookie operations application-wide`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Privacy Compliance`}),` — extremely useful for implementing "Cookie Consent" banners`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Compatible`}),` — uses `,c.jsx(n.code,{children:`ServerStorage`}),` to reliably maintain the blocked state in isolated request contexts`]}),`
`]}),`
`,c.jsx(n.h2,{id:`static-methods`,children:`Static Methods`}),`
`,c.jsx(n.h3,{id:`action`,children:`Action`}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Enables or disables cookie writing capabilities. When set to `,c.jsx(n.code,{children:`true`}),`, all write operations will only save data in memory without touching `,c.jsx(n.code,{children:`document.cookie`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: boolean = true`}),` — `,c.jsx(n.code,{children:`true`}),` to block cookie writes (default), `,c.jsx(n.code,{children:`false`}),` to allow them`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h3,{id:`check`,children:`Check`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): boolean`}),` — Returns the current blocking status. `,c.jsx(n.code,{children:`true`}),` if cookie writing is blocked`]}),`
`]}),`
`,c.jsx(n.h3,{id:`instance`,children:`Instance`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): CookieBlockInstance`}),` — Returns the request-isolated `,c.jsx(n.code,{children:`CookieBlockInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.h3,{id:`basic-usage`,children:`Basic Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock } from '@dxtmisha/functional-basic'

// Block all future DOM cookie writes
CookieBlock.set(true)

if (CookieBlock.get()) {
  console.log('Cookie writes are currently blocked')
}

// Allow DOM cookie writes (default behavior)
CookieBlock.set(false)
`})}),`
`,c.jsx(n.h3,{id:`cookie-consent-banner-implementation`,children:`Cookie Consent Banner Implementation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CookieBlock, Cookie } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.h2,{id:`how-it-interacts-with-cookie`,children:[`How It Interacts With `,c.jsx(n.code,{children:`Cookie`})]}),`
`,c.jsxs(n.p,{children:[`The core `,c.jsx(n.code,{children:`Cookie`}),` class strictly monitors this block. If `,c.jsx(n.code,{children:`CookieBlock.get()`}),` returns `,c.jsx(n.code,{children:`true`}),`:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Your application logic can still technically call `,c.jsx(n.code,{children:`cookieInstance.set('value')`})]}),`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`Cookie`}),` instance will update its `,c.jsx(n.em,{children:`internal memory storage`}),` to the new value`]}),`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`Cookie`}),` instance `,c.jsx(n.strong,{children:`will silently refuse`}),` to execute the actual `,c.jsx(n.code,{children:`document.cookie = ...`}),` DOM write`]}),`
`]}),`
`,c.jsx(n.p,{children:`This guarantees your app doesn't break from undefined reads in memory while strictly honoring the browser's disk persistence settings.`})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};