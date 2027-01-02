import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-nitro/Classes/CmsNitroCsrf - Nitro CSRF Protection Guard`}),`
`,c.jsxs(t.h1,{id:`cmsnitrocsrf-class`,children:[c.jsx(t.code,{children:`CmsNitroCsrf`}),` Class`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsNitroCsrf`}),` class is a static `,c.jsx(t.strong,{children:`HTTP Security Guard`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-nitro`}),` that protects Nitro / H3 state-changing endpoints (`,c.jsx(t.code,{children:`POST`}),`, `,c.jsx(t.code,{children:`PUT`}),`, `,c.jsx(t.code,{children:`PATCH`}),`, `,c.jsx(t.code,{children:`DELETE`}),`) by verifying `,c.jsx(t.code,{children:`Origin`}),`, `,c.jsx(t.code,{children:`Referer`}),`, and `,c.jsx(t.code,{children:`Sec-Fetch-Site`}),` request headers.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Method Bypass`}),` — automatically allows read-only methods (`,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`HEAD`}),`, `,c.jsx(t.code,{children:`OPTIONS`}),`) via `,c.jsx(t.code,{children:`isSafeMethod()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Origin Validation`}),` — validates incoming requests against an explicit `,c.jsx(t.code,{children:`allowedOrigins`}),` whitelist or the target `,c.jsx(t.code,{children:`X-Forwarded-Host`}),` / `,c.jsx(t.code,{children:`Host`}),` header.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Browser Metadata Protection`}),` — blocks `,c.jsx(t.code,{children:`Sec-Fetch-Site: cross-site`}),` requests when enabled and rejects non-HTTP schemes or `,c.jsx(t.code,{children:`'null'`}),` origins.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path Filtering`}),` — protects `,c.jsx(t.code,{children:`/api`}),` routes by default and supports `,c.jsx(t.code,{children:`includePaths`}),` (`,c.jsx(t.code,{children:`[]`}),` for all routes) and `,c.jsx(t.code,{children:`excludePaths`}),` rules using prefix strings (trailing slashes normalized) or `,c.jsx(t.code,{children:`RegExp`}),` patterns (with stateful `,c.jsx(t.code,{children:`lastIndex`}),` reset).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Standardized Errors`}),` — logs violations to `,c.jsx(t.code,{children:`ErrorCenter`}),` under `,c.jsx(t.code,{children:`CMS_NITRO_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-nitro'`}),`) and throws an HTTP `,c.jsx(t.code,{children:`403`}),` `,c.jsx(t.code,{children:`HTTPError`}),` compatible with `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`verification-methods`,children:`Verification Methods`}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfissafemethod`,children:c.jsx(t.code,{children:`CmsNitroCsrf.isSafeMethod`})}),`
`,c.jsx(t.p,{children:`Checks whether an HTTP method is safe (read-only) and exempt from CSRF verification.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`method?: string`}),` — HTTP request method.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` for `,c.jsx(t.code,{children:`GET`}),`, `,c.jsx(t.code,{children:`HEAD`}),`, or `,c.jsx(t.code,{children:`OPTIONS`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.isSafeMethod('get') // true
CmsNitroCsrf.isSafeMethod('POST') // false
`})}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfisvalid`,children:c.jsx(t.code,{children:`CmsNitroCsrf.isValid`})}),`
`,c.jsxs(t.p,{children:[`Evaluates whether an incoming Nitro `,c.jsx(t.code,{children:`HTTPEvent`}),` or Fetch `,c.jsx(t.code,{children:`Request`}),` passes CSRF verification without throwing.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: HTTPEvent | Request`}),` — Incoming Nitro / H3 event or Web `,c.jsx(t.code,{children:`Request`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroCsrfOptions`}),` — Optional CSRF validation rules (`,c.jsx(t.code,{children:`allowedOrigins`}),`, `,c.jsx(t.code,{children:`allowSameHost`}),`, `,c.jsx(t.code,{children:`checkSecFetchSite`}),`, `,c.jsx(t.code,{children:`includePaths`}),`, `,c.jsx(t.code,{children:`excludePaths`}),`, `,c.jsx(t.code,{children:`message`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the request uses a safe method, is excluded by path rules, or originates from a trusted origin.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

const allowed = CmsNitroCsrf.isValid(event, {
  allowedOrigins: ['https://admin.example.com'],
  excludePaths: ['/api/webhooks']
})
`})}),`
`,c.jsx(t.h4,{id:`cmsnitrocsrfverify`,children:c.jsx(t.code,{children:`CmsNitroCsrf.verify`})}),`
`,c.jsxs(t.p,{children:[`Enforces CSRF validation on an incoming Nitro `,c.jsx(t.code,{children:`HTTPEvent`}),` or `,c.jsx(t.code,{children:`Request`}),`. Logs failures via `,c.jsx(t.code,{children:`ErrorCenter`}),` and throws an HTTP `,c.jsx(t.code,{children:`403 Forbidden`}),` `,c.jsx(t.code,{children:`HTTPError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: HTTPEvent | Request`}),` — Incoming Nitro / H3 event or Web `,c.jsx(t.code,{children:`Request`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsNitroCsrfOptions`}),` — Optional CSRF validation rules.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.verify(event, {
  includePaths: ['/api/cms'],
  message: 'Cross-origin request denied'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};