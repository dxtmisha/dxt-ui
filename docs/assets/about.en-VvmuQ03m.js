import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/# About the Library`}),`
`,c.jsx(n.h1,{id:`dxtmishacms-api`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`@dxtmisha/cms-api`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` is the framework-agnostic server-side core library for DXT CMS, providing database abstractions, authentication, role-based access control, file and key-value storage providers, and standardized API handlers.`]}),`
`,c.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/cms-api
`})}),`
`,c.jsx(n.h2,{id:`why-is-this-library-needed`,children:`Why is this library needed?`}),`
`,c.jsxs(n.p,{children:[`Building a CMS backend requires consistent database access, secure session management, permission checks, file uploads, and uniform API error handling. `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` encapsulates all server-side business logic independently of the HTTP framework (Nitro/H3, Express, Fastify, Hono, etc.), keeping route handlers thin and type-safe.`]}),`
`,c.jsx(n.h2,{id:`key-capabilities`,children:`Key Capabilities`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Database & Query Layer (PostgreSQL + Drizzle ORM)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),`, `,c.jsx(n.code,{children:`CmsDbQuery`}),`, `,c.jsx(n.code,{children:`CmsDbRelation`}),`, and `,c.jsx(n.code,{children:`useCmsDb`}),` for managing database connections, typed queries, joins, pagination, search, sorting, and system-status filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initCms`}),` and `,c.jsx(n.code,{children:`seedCms*`}),` utilities for initializing tables and seeding default created origins, permissions, roles, and administrator users.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Authentication & Sessions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsAuth`}),`, `,c.jsx(n.code,{children:`CmsAuthSession`}),`, `,c.jsx(n.code,{children:`CmsAuthCredentials`}),`, `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, `,c.jsx(n.code,{children:`CmsAuthToken`}),`, and `,c.jsx(n.code,{children:`CmsAuthRateLimiter`}),` for password verification, brute-force rate limiting, opaque 256-bit session tokens (stored as SHA-256 hashes), sliding expiration, and `,c.jsx(n.code,{children:`HttpOnly`}),` cookie management via `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ready-to-use API functions: `,c.jsx(n.code,{children:`apiCmsAuthLogin`}),`, `,c.jsx(n.code,{children:`apiCmsAuthLogout`}),`, `,c.jsx(n.code,{children:`apiCmsAuthLogoutAll`}),`, `,c.jsx(n.code,{children:`apiCmsAuthMe`}),`, `,c.jsx(n.code,{children:`apiCmsAuthSessionList`}),`, and `,c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Users, Roles, Permissions & Origins (RBAC)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Item and manager classes (`,c.jsx(n.code,{children:`CmsUserItem`}),` / `,c.jsx(n.code,{children:`CmsUserManager`}),`, `,c.jsx(n.code,{children:`CmsRoleItem`}),` / `,c.jsx(n.code,{children:`CmsRoleManager`}),`, `,c.jsx(n.code,{children:`CmsPermissionItem`}),` / `,c.jsx(n.code,{children:`CmsPermissionManager`}),`, `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),`, `,c.jsx(n.code,{children:`CmsSessionItem`}),` / `,c.jsx(n.code,{children:`CmsSessionManager`}),`).`]}),`
`,c.jsxs(n.li,{children:[`CRUD API helpers for roles, permissions, and created origins (`,c.jsx(n.code,{children:`apiCmsRole*`}),`, `,c.jsx(n.code,{children:`apiCmsPermission*`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOrigin*`}),`) built on `,c.jsx(n.code,{children:`executeCmsApi*`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`File & Storage Providers`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Unified file abstraction (`,c.jsx(n.code,{children:`CmsFile`}),`, `,c.jsx(n.code,{children:`CmsFileAbstract`}),`) with adapters for `,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, and `,c.jsx(n.code,{children:`CmsFileGoogle`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Key-value storage abstraction (`,c.jsx(n.code,{children:`CmsStorage`}),`, `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`) with `,c.jsx(n.code,{children:`CmsStorageLocal`}),` and `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Security & Standardized API Envelope`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsPassword`}),` and `,c.jsx(n.code,{children:`CmsVerification`}),` for password hashing and verification codes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executeCmsApi`}),`, `,c.jsx(n.code,{children:`toApiErrorResponse`}),`, and `,c.jsx(n.code,{children:`registerCmsErrorCauses`}),` for consistent `,c.jsx(n.code,{children:`{ status: 'success', data }`}),` and `,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),` responses.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/cms-api`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};