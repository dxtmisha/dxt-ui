import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Functions/initCmsCsrf - Conditional Nitro CSRF Hook`}),`
`,c.jsx(t.h1,{id:`initcmscsrf`,children:c.jsx(t.code,{children:`initCmsCsrf`})}),`
`,c.jsxs(t.p,{children:[`Conditionally registers a Nitro `,c.jsx(t.code,{children:`request`}),` lifecycle hook that enforces CSRF validation via `,c.jsx(t.code,{children:`CmsNitroCsrf.verify()`}),` on incoming state-changing HTTP requests and returns the remaining `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` without `,c.jsx(t.code,{children:`csrf`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Conditional Activation`}),`: Registers the hook only when `,c.jsx(t.code,{children:`options.csrf`}),` is `,c.jsx(t.code,{children:`true`}),` (default rules) or a `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),` object; skips registration when omitted or `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle Subscription`}),`: Hooks into `,c.jsx(t.code,{children:`nitro.hooks?.hook('request', ...)`}),` safely using optional chaining.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Per-Request Enforcement`}),`: Invokes `,c.jsx(t.code,{children:`CmsNitroCsrf.verify(event, csrfOptions)`}),` before route handlers execute (by default targeting `,c.jsx(t.code,{children:`/api`}),` paths via `,c.jsx(t.code,{children:`includePaths: ['/api']`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nitro: N`}),` (`,c.jsx(t.code,{children:`Pick<NitroApp, 'hooks'>`}),`) — Nitro application instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroOptions`}),` — Optional plugin configuration containing `,c.jsx(t.code,{children:`csrf`}),` (`,c.jsx(t.code,{children:`true`}),` for defaults or `,c.jsx(t.code,{children:`CmsNitroCsrfOptions`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsApiInitOptions`}),` — Remaining CMS initialization options with `,c.jsx(t.code,{children:`csrf`}),` stripped.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initCmsCsrf } from '@dxtmisha/cms-nitro'

export default definePlugin((nitroApp) => {
  initCmsCsrf(nitroApp, {
    csrf: {
      allowedOrigins: ['https://admin.example.com'],
      excludePaths: ['/api/webhooks']
    }
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};