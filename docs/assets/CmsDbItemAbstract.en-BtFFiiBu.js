import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbItemAbstract - Entity Record Wrapper (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbitemabstract-class`,children:`CmsDbItemAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbItemAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Entity Item Wrapper`}),` extending `,c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It manages a local entity record snapshot (`,c.jsx(n.code,{children:`data`}),`), tracks unsaved partial field modifications (`,c.jsx(n.code,{children:`changedData`}),`), enforces forbidden column and prototype-pollution guards during `,c.jsx(n.code,{children:`setData()`}),`, provides type-narrowing predicates (`,c.jsx(n.code,{children:`hasId()`}),`), and implements full CRUD persistence (`,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`save`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`load`}),`, `,c.jsx(n.code,{children:`reload`}),`, `,c.jsx(n.code,{children:`existsInDatabase`}),`) over `,c.jsx(n.code,{children:`CmsDbQuery`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Clear Trust Boundary`}),` — `,c.jsx(n.code,{children:`constructor(table, data, databaseInstance)`}),` treats initial `,c.jsx(n.code,{children:`data`}),` as a trusted database snapshot (shallow-cloning non-empty objects directly without marking changes), whereas `,c.jsx(n.code,{children:`setData()`}),` filters out `,c.jsx(n.code,{children:`undefined`}),`, prototype keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`), and forbidden columns for the current record state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dirty Tracking for Minimal Updates`}),` — `,c.jsx(n.code,{children:`setData()`}),` accumulates modified fields in `,c.jsx(n.code,{children:`changedData`}),`, so `,c.jsx(n.code,{children:`update()`}),` throws `,c.jsx(n.code,{children:`errorGroup:notFound`}),` when there is no valid ID, skips database access when there are no unsaved changes, and sends only changed columns through `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Type-Safe Narrowing (`,c.jsx(n.code,{children:`TFilled`}),`)`]}),` — `,c.jsx(n.code,{children:`hasId()`}),` narrows the instance type to `,c.jsx(n.code,{children:`{ getId(): number; getData(): TData } & TFilled & this`}),`, allowing subclasses (such as `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` and `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`) to expose non-`,c.jsx(n.code,{children:`undefined`}),` getter return types inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` blocks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Atomic Local State Integrity`}),` — local `,c.jsx(n.code,{children:`data`}),` and `,c.jsx(n.code,{children:`changedData`}),` are updated or cleared only after a database operation succeeds; failed queries preserve the current snapshot and pending changes for recovery.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe JSON Serialization`}),` — implements `,c.jsx(n.code,{children:`toJSON()`}),` (returning shallow-cloned data or `,c.jsx(n.code,{children:`undefined`}),`) and `,c.jsx(n.code,{children:`toJSONString()`}),` (always returning a valid JSON string, defaulting to `,c.jsx(n.code,{children:`'{}'`}),` when empty).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — routes operational failures (`,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`notFound`}),`) through `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(n.code,{children:`this.errorGroup`}),` and validates ID predicates via `,c.jsx(n.code,{children:`CmsVerification.isPositiveInteger()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`properties--constructor`,children:`Properties & Constructor`}),`
`,c.jsx(n.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected data?: TData`}),` — Local entity record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected changedData?: Partial<TData>`}),` — Unsaved field changes recorded via `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected relation?: CmsDbRelation`}),` — Lazily initialized relation loader and cache helper.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h4,{id:`new-cmsdbitemabstract`,children:c.jsx(n.code,{children:`new CmsDbItemAbstract`})}),`
`,c.jsxs(n.p,{children:[`Initializes an entity item wrapper with its table schema, optional trusted record snapshot, and optional `,c.jsx(n.code,{children:`CmsDbInstance`}),`. Non-object, array, or empty `,c.jsx(n.code,{children:`{}`}),` inputs are ignored safely.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — Optional trusted partial or full record snapshot (e.g., loaded from the database).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Entity item wrapper instance (invoked via `,c.jsx(n.code,{children:`super(...)`}),` in subclasses).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbItemAbstract, type CmsDbInstance, type CmsDbIdData } from '@dxtmisha/cms-api'

interface ItemRecord extends CmsDbIdData {
  code: string
  name: string
}

export class CustomItem extends CmsDbItemAbstract<typeof itemsTable, ItemRecord, { getName(): string }> {
  protected readonly errorGroup = 'cms-custom'

  constructor(data?: Partial<ItemRecord>, databaseInstance?: CmsDbInstance) {
    super(itemsTable, data, databaseInstance)
  }

  getName(): string | undefined {
    return this.data?.name
  }
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`inspection--local-state`,children:`Inspection & Local State`}),`
`,c.jsx(n.h4,{id:`hasid`,children:c.jsx(n.code,{children:`hasId`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the local record snapshot exists and has a valid positive safe integer `,c.jsx(n.code,{children:`id`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, and subclass `,c.jsx(n.code,{children:`TFilled`}),` getters.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this is { getId(): number; getData(): TData } & TFilled & this`}),` — `,c.jsx(n.code,{children:`true`}),` if a valid persisted record ID is present.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const id: number = item.getId()
  const record = item.getData()
}
`})}),`
`,c.jsx(n.h4,{id:`getid`,children:c.jsx(n.code,{children:`getId`})}),`
`,c.jsx(n.p,{children:`Returns the current record identifier from the local snapshot.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Record identifier or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const id = item.getId()
`})}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsx(n.p,{children:`Returns a shallow cloned snapshot of the local entity record to isolate internal state from external top-level mutations.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TData | undefined`}),` — Shallow copy of the entity record, or `,c.jsx(n.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const snapshot = item.getData()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Updates the local snapshot by merging allowed partial fields (or storing them when empty), skipping `,c.jsx(n.code,{children:`undefined`}),` values, prototype pollution keys, and columns returned by `,c.jsx(n.code,{children:`getForbiddenColumns()`}),`. Also accumulates applied fields in `,c.jsx(n.code,{children:`changedData`}),` for subsequent partial `,c.jsx(n.code,{children:`update()`}),` calls.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — Optional partial or full record data.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({
  name: 'Updated Name',
  description: null
})
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Resets the local record snapshot (`,c.jsx(n.code,{children:`data`}),`), unsaved changes (`,c.jsx(n.code,{children:`changedData`}),`), and cached relation lists (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(n.h3,{id:`database-crud--persistence`,children:`Database CRUD & Persistence`}),`
`,c.jsx(n.h4,{id:`create`,children:c.jsx(n.code,{children:`create`})}),`
`,c.jsxs(n.p,{children:[`Creates a new record in the database from the local snapshot. First verifies the record does not already exist in the database (throwing `,c.jsx(n.code,{children:`this.errorGroup:create`}),` if it does), builds validated insert values via `,c.jsx(n.code,{children:`buildCreateValues(this.getData())`}),`, guards against empty payloads (`,c.jsx(n.code,{children:`!hasKeys(values)`}),`) before acquiring a DB connection, inserts via `,c.jsx(n.code,{children:`CmsDbQuery.insert()`}),`, stores the created record, and clears `,c.jsx(n.code,{children:`changedData`}),`. Throws `,c.jsx(n.code,{children:`this.errorGroup:create`}),` if the validated payload is empty or no row is returned.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance populated with the created database record.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = new CustomItem()
item.setData({ code: 'posts:read', name: 'Read Posts' })
await item.create()
`})}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Persists unsaved changes recorded via `,c.jsx(n.code,{children:`setData()`}),` to the database. Throws `,c.jsx(n.code,{children:`this.errorGroup:notFound`}),` if `,c.jsx(n.code,{children:`!hasId()`}),`, and returns immediately without touching the database if `,c.jsx(n.code,{children:`!hasChanges()`}),`. Builds validated partial update values from `,c.jsx(n.code,{children:`getChangedData()`}),`, guards against empty payloads (`,c.jsx(n.code,{children:`!hasKeys(values)`}),`) before acquiring a DB connection, executes `,c.jsx(n.code,{children:`CmsDbQuery.update()`}),`, stores the updated record, and clears `,c.jsx(n.code,{children:`changedData`}),`. Throws `,c.jsx(n.code,{children:`this.errorGroup:update`}),` if no row was updated or the validated payload is empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance refreshed with the updated database record.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({ name: 'Renamed' })
await item.update()
`})}),`
`,c.jsx(n.h4,{id:`save`,children:c.jsx(n.code,{children:`save`})}),`
`,c.jsxs(n.p,{children:[`Persists the current item by delegating to `,c.jsx(n.code,{children:`update()`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`, or to `,c.jsx(n.code,{children:`create()`}),` otherwise.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.save()
`})}),`
`,c.jsx(n.h4,{id:`delete`,children:c.jsx(n.code,{children:`delete`})}),`
`,c.jsxs(n.p,{children:[`Permanently deletes the record from the database via `,c.jsx(n.code,{children:`CmsDbQuery.delete()`}),`. Returns immediately without touching the database or wiping local drafts when `,c.jsx(n.code,{children:`!hasId()`}),`. Throws `,c.jsx(n.code,{children:`this.errorGroup:delete`}),` if no row was deleted; otherwise calls `,c.jsx(n.code,{children:`reset()`}),` and returns `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance (reset after successful deletion).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(n.h4,{id:`existsindatabase`,children:c.jsx(n.code,{children:`existsInDatabase`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the current record exists in the database via `,c.jsx(n.code,{children:`CmsDbQuery.has()`}),`. Returns `,c.jsx(n.code,{children:`false`}),` without querying when `,c.jsx(n.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the record exists in the database, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const exists = await item.existsInDatabase()
`})}),`
`,c.jsx(n.h4,{id:`load`,children:c.jsx(n.code,{children:`load`})}),`
`,c.jsxs(n.p,{children:[`Loads an entity record by positive integer `,c.jsx(n.code,{children:`id`}),` from the database via `,c.jsx(n.code,{children:`CmsDbQuery.findOne()`}),`, replacing `,c.jsx(n.code,{children:`data`}),`, clearing `,c.jsx(n.code,{children:`changedData`}),`, and resetting cached relation lists (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`). Throws `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` without querying or modifying local state when `,c.jsx(n.code,{children:`id`}),` is not a valid positive integer. On query error, existing `,c.jsx(n.code,{children:`data`}),`, `,c.jsx(n.code,{children:`changedData`}),`, and cached relations remain intact.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Positive integer record identifier.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.load(42)
`})}),`
`,c.jsx(n.h4,{id:`reload`,children:c.jsx(n.code,{children:`reload`})}),`
`,c.jsxs(n.p,{children:[`Reloads the current record from the database by delegating to `,c.jsx(n.code,{children:`load(this.getId())`}),`, discarding any unsaved local changes. Calls `,c.jsx(n.code,{children:`reset()`}),` when `,c.jsx(n.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.reload()
`})}),`
`,c.jsx(n.h3,{id:`serialization`,children:`Serialization`}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Returns a plain shallow-cloned object for JSON serialization (delegating to `,c.jsx(n.code,{children:`getData()`}),`). Subclasses may override this async method to attach related snapshots.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TData | undefined>`}),` — Record snapshot or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await item.toJSON()
`})}),`
`,c.jsx(n.h4,{id:`tojsonstring`,children:c.jsx(n.code,{children:`toJSONString`})}),`
`,c.jsxs(n.p,{children:[`Serializes the entity record to a JSON string using `,c.jsx(n.code,{children:`await this.toJSON()`}),`, defaulting to `,c.jsx(n.code,{children:`'{}'`}),` when the snapshot is empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — Serialized JSON string.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const serialized = await item.toJSONString()
`})}),`
`,c.jsx(n.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsx(n.h4,{id:`haschanges`,children:c.jsx(n.code,{children:`hasChanges`})}),`
`,c.jsxs(n.p,{children:[`Checks whether unsaved field changes recorded via `,c.jsx(n.code,{children:`setData()`}),` exist in `,c.jsx(n.code,{children:`this.changedData`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if there are unsaved changes.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasChanges()) {
  // Pending modifications exist
}
`})}),`
`,c.jsx(n.h4,{id:`hasdata`,children:c.jsx(n.code,{children:`hasData`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the local snapshot `,c.jsx(n.code,{children:`this.data`}),` exists and contains at least one own enumerable key. Available internally to subclasses as a type guard.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this is { getData(): TData } & TFilled & this`}),` — `,c.jsx(n.code,{children:`true`}),` if local data is non-empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.hasData()) {
  const snapshot = this.getData()
}
`})}),`
`,c.jsx(n.h4,{id:`getchangeddata`,children:c.jsx(n.code,{children:`getChangedData`})}),`
`,c.jsxs(n.p,{children:[`Returns a shallow cloned copy of unsaved fields stored in `,c.jsx(n.code,{children:`this.changedData`}),`, or `,c.jsx(n.code,{children:`undefined`}),` when clean.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TData> | undefined`}),` — Shallow copy of modified fields or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const diff = this.getChangedData()
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencolumns`,children:c.jsx(n.code,{children:`getForbiddenColumns`})}),`
`,c.jsxs(n.p,{children:[`Returns the active forbidden column list based on record state: `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`, otherwise `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Forbidden column names for the current record state.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const forbidden = this.getForbiddenColumns()
`})}),`
`,c.jsx(n.h4,{id:`getrelation`,children:c.jsx(n.code,{children:`getRelation`})}),`
`,c.jsxs(n.p,{children:[`Returns the lazily initialized `,c.jsx(n.code,{children:`CmsDbRelation`}),` helper bound to `,c.jsx(n.code,{children:`() => this.getId()`}),`, `,c.jsx(n.code,{children:`this.databaseInstance`}),`, and `,c.jsx(n.code,{children:`this.errorGroup`}),` for loading and caching related entity items through junction tables.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsDbRelation`}),` — Lazily initialized relation helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const relatedItems = await this.getRelation().getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(n.h4,{id:`getwhereid`,children:c.jsx(n.code,{children:`getWhereId`})}),`
`,c.jsxs(n.p,{children:[`Validates `,c.jsx(n.code,{children:`id`}),` via `,c.jsx(n.code,{children:`CmsVerification.isPositiveInteger(id)`}),` (throwing `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` if invalid) and builds a parameterized Drizzle equality predicate `,c.jsx(n.code,{children:`eq(this.getBaseTable().id, id)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number = this.getId() ?? 0`}),` — Target record identifier; defaults to the current item ID.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL`}),` — Parameterized Drizzle SQL equality predicate.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const condition = this.getWhereId()
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdbiddata`,children:`CmsDbIdData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Base CMS record shape containing the primary identifier.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`lifecycle--dirty-tracking-architecture`,children:`Lifecycle & Dirty-Tracking Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract`}),` separates trusted hydration from untrusted mutation:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hydration (`,c.jsx(n.code,{children:`constructor`}),` / `,c.jsx(n.code,{children:`load`}),`)`]}),`: Populates `,c.jsx(n.code,{children:`this.data`}),` directly as a clean snapshot (`,c.jsx(n.code,{children:`hasChanges() === false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Mutation (`,c.jsx(n.code,{children:`setData`}),`)`]}),`: Sanitizes incoming partial fields (`,c.jsx(n.code,{children:`filterAllowedData`}),`) against `,c.jsx(n.code,{children:`undefined`}),`, prototype keys, and state-dependent forbidden columns, updating both `,c.jsx(n.code,{children:`this.data`}),` and the `,c.jsx(n.code,{children:`this.changedData`}),` delta.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Persistence (`,c.jsx(n.code,{children:`save`}),` / `,c.jsx(n.code,{children:`create`}),` / `,c.jsx(n.code,{children:`update`}),`)`]}),`: Routes to `,c.jsx(n.code,{children:`create()`}),` (full validated snapshot) when `,c.jsx(n.code,{children:`!hasId()`}),` or `,c.jsx(n.code,{children:`update()`}),` (minimal validated `,c.jsx(n.code,{children:`changedData`}),` delta) when `,c.jsx(n.code,{children:`hasId()`}),`, clearing `,c.jsx(n.code,{children:`changedData`}),` only after PostgreSQL confirms the mutation.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};