import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbItemAbstract - Entity Record Wrapper (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbitemabstract-class`,children:`CmsDbItemAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbItemAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Entity Item Wrapper`}),` extending `,c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It manages a local entity record snapshot (`,c.jsx(t.code,{children:`data`}),`), tracks unsaved partial field modifications (`,c.jsx(t.code,{children:`changedData`}),`), enforces forbidden column and prototype-pollution guards during `,c.jsx(t.code,{children:`setData()`}),`, provides type-narrowing predicates (`,c.jsx(t.code,{children:`hasId()`}),`), and implements full CRUD persistence (`,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`save`}),`, `,c.jsx(t.code,{children:`delete`}),`, `,c.jsx(t.code,{children:`load`}),`, `,c.jsx(t.code,{children:`reload`}),`, `,c.jsx(t.code,{children:`existsInDatabase`}),`) over `,c.jsx(t.code,{children:`CmsDbQuery`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Clear Trust Boundary`}),` — `,c.jsx(t.code,{children:`constructor(table, data, databaseInstance)`}),` treats initial `,c.jsx(t.code,{children:`data`}),` as a trusted database snapshot (shallow-cloning non-empty objects directly without marking changes), whereas `,c.jsx(t.code,{children:`setData()`}),` filters out `,c.jsx(t.code,{children:`undefined`}),`, prototype keys (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`), and forbidden columns for the current record state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dirty Tracking for Minimal Updates`}),` — `,c.jsx(t.code,{children:`setData()`}),` accumulates modified fields in `,c.jsx(t.code,{children:`changedData`}),`, so `,c.jsx(t.code,{children:`update()`}),` throws `,c.jsx(t.code,{children:`errorGroup:notFound`}),` when there is no valid ID, skips database access when there are no unsaved changes, and sends only changed columns through `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Type-Safe Narrowing (`,c.jsx(t.code,{children:`TFilled`}),`)`]}),` — `,c.jsx(t.code,{children:`hasId()`}),` narrows the instance type to `,c.jsx(t.code,{children:`{ getId(): number; getData(): TData } & TFilled & this`}),`, allowing subclasses (such as `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` and `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`) to expose non-`,c.jsx(t.code,{children:`undefined`}),` getter return types inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` blocks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Atomic Local State Integrity`}),` — local `,c.jsx(t.code,{children:`data`}),` and `,c.jsx(t.code,{children:`changedData`}),` are updated or cleared only after a database operation succeeds; failed queries preserve the current snapshot and pending changes for recovery.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe JSON Serialization`}),` — implements `,c.jsx(t.code,{children:`toJSON()`}),` (returning shallow-cloned data or `,c.jsx(t.code,{children:`undefined`}),`) and `,c.jsx(t.code,{children:`toJSONString()`}),` (always returning a valid JSON string, defaulting to `,c.jsx(t.code,{children:`'{}'`}),` when empty).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — routes operational failures (`,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`delete`}),`, `,c.jsx(t.code,{children:`notFound`}),`) through `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(t.code,{children:`this.errorGroup`}),` and validates ID predicates via `,c.jsx(t.code,{children:`CmsVerification.isPositiveInteger()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties--constructor`,children:`Properties & Constructor`}),`
`,c.jsx(t.h3,{id:`protected-properties`,children:`Protected Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected data?: TData`}),` — Local entity record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected changedData?: Partial<TData>`}),` — Unsaved field changes recorded via `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected relation?: CmsDbRelation`}),` — Lazily initialized relation loader and cache helper.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h4,{id:`new-cmsdbitemabstract`,children:c.jsx(t.code,{children:`new CmsDbItemAbstract`})}),`
`,c.jsxs(t.p,{children:[`Initializes an entity item wrapper with its table schema, optional trusted record snapshot, and optional `,c.jsx(t.code,{children:`CmsDbInstance`}),`. Non-object, array, or empty `,c.jsx(t.code,{children:`{}`}),` inputs are ignored safely.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Drizzle PostgreSQL table schema (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — Optional trusted partial or full record snapshot (e.g., loaded from the database).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Entity item wrapper instance (invoked via `,c.jsx(t.code,{children:`super(...)`}),` in subclasses).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbItemAbstract, type CmsDbInstance, type CmsDbIdData } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`inspection--local-state`,children:`Inspection & Local State`}),`
`,c.jsx(t.h4,{id:`hasid`,children:c.jsx(t.code,{children:`hasId`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the local record snapshot exists and has a valid positive safe integer `,c.jsx(t.code,{children:`id`}),`. Acts as a TypeScript type guard narrowing `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, and subclass `,c.jsx(t.code,{children:`TFilled`}),` getters.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this is { getId(): number; getData(): TData } & TFilled & this`}),` — `,c.jsx(t.code,{children:`true`}),` if a valid persisted record ID is present.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const id: number = item.getId()
  const record = item.getData()
}
`})}),`
`,c.jsx(t.h4,{id:`getid`,children:c.jsx(t.code,{children:`getId`})}),`
`,c.jsx(t.p,{children:`Returns the current record identifier from the local snapshot.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — Record identifier or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const id = item.getId()
`})}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsx(t.p,{children:`Returns a shallow cloned snapshot of the local entity record to isolate internal state from external top-level mutations.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TData | undefined`}),` — Shallow copy of the entity record, or `,c.jsx(t.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const snapshot = item.getData()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Updates the local snapshot by merging allowed partial fields (or storing them when empty), skipping `,c.jsx(t.code,{children:`undefined`}),` values, prototype pollution keys, and columns returned by `,c.jsx(t.code,{children:`getForbiddenColumns()`}),`. Also accumulates applied fields in `,c.jsx(t.code,{children:`changedData`}),` for subsequent partial `,c.jsx(t.code,{children:`update()`}),` calls.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — Optional partial or full record data.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({
  name: 'Updated Name',
  description: null
})
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Resets the local record snapshot (`,c.jsx(t.code,{children:`data`}),`), unsaved changes (`,c.jsx(t.code,{children:`changedData`}),`), and cached relation lists (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(t.h3,{id:`database-crud--persistence`,children:`Database CRUD & Persistence`}),`
`,c.jsx(t.h4,{id:`create`,children:c.jsx(t.code,{children:`create`})}),`
`,c.jsxs(t.p,{children:[`Creates a new record in the database from the local snapshot. First verifies the record does not already exist in the database (throwing `,c.jsx(t.code,{children:`this.errorGroup:create`}),` if it does), builds validated insert values via `,c.jsx(t.code,{children:`buildCreateValues(this.getData())`}),`, guards against empty payloads (`,c.jsx(t.code,{children:`!hasKeys(values)`}),`) before acquiring a DB connection, inserts via `,c.jsx(t.code,{children:`CmsDbQuery.insert()`}),`, stores the created record, and clears `,c.jsx(t.code,{children:`changedData`}),`. Throws `,c.jsx(t.code,{children:`this.errorGroup:create`}),` if the validated payload is empty or no row is returned.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance populated with the created database record.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = new CustomItem()
item.setData({ code: 'posts:read', name: 'Read Posts' })
await item.create()
`})}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Persists unsaved changes recorded via `,c.jsx(t.code,{children:`setData()`}),` to the database. Throws `,c.jsx(t.code,{children:`this.errorGroup:notFound`}),` if `,c.jsx(t.code,{children:`!hasId()`}),`, and returns immediately without touching the database if `,c.jsx(t.code,{children:`!hasChanges()`}),`. Builds validated partial update values from `,c.jsx(t.code,{children:`getChangedData()`}),`, guards against empty payloads (`,c.jsx(t.code,{children:`!hasKeys(values)`}),`) before acquiring a DB connection, executes `,c.jsx(t.code,{children:`CmsDbQuery.update()`}),`, stores the updated record, and clears `,c.jsx(t.code,{children:`changedData`}),`. Throws `,c.jsx(t.code,{children:`this.errorGroup:update`}),` if no row was updated or the validated payload is empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance refreshed with the updated database record.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({ name: 'Renamed' })
await item.update()
`})}),`
`,c.jsx(t.h4,{id:`save`,children:c.jsx(t.code,{children:`save`})}),`
`,c.jsxs(t.p,{children:[`Persists the current item by delegating to `,c.jsx(t.code,{children:`update()`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`, or to `,c.jsx(t.code,{children:`create()`}),` otherwise.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.save()
`})}),`
`,c.jsx(t.h4,{id:`delete`,children:c.jsx(t.code,{children:`delete`})}),`
`,c.jsxs(t.p,{children:[`Permanently deletes the record from the database via `,c.jsx(t.code,{children:`CmsDbQuery.delete()`}),`. Returns immediately without touching the database or wiping local drafts when `,c.jsx(t.code,{children:`!hasId()`}),`. Throws `,c.jsx(t.code,{children:`this.errorGroup:delete`}),` if no row was deleted; otherwise calls `,c.jsx(t.code,{children:`reset()`}),` and returns `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance (reset after successful deletion).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(t.h4,{id:`existsindatabase`,children:c.jsx(t.code,{children:`existsInDatabase`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the current record exists in the database via `,c.jsx(t.code,{children:`CmsDbQuery.has()`}),`. Returns `,c.jsx(t.code,{children:`false`}),` without querying when `,c.jsx(t.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the record exists in the database, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const exists = await item.existsInDatabase()
`})}),`
`,c.jsx(t.h4,{id:`load`,children:c.jsx(t.code,{children:`load`})}),`
`,c.jsxs(t.p,{children:[`Loads an entity record by positive integer `,c.jsx(t.code,{children:`id`}),` from the database via `,c.jsx(t.code,{children:`CmsDbQuery.findOne()`}),`, replacing `,c.jsx(t.code,{children:`data`}),`, clearing `,c.jsx(t.code,{children:`changedData`}),`, and resetting cached relation lists (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`). Throws `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` without querying or modifying local state when `,c.jsx(t.code,{children:`id`}),` is not a valid positive integer. On query error, existing `,c.jsx(t.code,{children:`data`}),`, `,c.jsx(t.code,{children:`changedData`}),`, and cached relations remain intact.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Positive integer record identifier.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.load(42)
`})}),`
`,c.jsx(t.h4,{id:`reload`,children:c.jsx(t.code,{children:`reload`})}),`
`,c.jsxs(t.p,{children:[`Reloads the current record from the database by delegating to `,c.jsx(t.code,{children:`load(this.getId())`}),`, discarding any unsaved local changes. Calls `,c.jsx(t.code,{children:`reset()`}),` when `,c.jsx(t.code,{children:`!hasId()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.reload()
`})}),`
`,c.jsx(t.h3,{id:`serialization`,children:`Serialization`}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Returns a plain shallow-cloned object for JSON serialization (delegating to `,c.jsx(t.code,{children:`getData()`}),`). Subclasses may override this async method to attach related snapshots.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TData | undefined>`}),` — Record snapshot or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await item.toJSON()
`})}),`
`,c.jsx(t.h4,{id:`tojsonstring`,children:c.jsx(t.code,{children:`toJSONString`})}),`
`,c.jsxs(t.p,{children:[`Serializes the entity record to a JSON string using `,c.jsx(t.code,{children:`await this.toJSON()`}),`, defaulting to `,c.jsx(t.code,{children:`'{}'`}),` when the snapshot is empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — Serialized JSON string.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const serialized = await item.toJSONString()
`})}),`
`,c.jsx(t.h3,{id:`protected-helpers`,children:`Protected Helpers`}),`
`,c.jsx(t.h4,{id:`haschanges`,children:c.jsx(t.code,{children:`hasChanges`})}),`
`,c.jsxs(t.p,{children:[`Checks whether unsaved field changes recorded via `,c.jsx(t.code,{children:`setData()`}),` exist in `,c.jsx(t.code,{children:`this.changedData`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if there are unsaved changes.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasChanges()) {
  // Pending modifications exist
}
`})}),`
`,c.jsx(t.h4,{id:`hasdata`,children:c.jsx(t.code,{children:`hasData`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the local snapshot `,c.jsx(t.code,{children:`this.data`}),` exists and contains at least one own enumerable key. Available internally to subclasses as a type guard.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this is { getData(): TData } & TFilled & this`}),` — `,c.jsx(t.code,{children:`true`}),` if local data is non-empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.hasData()) {
  const snapshot = this.getData()
}
`})}),`
`,c.jsx(t.h4,{id:`getchangeddata`,children:c.jsx(t.code,{children:`getChangedData`})}),`
`,c.jsxs(t.p,{children:[`Returns a shallow cloned copy of unsaved fields stored in `,c.jsx(t.code,{children:`this.changedData`}),`, or `,c.jsx(t.code,{children:`undefined`}),` when clean.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TData> | undefined`}),` — Shallow copy of modified fields or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const diff = this.getChangedData()
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencolumns`,children:c.jsx(t.code,{children:`getForbiddenColumns`})}),`
`,c.jsxs(t.p,{children:[`Returns the active forbidden column list based on record state: `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`, otherwise `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Forbidden column names for the current record state.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const forbidden = this.getForbiddenColumns()
`})}),`
`,c.jsx(t.h4,{id:`getrelation`,children:c.jsx(t.code,{children:`getRelation`})}),`
`,c.jsxs(t.p,{children:[`Returns the lazily initialized `,c.jsx(t.code,{children:`CmsDbRelation`}),` helper bound to `,c.jsx(t.code,{children:`() => this.getId()`}),`, `,c.jsx(t.code,{children:`this.databaseInstance`}),`, and `,c.jsx(t.code,{children:`this.errorGroup`}),` for loading and caching related entity items through junction tables.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsDbRelation`}),` — Lazily initialized relation helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const relatedItems = await this.getRelation().getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(t.h4,{id:`getwhereid`,children:c.jsx(t.code,{children:`getWhereId`})}),`
`,c.jsxs(t.p,{children:[`Validates `,c.jsx(t.code,{children:`id`}),` via `,c.jsx(t.code,{children:`CmsVerification.isPositiveInteger(id)`}),` (throwing `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` if invalid) and builds a parameterized Drizzle equality predicate `,c.jsx(t.code,{children:`eq(this.getBaseTable().id, id)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number = this.getId() ?? 0`}),` — Target record identifier; defaults to the current item ID.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL`}),` — Parameterized Drizzle SQL equality predicate.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const condition = this.getWhereId()
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsdbiddata`,children:`CmsDbIdData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Base CMS record shape containing the primary identifier.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`lifecycle--dirty-tracking-architecture`,children:`Lifecycle & Dirty-Tracking Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract`}),` separates trusted hydration from untrusted mutation:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hydration (`,c.jsx(t.code,{children:`constructor`}),` / `,c.jsx(t.code,{children:`load`}),`)`]}),`: Populates `,c.jsx(t.code,{children:`this.data`}),` directly as a clean snapshot (`,c.jsx(t.code,{children:`hasChanges() === false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Mutation (`,c.jsx(t.code,{children:`setData`}),`)`]}),`: Sanitizes incoming partial fields (`,c.jsx(t.code,{children:`filterAllowedData`}),`) against `,c.jsx(t.code,{children:`undefined`}),`, prototype keys, and state-dependent forbidden columns, updating both `,c.jsx(t.code,{children:`this.data`}),` and the `,c.jsx(t.code,{children:`this.changedData`}),` delta.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Persistence (`,c.jsx(t.code,{children:`save`}),` / `,c.jsx(t.code,{children:`create`}),` / `,c.jsx(t.code,{children:`update`}),`)`]}),`: Routes to `,c.jsx(t.code,{children:`create()`}),` (full validated snapshot) when `,c.jsx(t.code,{children:`!hasId()`}),` or `,c.jsx(t.code,{children:`update()`}),` (minimal validated `,c.jsx(t.code,{children:`changedData`}),` delta) when `,c.jsx(t.code,{children:`hasId()`}),`, clearing `,c.jsx(t.code,{children:`changedData`}),` only after PostgreSQL confirms the mutation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};