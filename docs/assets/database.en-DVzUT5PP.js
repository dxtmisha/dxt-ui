import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/2. Database & Queries`}),`
`,c.jsx(t.h1,{id:`database--queries`,children:`Database & Queries`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` uses PostgreSQL with Drizzle ORM and wraps connections, query construction, and entity operations into reusable classes and composables.`]}),`
`,c.jsxs(t.h2,{id:`connection-management-cmsdbinstance--usecmsdb`,children:[`Connection Management (`,c.jsx(t.code,{children:`CmsDbInstance`}),` & `,c.jsx(t.code,{children:`useCmsDb`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),` manages the Drizzle `,c.jsx(t.code,{children:`CmsDb`}),` instance lifecycle and connection string resolution.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`useCmsDb`}),` provides direct access to the active database instance in server handlers and services.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { CmsDbInstance, useCmsDb } from '@dxtmisha/cms-api'

// Standalone instance
const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)

// Shared instance
const { setCmsDbConnectionString, getCmsDb } = useCmsDb()
setCmsDbConnectionString(process.env.DATABASE_URL)
const db = getCmsDb()
`})}),`
`,c.jsxs(t.h2,{id:`query-builder-cmsdbquery--cmsdbrelation`,children:[`Query Builder (`,c.jsx(t.code,{children:`CmsDbQuery`}),` & `,c.jsx(t.code,{children:`CmsDbRelation`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbQuery`}),` builds type-safe SELECT, INSERT, UPDATE, and DELETE queries with pagination, sorting, search filtering, and system-status handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbRelation`}),` handles many-to-many junction table queries (such as user–role and role–permission relations).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`abstract-repository-hierarchy`,children:`Abstract Repository Hierarchy`}),`
`,c.jsx(t.p,{children:`Entity managers and items are built on modular abstract classes:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Base & Item`}),`: `,c.jsx(t.code,{children:`CmsDbAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbCodeAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`List Queries`}),`: `,c.jsx(t.code,{children:`CmsDbListAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListLimitAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListOrderAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSearchAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSelectAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract`}),`, `,c.jsx(t.code,{children:`CmsDbListWhereAbstract`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`schema--formatting-helpers`,children:`Schema & Formatting Helpers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Column builders`}),`: `,c.jsx(t.code,{children:`getCmsBaseColumns`}),`, `,c.jsx(t.code,{children:`getCmsBasicInfoColumns`}),`, `,c.jsx(t.code,{children:`getCmsIdColumn`}),`, `,c.jsx(t.code,{children:`getCmsCodeColumn`}),`, `,c.jsx(t.code,{children:`getCmsNameColumn`}),`, `,c.jsx(t.code,{children:`getCmsDescriptionColumn`}),`, `,c.jsx(t.code,{children:`getCmsMetadataColumn`}),`, `,c.jsx(t.code,{children:`getCmsSystemStatusColumn`}),`, `,c.jsx(t.code,{children:`getCmsCreatedOriginColumn`}),`, `,c.jsx(t.code,{children:`getCmsTimestampColumns`}),`, `,c.jsx(t.code,{children:`getCmsCreatedAtColumn`}),`, `,c.jsx(t.code,{children:`getCmsUpdatedAtColumn`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Query helpers`}),`: `,c.jsx(t.code,{children:`escapeCmsSearchPattern`}),`, `,c.jsx(t.code,{children:`toIds`}),`, `,c.jsx(t.code,{children:`toCodes`}),`, `,c.jsx(t.code,{children:`toColumnKey`}),`, `,c.jsx(t.code,{children:`toOrderBy`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};