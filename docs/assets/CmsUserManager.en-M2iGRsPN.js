import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsUserManager - User Collection Manager`}),`
`,c.jsx(n.h1,{id:`cmsusermanager-class`,children:`CmsUserManager Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsUserManager`}),` class manages collections of `,c.jsx(n.strong,{children:`CMS User`}),` records bound to the `,c.jsx(n.code,{children:`users`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<typeof users, CmsUserPublic, CmsUserItem, CmsUserPublic>`}),`, defaults list column selection to public columns excluding `,c.jsx(n.code,{children:`passwordHash`}),`, wraps query results in `,c.jsx(n.code,{children:`CmsUserItem`}),` instances sharing the manager's `,c.jsx(n.code,{children:`CmsDbInstance`}),`, and routes query errors through `,c.jsx(n.code,{children:`'cms-user'`}),` (`,c.jsx(n.code,{children:`CMS_USER_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Public Column Protection`}),` — excludes `,c.jsx(n.code,{children:`passwordHash`}),` from database selection by default (`,c.jsx(n.code,{children:`USER_PUBLIC_COLUMNS`}),`) and automatically restores that safe projection whenever `,c.jsx(n.code,{children:`setSelect(undefined)`}),` or `,c.jsx(n.code,{children:`reset()`}),` is called.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Paginated & Filtered Lists`}),` — inherits chainable `,c.jsx(n.code,{children:`setLimit()`}),`, `,c.jsx(n.code,{children:`setOffset()`}),`, `,c.jsx(n.code,{children:`setPage()`}),`, `,c.jsx(n.code,{children:`setOrderBy()`}),`, `,c.jsx(n.code,{children:`addOrderBy()`}),`, `,c.jsx(n.code,{children:`setSelect()`}),`, `,c.jsx(n.code,{children:`setSearch()`}),` (across `,c.jsx(n.code,{children:`email`}),`, `,c.jsx(n.code,{children:`username`}),`, `,c.jsx(n.code,{children:`firstName`}),`, `,c.jsx(n.code,{children:`lastName`}),`, `,c.jsx(n.code,{children:`middleName`}),`), `,c.jsx(n.code,{children:`setSystemStatus()`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`setWhereCondition()`}),`, `,c.jsx(n.code,{children:`addWhereCondition()`}),`, and `,c.jsx(n.code,{children:`reset()`}),` alongside `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, and `,c.jsx(n.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Item Wrapping`}),` — converts selected public rows into `,c.jsx(n.code,{children:`CmsUserItem`}),` instances wired to the manager's `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Enriched Async JSON & API Envelopes`}),` — inherits `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, and `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`, resolving each `,c.jsx(n.code,{children:`CmsUserItem`}),`'s optional `,c.jsx(n.code,{children:`createdOriginData`}),` and assigned `,c.jsx(n.code,{children:`roles`}),` with their `,c.jsx(n.code,{children:`permissions`}),` (`,c.jsx(n.code,{children:`CmsUserJson[]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Database Injection`}),` — defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(n.code,{children:`ServerStorage`}),`) when no custom `,c.jsx(n.code,{children:`CmsDbInstance`}),` is passed.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmsusermanager`,children:c.jsx(n.code,{children:`new CmsUserManager`})}),`
`,c.jsxs(n.p,{children:[`Initializes a user list manager bound to the `,c.jsx(n.code,{children:`users`}),` table with default public column selection.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsUserManager`}),` — Collection manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSystemStatus, CmsUserManager } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
const activeUsers = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
const json = await manager.toJSONByIds([10, 11])
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`setselect`,children:c.jsx(n.code,{children:`setSelect`})}),`
`,c.jsxs(n.p,{children:[`Sets a custom Drizzle `,c.jsx(n.code,{children:`SelectedFields`}),` projection for list queries, or restores the default public user column projection excluding `,c.jsx(n.code,{children:`passwordHash`}),` when `,c.jsx(n.code,{children:`undefined`}),` is passed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select?: SelectedFields`}),` — Optional Drizzle column selection map.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current user manager instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserManager, users } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
  .setSelect({ id: users.id, email: users.email })

// Reset back to default public columns without passwordHash
manager.setSelect(undefined)
`})}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query Methods`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Serialization Methods`}),`: `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configuration Getters`}),`: `,c.jsx(n.code,{children:`getLimit()`}),`, `,c.jsx(n.code,{children:`getOffset()`}),`, `,c.jsx(n.code,{children:`getPage()`}),`, `,c.jsx(n.code,{children:`getOrderBy()`}),`, `,c.jsx(n.code,{children:`getSelect()`}),`, `,c.jsx(n.code,{children:`getSearch()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configuration Setters`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};