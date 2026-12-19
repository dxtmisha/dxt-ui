import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Functions/initCmsCsrf - Conditional Nitro CSRF Hook`}),`
`,c.jsx(n.h1,{id:`initcmscsrf`,children:c.jsx(n.code,{children:`initCmsCsrf`})}),`
`,c.jsxs(n.p,{children:[`Conditionally registers a Nitro `,c.jsx(n.code,{children:`request`}),` lifecycle hook that enforces CSRF validation via `,c.jsx(n.code,{children:`CmsNitroCsrf.verify()`}),` on incoming state-changing HTTP requests and returns the remaining `,c.jsx(n.code,{children:`CmsInitOptions`}),` without `,c.jsx(n.code,{children:`csrf`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Conditional Activation`}),`: Registers the hook only when `,c.jsx(n.code,{children:`options.csrf`}),` is `,c.jsx(n.code,{children:`true`}),` (default rules) or a `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),` object; skips registration when omitted or `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle Subscription`}),`: Hooks into `,c.jsx(n.code,{children:`nitro.hooks?.hook('request', ...)`}),` safely using optional chaining.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Per-Request Enforcement`}),`: Invokes `,c.jsx(n.code,{children:`CmsNitroCsrf.verify(event, csrfOptions)`}),` before route handlers execute (by default targeting `,c.jsx(n.code,{children:`/api`}),` paths via `,c.jsx(n.code,{children:`includePaths: ['/api']`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nitro: N`}),` (`,c.jsx(n.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Nitro application instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroOptions`}),` — Optional plugin configuration containing `,c.jsx(n.code,{children:`csrf`}),` (`,c.jsx(n.code,{children:`true`}),` for defaults or `,c.jsx(n.code,{children:`CmsNitroCsrfOptions`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsInitOptions`}),` — Remaining CMS initialization options with `,c.jsx(n.code,{children:`csrf`}),` stripped.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initCmsCsrf } from '@dxtmisha/cms-nitro'

export default definePlugin((nitroApp) => {
  initCmsCsrf(nitroApp, {
    csrf: {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }
  })
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};