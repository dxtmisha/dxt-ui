import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbCreatedOriginAbstract - Created Origin Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbcreatedoriginabstract-class`,children:`CmsDbCreatedOriginAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, ...>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(n.code,{children:`createdOrigin`}),` reading, system-origin verification (`,c.jsx(n.code,{children:`isSystem`}),`), conditional type narrowing via `,c.jsx(n.code,{children:`TFilled`}),`, cached resolution of the related `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` and its `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` snapshot, and payload normalization for create and update operations.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Origin Getter & System Guard`}),` — exposes `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, automatically narrowing its return type inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks to `,c.jsx(n.code,{children:`string | null`}),` for entities with a `,c.jsx(n.code,{children:`createdOrigin`}),` column (and `,c.jsx(n.code,{children:`undefined`}),` for tables without it), `,c.jsx(n.code,{children:`isSystem()`}),` to check whether a persisted entity (`,c.jsx(n.code,{children:`hasId()`}),`) has normalized origin code `,c.jsx(n.code,{children:`'system'`}),`, and mutation/deletion protection preventing updates or deletions on system records (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Instance-Scoped Related Origin Cache`}),` — lazily imports and caches the loaded `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` per instance (avoiding circular ESM initialization) and automatically invalidates or guards it against stale in-flight responses when `,c.jsx(n.code,{children:`createdOrigin`}),` changes, becomes empty/invalid, is missing in the database, or `,c.jsx(n.code,{children:`reset()`}),` is called.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Separate Item & Record Accessors`}),` — provides `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` to work with the full `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` class instance and `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` to retrieve a cloned `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Enriched Async JSON Serialization`}),` — overrides `,c.jsx(n.code,{children:`toJSON()`}),` to resolve `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` and attach `,c.jsx(n.code,{children:`createdOriginData`}),` to the serialized record snapshot when available.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Payload Normalization`}),` — registers `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` for `,c.jsx(n.code,{children:`createdOrigin`}),` in `,c.jsx(n.code,{children:`getCreateValidators()`}),`, normalizing whitespace-only or non-string values to `,c.jsx(n.code,{children:`null`}),` in both `,c.jsx(n.code,{children:`buildCreateValues()`}),` and `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`issystem`,children:c.jsx(n.code,{children:`isSystem`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the persisted entity was created by the system origin (`,c.jsx(n.code,{children:`this.hasId() && this.getCreatedOriginCode() === 'system'`}),`). Trims surrounding whitespace via `,c.jsx(n.code,{children:`getCreatedOriginCode()`}),` and returns `,c.jsx(n.code,{children:`false`}),` when `,c.jsx(n.code,{children:`!hasId()`}),` (for example, unsaved drafts) or when `,c.jsx(n.code,{children:`createdOrigin`}),` is empty, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, invalid, or any non-`,c.jsx(n.code,{children:`'system'`}),` code.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),` and the normalized creation origin code equals `,c.jsx(n.code,{children:`'system'`}),`, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.isSystem()) {
  // Prevent deletion of system-created records
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedorigin`,children:c.jsx(n.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Returns the creation origin code or `,c.jsx(n.code,{children:`null`}),` from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`string | null`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Creation origin code, `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const originCode: string | null = item.getCreatedOrigin()
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedorigindata`,children:c.jsx(n.code,{children:`getCreatedOriginData`})}),`
`,c.jsxs(n.p,{children:[`Loads (or reads from cache) and returns a shallow-cloned `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` record snapshot for the entity's `,c.jsx(n.code,{children:`createdOrigin`}),` code, or `,c.jsx(n.code,{children:`undefined`}),` when unset, invalid, or not found in the database.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOrigin | undefined>`}),` — Cloned created origin record snapshot or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originData = await item.getCreatedOriginData()
if (originData) {
  console.log(originData.name)
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatedoriginitem`,children:c.jsx(n.code,{children:`getCreatedOriginItem`})}),`
`,c.jsxs(n.p,{children:[`Loads (or returns from cache) the related `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` instance matching this entity's normalized `,c.jsx(n.code,{children:`createdOrigin`}),` code. Returns `,c.jsx(n.code,{children:`undefined`}),` without querying the database when the code is missing, blank, or contains whitespace, and clears the cache if the record does not exist.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsCreatedOriginItem | undefined>`}),` — Cached or newly loaded `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` instance, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originItem = await item.getCreatedOriginItem()
if (originItem?.hasId()) {
  console.log(originItem.getCode(), originItem.getName())
}
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Delegates to `,c.jsx(n.code,{children:`super.setData(data)`}),` unless the entity is a persisted system record (`,c.jsx(n.code,{children:`isSystem()`}),`), in which case mutations are ignored to preserve system-record integrity.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<TData>`}),` — Optional partial or full record data.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.setData({ createdOrigin: 'admin' })
`})}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Persists unsaved changes via `,c.jsx(n.code,{children:`super.update()`}),`, throwing `,c.jsx(n.code,{children:`this.errorGroup:update`}),` immediately before touching the database if the entity is a persisted system record (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.update()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Clears the cached `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` instance and delegates to `,c.jsx(n.code,{children:`super.reset()`}),` to reset the local record snapshot and unsaved changes.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.reset()
`})}),`
`,c.jsx(n.h4,{id:`delete`,children:c.jsx(n.code,{children:`delete`})}),`
`,c.jsxs(n.p,{children:[`Permanently deletes the entity record via `,c.jsx(n.code,{children:`super.delete()`}),`, throwing `,c.jsx(n.code,{children:`this.errorGroup:delete`}),` immediately before touching the database if the entity is a persisted system record (`,c.jsx(n.code,{children:`isSystem()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.delete()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Returns a shallow-cloned record snapshot including the resolved `,c.jsx(n.code,{children:`createdOriginData`}),` (`,c.jsx(n.code,{children:`CmsCreatedOrigin`}),`) property when the related origin exists, or `,c.jsx(n.code,{children:`undefined`}),` when the local snapshot is empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsDbCreatedOriginJson<TData> | undefined>`}),` — Record snapshot with optional `,c.jsx(n.code,{children:`createdOriginData`}),` or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await item.toJSON()
// { ...record, createdOriginData?: CmsCreatedOrigin }
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`getcreatedorigincode`,children:c.jsx(n.code,{children:`getCreatedOriginCode`})}),`
`,c.jsxs(n.p,{children:[`Normalizes the current `,c.jsx(n.code,{children:`createdOrigin`}),` value via `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(..., false)`}),` without throwing, returning `,c.jsx(n.code,{children:`undefined`}),` when the value is empty, blank, non-string, or contains whitespace.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Normalized creation origin code or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected hasValidOriginCode(): boolean {
  return this.getCreatedOriginCode() !== undefined
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` with `,c.jsx(n.code,{children:`createdOrigin`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),`). Because `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` inherits from `,c.jsx(n.code,{children:`getCreateValidators()`}),`, `,c.jsx(n.code,{children:`createdOrigin`}),` is automatically normalized in both create and update payloads.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map including `,c.jsx(n.code,{children:`createdOrigin`}),` normalization.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  createdOrigin: '  admin  '
})
// values.createdOrigin === 'admin'
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — Required primary identifier column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — Required system record status column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — Optional creation timestamp column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — Optional last update timestamp column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: PgColumn`}),` — Optional creation origin code column.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcreatedorigindata`,children:`CmsDbCreatedOriginData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsDbItemData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string | null`}),` — Optional creation origin code or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcreatedoriginjson`,children:`CmsDbCreatedOriginJson`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`TData`}),` (defaulting to `,c.jsx(n.code,{children:`CmsDbCreatedOriginData`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOriginData?: CmsCreatedOrigin`}),` — Optional resolved created origin record snapshot.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, lazy `,c.jsx(n.code,{children:`CmsDbRelation`}),`, and CRUD methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`), and enum validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`isSystem()`}),` guard, system-record `,c.jsx(n.code,{children:`setData()`}),`/`,c.jsx(n.code,{children:`update()`}),`/`,c.jsx(n.code,{children:`delete()`}),` protection, `,c.jsx(n.code,{children:`createdOrigin`}),` getter, cached `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` lookup, enriched async `,c.jsx(n.code,{children:`toJSON()`}),`, and payload normalization.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};