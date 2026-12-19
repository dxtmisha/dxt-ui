import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-nitro/Classes/CmsNitroCsrf - Nitro CSRF Protection Guard`}),`
`,c.jsxs(n.h1,{id:`cmsnitrocsrf-class`,children:[c.jsx(n.code,{children:`CmsNitroCsrf`}),` Class`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsNitroCsrf`}),` class is a static `,c.jsx(n.strong,{children:`HTTP Security Guard`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-nitro`}),` that protects Nitro / H3 state-changing endpoints (`,c.jsx(n.code,{children:`POST`}),`, `,c.jsx(n.code,{children:`PUT`}),`, `,c.jsx(n.code,{children:`PATCH`}),`, `,c.jsx(n.code,{children:`DELETE`}),`) by verifying `,c.jsx(n.code,{children:`Origin`}),`, `,c.jsx(n.code,{children:`Referer`}),`, and `,c.jsx(n.code,{children:`Sec-Fetch-Site`}),` request headers.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Method Bypass`}),` — automatically allows read-only methods (`,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`HEAD`}),`, `,c.jsx(n.code,{children:`OPTIONS`}),`) via `,c.jsx(n.code,{children:`isSafeMethod()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Origin Validation`}),` — validates incoming requests against an explicit `,c.jsx(n.code,{children:`allowedOrigins`}),` whitelist or the target `,c.jsx(n.code,{children:`X-Forwarded-Host`}),` / `,c.jsx(n.code,{children:`Host`}),` header.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Browser Metadata Protection`}),` — blocks `,c.jsx(n.code,{children:`Sec-Fetch-Site: cross-site`}),` requests when enabled and rejects non-HTTP schemes or `,c.jsx(n.code,{children:`'null'`}),` origins.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path Filtering`}),` — protects `,c.jsx(n.code,{children:`/api`}),` routes by default and supports `,c.jsx(n.code,{children:`includePaths`}),` (`,c.jsx(n.code,{children:`[]`}),` for all routes) and `,c.jsx(n.code,{children:`excludePaths`}),` rules using prefix strings (trailing slashes normalized) or `,c.jsx(n.code,{children:`RegExp`}),` patterns (with stateful `,c.jsx(n.code,{children:`lastIndex`}),` reset).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Standardized Errors`}),` — logs violations to `,c.jsx(n.code,{children:`ErrorCenter`}),` under `,c.jsx(n.code,{children:`CMS_NITRO_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-nitro'`}),`) and throws an HTTP `,c.jsx(n.code,{children:`403`}),` `,c.jsx(n.code,{children:`HTTPError`}),` compatible with `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`verification-methods`,children:`Verification Methods`}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfissafemethod`,children:c.jsx(n.code,{children:`CmsNitroCsrf.isSafeMethod`})}),`
`,c.jsx(n.p,{children:`Checks whether an HTTP method is safe (read-only) and exempt from CSRF verification.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`method?: string`}),` — HTTP request method.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` for `,c.jsx(n.code,{children:`GET`}),`, `,c.jsx(n.code,{children:`HEAD`}),`, or `,c.jsx(n.code,{children:`OPTIONS`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.isSafeMethod('get') // true
CmsNitroCsrf.isSafeMethod('POST') // false
`})}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfisvalid`,children:c.jsx(n.code,{children:`CmsNitroCsrf.isValid`})}),`
`,c.jsxs(n.p,{children:[`Evaluates whether an incoming Nitro `,c.jsx(n.code,{children:`HTTPEvent`}),` or Fetch `,c.jsx(n.code,{children:`Request`}),` passes CSRF verification without throwing.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: HTTPEvent | Request`}),` — Incoming Nitro / H3 event or Web `,c.jsx(n.code,{children:`Request`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroCsrfOptions`}),` — Optional CSRF validation rules (`,c.jsx(n.code,{children:`allowedOrigins`}),`, `,c.jsx(n.code,{children:`allowSameHost`}),`, `,c.jsx(n.code,{children:`checkSecFetchSite`}),`, `,c.jsx(n.code,{children:`includePaths`}),`, `,c.jsx(n.code,{children:`excludePaths`}),`, `,c.jsx(n.code,{children:`message`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the request uses a safe method, is excluded by path rules, or originates from a trusted origin.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

const allowed = CmsNitroCsrf.isValid(event, {
  allowedOrigins: ['https://admin.example.com'],
  excludePaths: ['/api/webhooks']
})
`})}),`
`,c.jsx(n.h4,{id:`cmsnitrocsrfverify`,children:c.jsx(n.code,{children:`CmsNitroCsrf.verify`})}),`
`,c.jsxs(n.p,{children:[`Enforces CSRF validation on an incoming Nitro `,c.jsx(n.code,{children:`HTTPEvent`}),` or `,c.jsx(n.code,{children:`Request`}),`. Logs failures via `,c.jsx(n.code,{children:`ErrorCenter`}),` and throws an HTTP `,c.jsx(n.code,{children:`403 Forbidden`}),` `,c.jsx(n.code,{children:`HTTPError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: HTTPEvent | Request`}),` — Incoming Nitro / H3 event or Web `,c.jsx(n.code,{children:`Request`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsNitroCsrfOptions`}),` — Optional CSRF validation rules.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsNitroCsrf } from '@dxtmisha/cms-nitro'

CmsNitroCsrf.verify(event, {
  includePaths: ['/api/cms'],
  message: 'Cross-origin request denied'
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};