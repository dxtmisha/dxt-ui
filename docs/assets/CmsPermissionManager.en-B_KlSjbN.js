import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsPermissionManager - Permission Collection Manager`}),`
`,c.jsx(t.h1,{id:`cmspermissionmanager-class`,children:`CmsPermissionManager Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsPermissionManager`}),` class manages collections of `,c.jsx(t.strong,{children:`CMS Permission`}),` records bound to the `,c.jsx(t.code,{children:`permissions`}),` Drizzle schema in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<typeof permissions, CmsPermission, CmsPermissionItem>`}),`, wraps query results in `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances sharing the manager's `,c.jsx(t.code,{children:`CmsDbInstance`}),`, and routes query errors through `,c.jsx(t.code,{children:`'cms-permission'`}),` (`,c.jsx(t.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Paginated & Filtered Lists`}),` — inherits chainable `,c.jsx(t.code,{children:`setLimit()`}),`, `,c.jsx(t.code,{children:`setOffset()`}),`, `,c.jsx(t.code,{children:`setPage()`}),`, `,c.jsx(t.code,{children:`setOrderBy()`}),`, `,c.jsx(t.code,{children:`addOrderBy()`}),`, `,c.jsx(t.code,{children:`setSelect()`}),`, `,c.jsx(t.code,{children:`setSearch()`}),` (across `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),`), `,c.jsx(t.code,{children:`setSystemStatus()`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`setWhereCondition()`}),`, `,c.jsx(t.code,{children:`addWhereCondition()`}),`, and `,c.jsx(t.code,{children:`reset()`}),` alongside `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, and `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Item Wrapping`}),` — converts selected rows into `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances wired to the manager's `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Enriched Async JSON & API Envelopes`}),` — inherits `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),`, and `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`, resolving each `,c.jsx(t.code,{children:`CmsPermissionItem`}),`'s optional `,c.jsx(t.code,{children:`createdOriginData`}),` snapshot (`,c.jsx(t.code,{children:`CmsDbCreatedOriginJson<CmsPermission>[]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-Safe Database Injection`}),` — defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(t.code,{children:`ServerStorage`}),`) when no custom `,c.jsx(t.code,{children:`CmsDbInstance`}),` is passed.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmspermissionmanager`,children:c.jsx(t.code,{children:`new CmsPermissionManager`})}),`
`,c.jsxs(t.p,{children:[`Initializes a permission list manager bound to the `,c.jsx(t.code,{children:`permissions`}),` table.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsPermissionManager`}),` — Collection manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionManager, CmsSystemStatus } from '@dxtmisha/cms-api'

const manager = new CmsPermissionManager()
const activePermissions = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
const json = await manager.toJSONByIds([1, 2])
`})}),`
`,c.jsx(t.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Query Methods`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Serialization Methods`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Configuration Getters`}),`: `,c.jsx(t.code,{children:`getLimit()`}),`, `,c.jsx(t.code,{children:`getOffset()`}),`, `,c.jsx(t.code,{children:`getPage()`}),`, `,c.jsx(t.code,{children:`getOrderBy()`}),`, `,c.jsx(t.code,{children:`getSelect()`}),`, `,c.jsx(t.code,{children:`getSearch()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Configuration Setters`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSelect(select?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};