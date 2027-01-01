import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/# About the Library`}),`
`,c.jsx(t.h1,{id:`dxtmishacms-api`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`@dxtmisha/cms-api`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` is the framework-agnostic server-side core library for DXT CMS, providing database abstractions, authentication, role-based access control, file and key-value storage providers, and standardized API handlers.`]}),`
`,c.jsx(t.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/cms-api
`})}),`
`,c.jsx(t.h2,{id:`why-is-this-library-needed`,children:`Why is this library needed?`}),`
`,c.jsxs(t.p,{children:[`Building a CMS backend requires consistent database access, secure session management, permission checks, file uploads, and uniform API error handling. `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` encapsulates all server-side business logic independently of the HTTP framework (Nitro/H3, Express, Fastify, Hono, etc.), keeping route handlers thin and type-safe.`]}),`
`,c.jsx(t.h2,{id:`key-capabilities`,children:`Key Capabilities`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Database & Query Layer (PostgreSQL + Drizzle ORM)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),`, `,c.jsx(t.code,{children:`CmsDbQuery`}),`, `,c.jsx(t.code,{children:`CmsDbRelation`}),`, and `,c.jsx(t.code,{children:`useCmsDb`}),` for managing database connections, typed queries, joins, pagination, search, sorting, and system-status filtering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initCmsApi`}),` and `,c.jsx(t.code,{children:`seedCms*`}),` utilities for initializing tables and seeding default created origins, permissions, roles, and administrator users.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Authentication & Sessions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsAuth`}),`, `,c.jsx(t.code,{children:`CmsAuthSession`}),`, `,c.jsx(t.code,{children:`CmsAuthCredentials`}),`, `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, `,c.jsx(t.code,{children:`CmsAuthToken`}),`, and `,c.jsx(t.code,{children:`CmsAuthRateLimiter`}),` for password verification, brute-force rate limiting, opaque 256-bit session tokens (stored as SHA-256 hashes), sliding expiration, and `,c.jsx(t.code,{children:`HttpOnly`}),` cookie management via `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ready-to-use API functions: `,c.jsx(t.code,{children:`apiCmsAuthLogin`}),`, `,c.jsx(t.code,{children:`apiCmsAuthLogout`}),`, `,c.jsx(t.code,{children:`apiCmsAuthLogoutAll`}),`, `,c.jsx(t.code,{children:`apiCmsAuthMe`}),`, `,c.jsx(t.code,{children:`apiCmsAuthSessionList`}),`, and `,c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Users, Roles, Permissions & Origins (RBAC)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Item and manager classes (`,c.jsx(t.code,{children:`CmsUserItem`}),` / `,c.jsx(t.code,{children:`CmsUserManager`}),`, `,c.jsx(t.code,{children:`CmsRoleItem`}),` / `,c.jsx(t.code,{children:`CmsRoleManager`}),`, `,c.jsx(t.code,{children:`CmsPermissionItem`}),` / `,c.jsx(t.code,{children:`CmsPermissionManager`}),`, `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOriginManager`}),`, `,c.jsx(t.code,{children:`CmsSessionItem`}),` / `,c.jsx(t.code,{children:`CmsSessionManager`}),`).`]}),`
`,c.jsxs(t.li,{children:[`CRUD API helpers for roles, permissions, and created origins (`,c.jsx(t.code,{children:`apiCmsRole*`}),`, `,c.jsx(t.code,{children:`apiCmsPermission*`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOrigin*`}),`) built on `,c.jsx(t.code,{children:`executeCmsApi*`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`File & Storage Providers`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Unified file abstraction (`,c.jsx(t.code,{children:`CmsFile`}),`, `,c.jsx(t.code,{children:`CmsFileAbstract`}),`) with adapters for `,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, and `,c.jsx(t.code,{children:`CmsFileGoogle`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Key-value storage abstraction (`,c.jsx(t.code,{children:`CmsStorage`}),`, `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`) with `,c.jsx(t.code,{children:`CmsStorageLocal`}),` and `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Security & Standardized API Envelope`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsPassword`}),` and `,c.jsx(t.code,{children:`CmsVerification`}),` for password hashing and verification codes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executeCmsApi`}),`, `,c.jsx(t.code,{children:`toApiErrorResponse`}),`, and `,c.jsx(t.code,{children:`registerCmsErrorCauses`}),` for consistent `,c.jsx(t.code,{children:`{ status: 'success', data }`}),` and `,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),` responses.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};