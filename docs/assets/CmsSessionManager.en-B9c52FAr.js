import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsSessionManager - Session Collection Manager`}),`
`,c.jsx(t.h1,{id:`cmssessionmanager-class`,children:`CmsSessionManager Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsSessionManager`}),` class manages collections of `,c.jsx(t.strong,{children:`CMS Authentication Session`}),` records bound to the `,c.jsx(t.code,{children:`sessions`}),` Drizzle schema in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<typeof sessions, CmsSessionPublic, CmsSessionItem, CmsSessionPublic>`}),`, defaults list column selection to public fields excluding `,c.jsx(t.code,{children:`tokenHash`}),`, supports filtering by `,c.jsx(t.code,{children:`userId`}),` and active status, and provides bulk revocation (`,c.jsx(t.code,{children:`revokeByUserId`}),`) and expired row pruning (`,c.jsx(t.code,{children:`deleteExpired`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token Hash Exclusion`}),` — excludes `,c.jsx(t.code,{children:`tokenHash`}),` from database selection by default (`,c.jsx(t.code,{children:`SESSION_PUBLIC_COLUMNS`}),`) and automatically restores that safe projection on `,c.jsx(t.code,{children:`setSelect(undefined)`}),` or `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Active Session Filtering`}),` — `,c.jsx(t.code,{children:`setUserId()`}),` and `,c.jsx(t.code,{children:`setOnlyActive()`}),` combine predicates for `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`systemStatus = active`}),`, `,c.jsx(t.code,{children:`revokedAt IS NULL`}),`, and `,c.jsx(t.code,{children:`expiresAt > now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bulk Revocation & Pruning`}),` — `,c.jsx(t.code,{children:`revokeByUserId(userId, excludeSessionId?)`}),` signs out all devices while optionally preserving the current session, and `,c.jsx(t.code,{children:`deleteExpired()`}),` removes expired rows (`,c.jsx(t.code,{children:`expiresAt <= now`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Search & Automatic Wrapping`}),` — supports text search over `,c.jsx(t.code,{children:`ipAddress`}),` and `,c.jsx(t.code,{children:`userAgent`}),` and wraps rows into `,c.jsx(t.code,{children:`CmsSessionItem`}),` instances wired to the manager's `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmssessionmanager`,children:c.jsx(t.code,{children:`new CmsSessionManager`})}),`
`,c.jsxs(t.p,{children:[`Initializes a session list manager bound to the `,c.jsx(t.code,{children:`sessions`}),` table with public column selection.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsSessionManager`}),` — Collection manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSessionManager } from '@dxtmisha/cms-api'

const manager = new CmsSessionManager()
const activeSessions = await manager
  .setUserId(10)
  .setOnlyActive(true)
  .getList()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`filtering--projection`,children:`Filtering & Projection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isOnlyActive(): boolean`}),` — Returns whether the active-only filter (`,c.jsx(t.code,{children:`systemStatus = active`}),`, `,c.jsx(t.code,{children:`revokedAt IS NULL`}),`, `,c.jsx(t.code,{children:`expiresAt > now`}),`) is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserId(): number | undefined`}),` — Returns the current `,c.jsx(t.code,{children:`userId`}),` filter, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWhereCondition(): SQL | undefined`}),` — Combines inherited predicates with `,c.jsx(t.code,{children:`userId`}),` and `,c.jsx(t.code,{children:`onlyActive`}),` conditions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUserId(userId?: unknown): this`}),` — Sets a positive integer `,c.jsx(t.code,{children:`userId`}),` filter or clears it on invalid/nullish inputs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOnlyActive(onlyActive?: boolean): this`}),` — Enables or disables active-only session filtering (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — Sets custom Drizzle columns or restores `,c.jsx(t.code,{children:`SESSION_PUBLIC_COLUMNS`}),` (without `,c.jsx(t.code,{children:`tokenHash`}),`) when `,c.jsx(t.code,{children:`undefined`}),` is passed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Resets `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`onlyActive`}),`, and inherited query state.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`bulk-lifecycle-operations`,children:`Bulk Lifecycle Operations`}),`
`,c.jsx(t.h4,{id:`revokebyuserid`,children:c.jsx(t.code,{children:`revokeByUserId`})}),`
`,c.jsxs(t.p,{children:[`Revokes all active non-revoked sessions belonging to `,c.jsx(t.code,{children:`userId`}),` (`,c.jsx(t.code,{children:`revokedAt = now`}),`, `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`), optionally keeping `,c.jsx(t.code,{children:`excludeSessionId`}),` active.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userId: number`}),` — Positive integer target user identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`excludeSessionId?: unknown`}),` — Optional positive integer session ID to keep active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — Revocation timestamp (falls back to current time if invalid).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — Count of revoked session rows.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const revokedCount = await manager.revokeByUserId(10, currentSessionId)
`})}),`
`,c.jsx(t.h4,{id:`deleteexpired`,children:c.jsx(t.code,{children:`deleteExpired`})}),`
`,c.jsxs(t.p,{children:[`Permanently deletes expired session rows (`,c.jsx(t.code,{children:`expiresAt <= now`}),`) from PostgreSQL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — Reference expiration timestamp (falls back to current time if invalid).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — Count of deleted session rows.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const deletedCount = await manager.deleteExpired()
`})}),`
`,c.jsx(t.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Query Methods`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Serialization Methods`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Configuration Setters`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};