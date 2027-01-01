import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/2. Database & Queries`}),`
`,c.jsx(n.h1,{id:`database--queries`,children:`Database & Queries`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` uses PostgreSQL with Drizzle ORM and wraps connections, query construction, and entity operations into reusable classes and composables.`]}),`
`,c.jsxs(n.h2,{id:`connection-management-cmsdbinstance--usecmsdb`,children:[`Connection Management (`,c.jsx(n.code,{children:`CmsDbInstance`}),` & `,c.jsx(n.code,{children:`useCmsDb`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),` manages the Drizzle `,c.jsx(n.code,{children:`CmsDb`}),` instance lifecycle and connection string resolution.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`useCmsDb`}),` provides direct access to the active database instance in server handlers and services.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { CmsDbInstance, useCmsDb } from '@dxtmisha/cms-api'

// Standalone instance
const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)

// Shared instance
const { setCmsDbConnectionString, getCmsDb } = useCmsDb()
setCmsDbConnectionString(process.env.DATABASE_URL)
const db = getCmsDb()
`})}),`
`,c.jsxs(n.h2,{id:`query-builder-cmsdbquery--cmsdbrelation`,children:[`Query Builder (`,c.jsx(n.code,{children:`CmsDbQuery`}),` & `,c.jsx(n.code,{children:`CmsDbRelation`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbQuery`}),` builds type-safe SELECT, INSERT, UPDATE, and DELETE queries with pagination, sorting, search filtering, and system-status handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbRelation`}),` handles many-to-many junction table queries (such as user–role and role–permission relations).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`abstract-repository-hierarchy`,children:`Abstract Repository Hierarchy`}),`
`,c.jsx(n.p,{children:`Entity managers and items are built on modular abstract classes:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Base & Item`}),`: `,c.jsx(n.code,{children:`CmsDbAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbCodeAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`List Queries`}),`: `,c.jsx(n.code,{children:`CmsDbListAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListLimitAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListOrderAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSearchAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSelectAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),`, `,c.jsx(n.code,{children:`CmsDbListWhereAbstract`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`schema--formatting-helpers`,children:`Schema & Formatting Helpers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Column builders`}),`: `,c.jsx(n.code,{children:`getCmsBaseColumns`}),`, `,c.jsx(n.code,{children:`getCmsBasicInfoColumns`}),`, `,c.jsx(n.code,{children:`getCmsIdColumn`}),`, `,c.jsx(n.code,{children:`getCmsCodeColumn`}),`, `,c.jsx(n.code,{children:`getCmsNameColumn`}),`, `,c.jsx(n.code,{children:`getCmsDescriptionColumn`}),`, `,c.jsx(n.code,{children:`getCmsMetadataColumn`}),`, `,c.jsx(n.code,{children:`getCmsSystemStatusColumn`}),`, `,c.jsx(n.code,{children:`getCmsCreatedOriginColumn`}),`, `,c.jsx(n.code,{children:`getCmsTimestampColumns`}),`, `,c.jsx(n.code,{children:`getCmsCreatedAtColumn`}),`, `,c.jsx(n.code,{children:`getCmsUpdatedAtColumn`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query helpers`}),`: `,c.jsx(n.code,{children:`escapeCmsSearchPattern`}),`, `,c.jsx(n.code,{children:`toIds`}),`, `,c.jsx(n.code,{children:`toCodes`}),`, `,c.jsx(n.code,{children:`toColumnKey`}),`, `,c.jsx(n.code,{children:`toOrderBy`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};