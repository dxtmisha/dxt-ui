import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListAbstract - Entity List Manager (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdblistabstract-class`,children:`CmsDbListAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbListAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for executing CMS database list queries (`,c.jsx(n.code,{children:`getList`}),`, `,c.jsx(n.code,{children:`getByIds`}),`, `,c.jsx(n.code,{children:`getTotal`}),`, `,c.jsx(n.code,{children:`hasMore`}),`), wrapping records into items, and serializing JSON outputs and API responses (`,c.jsx(n.code,{children:`toJSON`}),`, `,c.jsx(n.code,{children:`toJSONList`}),`, `,c.jsx(n.code,{children:`toJSONByIds`}),`, `,c.jsx(n.code,{children:`toJSONString`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds`}),`). It inherits chainable column projection (`,c.jsx(n.code,{children:`select`}),`), pagination (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`), sorting (`,c.jsx(n.code,{children:`orderBy`}),`), composable SQL `,c.jsx(n.code,{children:`WHERE`}),` filtering (`,c.jsx(n.code,{children:`whereConditions`}),`), case-insensitive text search (`,c.jsx(n.code,{children:`search`}),`), and full query reset (`,c.jsx(n.code,{children:`reset`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable Query State`}),` — configures `,c.jsx(n.code,{children:`limit`}),` (clamped via `,c.jsx(n.code,{children:`toLimit`}),`), `,c.jsx(n.code,{children:`offset`}),` (normalized via `,c.jsx(n.code,{children:`toOffset`}),`), `,c.jsx(n.code,{children:`page`}),` (`,c.jsx(n.code,{children:`getPage`}),`/`,c.jsx(n.code,{children:`setPage`}),`), `,c.jsx(n.code,{children:`orderBy`}),` (`,c.jsx(n.code,{children:`SQL[]`}),`), `,c.jsx(n.code,{children:`select`}),` (`,c.jsx(n.code,{children:`SelectedFields`}),`), `,c.jsx(n.code,{children:`whereConditions`}),` (`,c.jsx(n.code,{children:`SQL[]`}),`), and `,c.jsx(n.code,{children:`search`}),` (`,c.jsx(n.code,{children:`ILIKE`}),`) on the list instance, with `,c.jsx(n.code,{children:`reset()`}),` to restore defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Composable `,c.jsx(n.code,{children:`WHERE`}),` Filtering`]}),` — combines multiple SQL predicates via Drizzle `,c.jsx(n.code,{children:`and(...)`}),`, safely ignoring `,c.jsx(n.code,{children:`undefined`}),` entries and allowing subclasses to layer domain filters by overriding `,c.jsx(n.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Read Operations`}),` — exposes `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, and `,c.jsx(n.code,{children:`getByIds()`}),` routed through `,c.jsx(n.code,{children:`CmsDbQuery`}),` with `,c.jsx(n.code,{children:`this.getBaseTable()`}),` and `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`JSON Serialization & API Payloads`}),` — provides `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, and `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`, with `,c.jsx(n.code,{children:`toJSONList()`}),` returning `,c.jsx(n.code,{children:`{ items, meta }`}),` directly and skipping redundant data queries when empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Item Wrapping`}),` — requires subclasses to implement `,c.jsx(n.code,{children:`wrapItem(record)`}),` while providing an overridable async `,c.jsx(n.code,{children:`wrapItems(rows)`}),` hook for batch-loading relations.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`query--lookup-methods`,children:`Query & Lookup Methods`}),`
`,c.jsx(n.h4,{id:`hasmore`,children:c.jsx(n.code,{children:`hasMore`})}),`
`,c.jsxs(n.p,{children:[`Checks whether at least one additional matching record exists beyond the current pagination window (`,c.jsx(n.code,{children:`offset + limit`}),`). Queries only the `,c.jsx(n.code,{children:`id`}),` column with `,c.jsx(n.code,{children:`limit: 1`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if another matching record exists, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const hasNextPage = await list.setLimit(20).setOffset(0).hasMore()
`})}),`
`,c.jsx(n.h4,{id:`getbyids`,children:c.jsx(n.code,{children:`getByIds`})}),`
`,c.jsxs(n.p,{children:[`Finds multiple entities wrapped in item instances by a list of identifiers. Filters and deduplicates IDs via `,c.jsx(n.code,{children:`toIds()`}),`, returning `,c.jsx(n.code,{children:`[]`}),` without querying the database when no valid positive IDs remain, and applies the active `,c.jsx(n.code,{children:`select`}),` projection.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ids?: readonly number[]`}),` — Optional list of record identifiers.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — List of wrapped entity items.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = await list.getByIds([1, 2, 3])
`})}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Queries a paginated, filtered slice of rows using the active `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, and `,c.jsx(n.code,{children:`getWhereCondition()`}),`, and wraps them through `,c.jsx(n.code,{children:`wrapItems()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — List of wrapped entity items.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = await list.setLimit(25).setOffset(0).getList()
`})}),`
`,c.jsx(n.h4,{id:`gettotal`,children:c.jsx(n.code,{children:`getTotal`})}),`
`,c.jsxs(n.p,{children:[`Counts total matching records for the active `,c.jsx(n.code,{children:`getWhereCondition()`}),` via `,c.jsx(n.code,{children:`CmsDbQuery.count()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — Total number of matching records.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const total = await list.getTotal()
`})}),`
`,c.jsx(n.h3,{id:`state-getters--setters`,children:`State Getters & Setters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLimit(): number`}),` — Returns the current clamped pagination limit (default `,c.jsx(n.code,{children:`20`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOffset(): number`}),` — Returns the current non-negative pagination offset (default `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPage(): number`}),` — Returns the active 1-based page number calculated from `,c.jsx(n.code,{children:`offset`}),` and `,c.jsx(n.code,{children:`limit`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOrderBy(): readonly SQL[] | undefined`}),` — Returns a cloned array of active `,c.jsx(n.code,{children:`ORDER BY`}),` expressions, or `,c.jsx(n.code,{children:`undefined`}),` when default table ordering is used.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSearch(): string | undefined`}),` — Returns the active trimmed search string or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSelect(): SelectedFields | undefined`}),` — Returns the active column projection map, or `,c.jsx(n.code,{children:`undefined`}),` when selecting all columns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWhereCondition(): SQL | undefined`}),` — Combines active `,c.jsx(n.code,{children:`whereConditions`}),` and `,c.jsx(n.code,{children:`search`}),` via `,c.jsx(n.code,{children:`and(...)`}),`, or returns `,c.jsx(n.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLimit(limit?: number): this`}),` — Clamps and updates the pagination limit via `,c.jsx(n.code,{children:`toLimit()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOffset(offset?: number): this`}),` — Normalizes and updates the pagination offset via `,c.jsx(n.code,{children:`toOffset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPage(page?: number, limit?: number): this`}),` — Configures pagination by 1-based page number and optional limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nextPage(step?: number): this`}),` — Advances pagination forward by `,c.jsx(n.code,{children:`step`}),` pages (defaults to `,c.jsx(n.code,{children:`1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prevPage(step?: number): this`}),` — Moves pagination backward by `,c.jsx(n.code,{children:`step`}),` pages (defaults to `,c.jsx(n.code,{children:`1`}),`), clamping at page `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOrderBy(orderBy?: SQL | readonly (SQL | undefined)[]): this`}),` — Replaces active `,c.jsx(n.code,{children:`ORDER BY`}),` expressions (ignoring `,c.jsx(n.code,{children:`undefined`}),` entries) or clears them when `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSearch(search?: string): this`}),` — Sets or clears the trimmed `,c.jsx(n.code,{children:`ILIKE`}),` search term.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — Sets or clears the selected columns map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setWhereCondition(whereCondition?: SQL | readonly (SQL | undefined)[]): this`}),` — Replaces active `,c.jsx(n.code,{children:`WHERE`}),` conditions (ignoring `,c.jsx(n.code,{children:`undefined`}),` entries) or clears them when `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addOrderBy(orderBy?: SQL): this`}),` — Appends a defined SQL `,c.jsx(n.code,{children:`ORDER BY`}),` expression to active sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWhereCondition(whereCondition?: SQL): this`}),` — Appends a defined SQL predicate to active `,c.jsx(n.code,{children:`WHERE`}),` conditions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Resets all query configuration (projection, pagination, sorting, filters, search) to defaults.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`serialization-methods`,children:`Serialization Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): Promise<CmsDbItemJson<TItem>[]>`}),` — Returns plain cloned record snapshots for items fetched via `,c.jsx(n.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONList(): Promise<CmsApiListResponse<CmsDbItemJson<TItem>>>`}),` — Returns a paginated `,c.jsx(n.code,{children:`{ items, meta }`}),` payload, skipping `,c.jsx(n.code,{children:`toJSON()`}),` when `,c.jsx(n.code,{children:`total === 0`}),` or `,c.jsx(n.code,{children:`offset >= total`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONByIds(ids?: readonly number[]): Promise<CmsDbItemJson<TItem>[]>`}),` — Returns plain cloned record snapshots for items fetched via `,c.jsx(n.code,{children:`getByIds(ids)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONString(): Promise<string>`}),` — Returns a JSON string representation of the records returned by `,c.jsx(n.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSONStringByIds(ids?: readonly number[]): Promise<string>`}),` — Returns a JSON string representation of the records returned by `,c.jsx(n.code,{children:`toJSONByIds(ids)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-extension-hooks`,children:`Protected Extension Hooks`}),`
`,c.jsx(n.h4,{id:`tolistjson`,children:c.jsx(n.code,{children:`toListJSON`})}),`
`,c.jsxs(n.p,{children:[`Asynchronously converts a list of wrapped `,c.jsx(n.code,{children:`TItem`}),` instances into plain cloned `,c.jsx(n.code,{children:`CmsDbItemJson<TItem>[]`}),` objects via `,c.jsx(n.code,{children:`Promise.all(list.map(item => item.toJSON()))`}),`, omitting any items whose `,c.jsx(n.code,{children:`toJSON()`}),` resolves to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: readonly TItem[]`}),` — List of wrapped entity items.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsDbItemJson<TItem>[]>`}),` — List of entity record snapshots.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected async toJSONByCustomQuery(): Promise<CmsDbItemJson<TItem>[]> {
  return this.toListJSON(await this.getList())
}
`})}),`
`,c.jsx(n.h4,{id:`wrapitem`,children:c.jsx(n.code,{children:`wrapItem`})}),`
`,c.jsxs(n.p,{children:[`Abstract factory method converting a single entity record into a concrete `,c.jsx(n.code,{children:`TItem`}),` wrapper instance.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`record: TData`}),` — Entity database record.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TItem`}),` — Wrapped entity item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected wrapItem(record: CmsCreatedOrigin): CmsCreatedOriginItem {
  return new CmsCreatedOriginItem(record, this.databaseInstance)
}
`})}),`
`,c.jsx(n.h4,{id:`wrapitems`,children:c.jsx(n.code,{children:`wrapItems`})}),`
`,c.jsx(n.p,{children:`Converts selected database rows into wrapped entity item instances. Subclasses with related tables can override this async hook to batch-load and attach relations.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rows: readonly TListRow[]`}),` — Selected table rows.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — List of wrapped entity item instances.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override async wrapItems(rows: readonly TListRow[]): Promise<TItem[]> {
  return rows.map(row => this.wrapItem(row as unknown as TData))
}
`})}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSelectAbstract<TTable>`}),` — Column projection (`,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListLimitAbstract<TTable>`}),` — Pagination (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`, `,c.jsx(n.code,{children:`page`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListOrderAbstract<TTable>`}),` — Composable SQL `,c.jsx(n.code,{children:`ORDER BY`}),` sorting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListWhereAbstract<TTable>`}),` — Composable SQL `,c.jsx(n.code,{children:`WHERE`}),` filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — Case-insensitive SQL `,c.jsx(n.code,{children:`ILIKE`}),` text search (`,c.jsx(n.code,{children:`search`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds()`}),`, item wrapping, and JSON/API serialization (`,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONByIds()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — Extends `,c.jsx(n.code,{children:`CmsDbListAbstract`}),` with `,c.jsx(n.code,{children:`systemStatus`}),` filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — Extends `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract`}),` with normalized `,c.jsx(n.code,{children:`createdOrigin`}),` filtering.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};