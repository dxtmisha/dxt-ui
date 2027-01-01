import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbCreatedOriginAbstract - Created Origin Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbcreatedoriginabstract-class`,children:`CmsDbCreatedOriginAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, ...>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(t.code,{children:`createdOrigin`}),` reading, system-origin verification (`,c.jsx(t.code,{children:`isSystem`}),`), conditional type narrowing via `,c.jsx(t.code,{children:`TFilled`}),`, cached resolution of the related `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` and its `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` snapshot, and payload normalization for create and update operations.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Origin Getter & System Guard`}),` — exposes `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, automatically narrowing its return type inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks to `,c.jsx(t.code,{children:`string | null`}),` for entities with a `,c.jsx(t.code,{children:`createdOrigin`}),` column (and `,c.jsx(t.code,{children:`undefined`}),` for tables without it), `,c.jsx(t.code,{children:`isSystem()`}),` to check whether a persisted entity (`,c.jsx(t.code,{children:`hasId()`}),`) has normalized origin code `,c.jsx(t.code,{children:`'system'`}),`, and mutation/deletion protection preventing updates or deletions on system records (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Instance-Scoped Related Origin Cache`}),` — lazily imports and caches the loaded `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` per instance (avoiding circular ESM initialization) and automatically invalidates or guards it against stale in-flight responses when `,c.jsx(t.code,{children:`createdOrigin`}),` changes, becomes empty/invalid, is missing in the database, or `,c.jsx(t.code,{children:`reset()`}),` is called.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Separate Item & Record Accessors`}),` — provides `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` to work with the full `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` class instance and `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` to retrieve a cloned `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Enriched Async JSON Serialization`}),` — overrides `,c.jsx(t.code,{children:`toJSON()`}),` to resolve `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` and attach `,c.jsx(t.code,{children:`createdOriginData`}),` to the serialized record snapshot when available.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Payload Normalization`}),` — registers `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` for `,c.jsx(t.code,{children:`createdOrigin`}),` in `,c.jsx(t.code,{children:`getCreateValidators()`}),`, normalizing whitespace-only or non-string values to `,c.jsx(t.code,{children:`null`}),` in both `,c.jsx(t.code,{children:`buildCreateValues()`}),` and `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`issystem`,children:c.jsx(t.code,{children:`isSystem`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the persisted entity was created by the system origin (`,c.jsx(t.code,{children:`this.hasId() && this.getCreatedOriginCode() === 'system'`}),`). Trims surrounding whitespace via `,c.jsx(t.code,{children:`getCreatedOriginCode()`}),` and returns `,c.jsx(t.code,{children:`false`}),` when `,c.jsx(t.code,{children:`!hasId()`}),` (for example, unsaved drafts) or when `,c.jsx(t.code,{children:`createdOrigin`}),` is empty, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, invalid, or any non-`,c.jsx(t.code,{children:`'system'`}),` code.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),` and the normalized creation origin code equals `,c.jsx(t.code,{children:`'system'`}),`, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.isSystem()) {
  // Prevent deletion of system-created records
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedorigin`,children:c.jsx(t.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Returns the creation origin code or `,c.jsx(t.code,{children:`null`}),` from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`string | null`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — Creation origin code, `,c.jsx(t.code,{children:`null`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const originCode: string | null = item.getCreatedOrigin()
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedorigindata`,children:c.jsx(t.code,{children:`getCreatedOriginData`})}),`
`,c.jsxs(t.p,{children:[`Loads (or reads from cache) and returns a shallow-cloned `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` record snapshot for the entity's `,c.jsx(t.code,{children:`createdOrigin`}),` code, or `,c.jsx(t.code,{children:`undefined`}),` when unset, invalid, or not found in the database.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOrigin | undefined>`}),` — Cloned created origin record snapshot or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originData = await item.getCreatedOriginData()
if (originData) {
  console.log(originData.name)
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatedoriginitem`,children:c.jsx(t.code,{children:`getCreatedOriginItem`})}),`
`,c.jsxs(t.p,{children:[`Loads (or returns from cache) the related `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` instance matching this entity's normalized `,c.jsx(t.code,{children:`createdOrigin`}),` code. Returns `,c.jsx(t.code,{children:`undefined`}),` without querying the database when the code is missing, blank, or contains whitespace, and clears the cache if the record does not exist.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsCreatedOriginItem | undefined>`}),` — Cached or newly loaded `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` instance, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originItem = await item.getCreatedOriginItem()
if (originItem?.hasId()) {
  console.log(originItem.getCode(), originItem.getName())
}
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Delegates to `,c.jsx(t.code,{children:`super.setData(data)`}),` unless the entity is a persisted system record (`,c.jsx(t.code,{children:`isSystem()`}),`), in which case mutations are ignored to preserve system-record integrity.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<TData>`}),` — Optional partial or full record data.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.setData({ createdOrigin: 'admin' })
`})}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Persists unsaved changes via `,c.jsx(t.code,{children:`super.update()`}),`, throwing `,c.jsx(t.code,{children:`this.errorGroup:update`}),` immediately before touching the database if the entity is a persisted system record (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.update()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Clears the cached `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` instance and delegates to `,c.jsx(t.code,{children:`super.reset()`}),` to reset the local record snapshot and unsaved changes.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(t.h4,{id:`delete`,children:c.jsx(t.code,{children:`delete`})}),`
`,c.jsxs(t.p,{children:[`Permanently deletes the entity record via `,c.jsx(t.code,{children:`super.delete()`}),`, throwing `,c.jsx(t.code,{children:`this.errorGroup:delete`}),` immediately before touching the database if the entity is a persisted system record (`,c.jsx(t.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Returns a shallow-cloned record snapshot including the resolved `,c.jsx(t.code,{children:`createdOriginData`}),` (`,c.jsx(t.code,{children:`CmsCreatedOrigin`}),`) property when the related origin exists, or `,c.jsx(t.code,{children:`undefined`}),` when the local snapshot is empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsDbCreatedOriginJson<TData> | undefined>`}),` — Record snapshot with optional `,c.jsx(t.code,{children:`createdOriginData`}),` or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await item.toJSON()
// { ...record, createdOriginData?: CmsCreatedOrigin }
`})}),`
`,c.jsx(t.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(t.h4,{id:`getcreatedorigincode`,children:c.jsx(t.code,{children:`getCreatedOriginCode`})}),`
`,c.jsxs(t.p,{children:[`Normalizes the current `,c.jsx(t.code,{children:`createdOrigin`}),` value via `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(..., false)`}),` without throwing, returning `,c.jsx(t.code,{children:`undefined`}),` when the value is empty, blank, non-string, or contains whitespace.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Normalized creation origin code or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected hasValidOriginCode(): boolean {
  return this.getCreatedOriginCode() !== undefined
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` with `,c.jsx(t.code,{children:`createdOrigin`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),`). Because `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` inherits from `,c.jsx(t.code,{children:`getCreateValidators()`}),`, `,c.jsx(t.code,{children:`createdOrigin`}),` is automatically normalized in both create and update payloads.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map including `,c.jsx(t.code,{children:`createdOrigin`}),` normalization.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  createdOrigin: '  admin  '
})
// values.createdOrigin === 'admin'
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: PgColumn`}),` — Optional creation origin code column.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcreatedorigindata`,children:`CmsDbCreatedOriginData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsDbItemData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string | null`}),` — Optional creation origin code or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcreatedoriginjson`,children:`CmsDbCreatedOriginJson`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`TData`}),` (defaulting to `,c.jsx(t.code,{children:`CmsDbCreatedOriginData`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` — Optional resolved created origin record snapshot.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, lazy `,c.jsx(t.code,{children:`CmsDbRelation`}),`, and CRUD methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`), and enum validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`isSystem()`}),` guard, system-record `,c.jsx(t.code,{children:`setData()`}),`/`,c.jsx(t.code,{children:`update()`}),`/`,c.jsx(t.code,{children:`delete()`}),` protection, `,c.jsx(t.code,{children:`createdOrigin`}),` getter, cached `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` lookup, enriched async `,c.jsx(t.code,{children:`toJSON()`}),`, and payload normalization.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};