import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsSessionManager - Session Collection Manager`}),`
`,c.jsx(n.h1,{id:`cmssessionmanager-class`,children:`CmsSessionManager Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsSessionManager`}),` class manages collections of `,c.jsx(n.strong,{children:`CMS Authentication Session`}),` records bound to the `,c.jsx(n.code,{children:`sessions`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<typeof sessions, CmsSessionPublic, CmsSessionItem, CmsSessionPublic>`}),`, defaults list column selection to public fields excluding `,c.jsx(n.code,{children:`tokenHash`}),`, supports filtering by `,c.jsx(n.code,{children:`userId`}),` and active status, and provides bulk revocation (`,c.jsx(n.code,{children:`revokeByUserId`}),`) and expired row pruning (`,c.jsx(n.code,{children:`deleteExpired`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token Hash Exclusion`}),` — excludes `,c.jsx(n.code,{children:`tokenHash`}),` from database selection by default (`,c.jsx(n.code,{children:`SESSION_PUBLIC_COLUMNS`}),`) and automatically restores that safe projection on `,c.jsx(n.code,{children:`setSelect(undefined)`}),` or `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Active Session Filtering`}),` — `,c.jsx(n.code,{children:`setUserId()`}),` and `,c.jsx(n.code,{children:`setOnlyActive()`}),` combine predicates for `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`systemStatus = active`}),`, `,c.jsx(n.code,{children:`revokedAt IS NULL`}),`, and `,c.jsx(n.code,{children:`expiresAt > now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bulk Revocation & Pruning`}),` — `,c.jsx(n.code,{children:`revokeByUserId(userId, excludeSessionId?)`}),` signs out all devices while optionally preserving the current session, and `,c.jsx(n.code,{children:`deleteExpired()`}),` removes expired rows (`,c.jsx(n.code,{children:`expiresAt <= now`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Search & Automatic Wrapping`}),` — supports text search over `,c.jsx(n.code,{children:`ipAddress`}),` and `,c.jsx(n.code,{children:`userAgent`}),` and wraps rows into `,c.jsx(n.code,{children:`CmsSessionItem`}),` instances wired to the manager's `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmssessionmanager`,children:c.jsx(n.code,{children:`new CmsSessionManager`})}),`
`,c.jsxs(n.p,{children:[`Initializes a session list manager bound to the `,c.jsx(n.code,{children:`sessions`}),` table with public column selection.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsSessionManager`}),` — Collection manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSessionManager } from '@dxtmisha/cms-api'

const manager = new CmsSessionManager()
const activeSessions = await manager
  .setUserId(10)
  .setOnlyActive(true)
  .getList()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`filtering--projection`,children:`Filtering & Projection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isOnlyActive(): boolean`}),` — Returns whether the active-only filter (`,c.jsx(n.code,{children:`systemStatus = active`}),`, `,c.jsx(n.code,{children:`revokedAt IS NULL`}),`, `,c.jsx(n.code,{children:`expiresAt > now`}),`) is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserId(): number | undefined`}),` — Returns the current `,c.jsx(n.code,{children:`userId`}),` filter, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWhereCondition(): SQL | undefined`}),` — Combines inherited predicates with `,c.jsx(n.code,{children:`userId`}),` and `,c.jsx(n.code,{children:`onlyActive`}),` conditions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUserId(userId?: unknown): this`}),` — Sets a positive integer `,c.jsx(n.code,{children:`userId`}),` filter or clears it on invalid/nullish inputs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOnlyActive(onlyActive?: boolean): this`}),` — Enables or disables active-only session filtering (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — Sets custom Drizzle columns or restores `,c.jsx(n.code,{children:`SESSION_PUBLIC_COLUMNS`}),` (without `,c.jsx(n.code,{children:`tokenHash`}),`) when `,c.jsx(n.code,{children:`undefined`}),` is passed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`onlyActive`}),`, and inherited query state.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`bulk-lifecycle-operations`,children:`Bulk Lifecycle Operations`}),`
`,c.jsx(n.h4,{id:`revokebyuserid`,children:c.jsx(n.code,{children:`revokeByUserId`})}),`
`,c.jsxs(n.p,{children:[`Revokes all active non-revoked sessions belonging to `,c.jsx(n.code,{children:`userId`}),` (`,c.jsx(n.code,{children:`revokedAt = now`}),`, `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`), optionally keeping `,c.jsx(n.code,{children:`excludeSessionId`}),` active.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userId: number`}),` — Positive integer target user identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`excludeSessionId?: unknown`}),` — Optional positive integer session ID to keep active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — Revocation timestamp (falls back to current time if invalid).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — Count of revoked session rows.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const revokedCount = await manager.revokeByUserId(10, currentSessionId)
`})}),`
`,c.jsx(n.h4,{id:`deleteexpired`,children:c.jsx(n.code,{children:`deleteExpired`})}),`
`,c.jsxs(n.p,{children:[`Permanently deletes expired session rows (`,c.jsx(n.code,{children:`expiresAt <= now`}),`) from PostgreSQL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — Reference expiration timestamp (falls back to current time if invalid).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — Count of deleted session rows.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const deletedCount = await manager.deleteExpired()
`})}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Query Methods`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Serialization Methods`}),`: `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Configuration Setters`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};