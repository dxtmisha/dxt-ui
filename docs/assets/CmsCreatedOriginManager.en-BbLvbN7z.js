import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsCreatedOriginManager - Created Origin Collection Manager`}),`
`,c.jsx(n.h1,{id:`cmscreatedoriginmanager-class`,children:`CmsCreatedOriginManager Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),` class manages collections of `,c.jsx(n.strong,{children:`CMS Created Origin`}),` records bound to the `,c.jsx(n.code,{children:`createdOrigins`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<typeof createdOrigins, CmsCreatedOrigin, CmsCreatedOriginItem>`}),`, wraps query results in `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` instances sharing the manager's `,c.jsx(n.code,{children:`CmsDbInstance`}),`, and routes query errors through `,c.jsx(n.code,{children:`'cms-created-origin'`}),` (`,c.jsx(n.code,{children:`CMS_CREATED_ORIGIN_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Paginated & Filtered Lists`}),` — inherits chainable `,c.jsx(n.code,{children:`setLimit()`}),`, `,c.jsx(n.code,{children:`setOffset()`}),`, `,c.jsx(n.code,{children:`setPage()`}),`, `,c.jsx(n.code,{children:`setOrderBy()`}),`, `,c.jsx(n.code,{children:`addOrderBy()`}),`, `,c.jsx(n.code,{children:`setSelect()`}),`, `,c.jsx(n.code,{children:`setSearch()`}),` (across `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`), `,c.jsx(n.code,{children:`setSystemStatus()`}),`, `,c.jsx(n.code,{children:`setWhereCondition()`}),`, `,c.jsx(n.code,{children:`addWhereCondition()`}),`, and `,c.jsx(n.code,{children:`reset()`}),` alongside `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds()`}),`, and `,c.jsx(n.code,{children:`toJSONList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Item Wrapping`}),` — converts selected rows into `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` instances wired to the manager's `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-Safe Database Injection`}),` — defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(n.code,{children:`ServerStorage`}),`) when no custom `,c.jsx(n.code,{children:`CmsDbInstance`}),` is passed.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmscreatedoriginmanager`,children:c.jsx(n.code,{children:`new CmsCreatedOriginManager`})}),`
`,c.jsxs(n.p,{children:[`Initializes a created origin list manager bound to the `,c.jsx(n.code,{children:`createdOrigins`}),` table.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),` — Collection manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsCreatedOriginManager, CmsSystemStatus } from '@dxtmisha/cms-api'

const manager = new CmsCreatedOriginManager()
const activeOrigins = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
`})}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query Methods`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configuration Getters`}),`: `,c.jsx(n.code,{children:`getLimit()`}),`, `,c.jsx(n.code,{children:`getOffset()`}),`, `,c.jsx(n.code,{children:`getPage()`}),`, `,c.jsx(n.code,{children:`getOrderBy()`}),`, `,c.jsx(n.code,{children:`getSelect()`}),`, `,c.jsx(n.code,{children:`getSearch()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configuration Setters`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSelect(select?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};