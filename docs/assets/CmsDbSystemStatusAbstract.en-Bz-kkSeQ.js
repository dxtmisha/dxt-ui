import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbSystemStatusAbstract - System Status Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbsystemstatusabstract-class`,children:`CmsDbSystemStatusAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, ...>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(t.code,{children:`systemStatus`}),` accessors, type narrowing, synchronous chainable status setters (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`), and status payload validation for create and update operations.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Status Getter`}),` — exposes `,c.jsx(t.code,{children:`getSystemStatus()`}),` and narrows its return type to `,c.jsx(t.code,{children:`CmsSystemStatus`}),` inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronous Chainable Transitions`}),` — `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, and `,c.jsx(t.code,{children:`softDelete()`}),` update `,c.jsx(t.code,{children:`systemStatus`}),` locally via `,c.jsx(t.code,{children:`setData()`}),` without issuing implicit database queries, allowing batching multiple changes into a single `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),`, or `,c.jsx(t.code,{children:`create()`}),` call.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Zero-Allocation Status Guard (`,c.jsx(t.code,{children:`isSystemStatus`}),`)`]}),` — validates values in `,c.jsx(t.code,{children:`O(1)`}),` against a precomputed `,c.jsx(t.code,{children:`Set`}),` of `,c.jsx(t.code,{children:`CmsSystemStatus`}),` values (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, `,c.jsx(t.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Create & Update Validation`}),` — normalizes invalid `,c.jsx(t.code,{children:`systemStatus`}),` values to `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),` on `,c.jsx(t.code,{children:`create`}),` and omits invalid `,c.jsx(t.code,{children:`systemStatus`}),` values on `,c.jsx(t.code,{children:`update`}),` (preventing corrupted status writes and integrating cleanly with empty-update guards).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-getters--status-setters`,children:`Public Getters & Status Setters`}),`
`,c.jsx(t.h4,{id:`getsystemstatus`,children:c.jsx(t.code,{children:`getSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Returns the `,c.jsx(t.code,{children:`systemStatus`}),` of the entity record from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`CmsSystemStatus`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsSystemStatus | undefined`}),` — System status or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const status: CmsSystemStatus = item.getSystemStatus()
}
`})}),`
`,c.jsx(t.h4,{id:`activate`,children:c.jsx(t.code,{children:`activate`})}),`
`,c.jsxs(t.p,{children:[`Sets `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.active`}),` in the local snapshot via `,c.jsx(t.code,{children:`setData()`}),`. Call `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),`, or `,c.jsx(t.code,{children:`create()`}),` to persist the change to the database.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.activate().save()
`})}),`
`,c.jsx(t.h4,{id:`block`,children:c.jsx(t.code,{children:`block`})}),`
`,c.jsxs(t.p,{children:[`Sets `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.blocked`}),` in the local snapshot via `,c.jsx(t.code,{children:`setData()`}),`. Call `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),`, or `,c.jsx(t.code,{children:`create()`}),` to persist the change to the database.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.setData({ name: 'Suspended Account' }).block().save()
`})}),`
`,c.jsx(t.h4,{id:`softdelete`,children:c.jsx(t.code,{children:`softDelete`})}),`
`,c.jsxs(t.p,{children:[`Sets `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),` in the local snapshot via `,c.jsx(t.code,{children:`setData()`}),`. Call `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`update()`}),`, or `,c.jsx(t.code,{children:`create()`}),` to persist the change to the database.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.softDelete().update()
`})}),`
`,c.jsx(t.h3,{id:`protected-validation-hooks`,children:`Protected Validation Hooks`}),`
`,c.jsx(t.h4,{id:`issystemstatus`,children:c.jsx(t.code,{children:`isSystemStatus`})}),`
`,c.jsxs(t.p,{children:[`Checks whether an arbitrary value belongs to `,c.jsx(t.code,{children:`CmsSystemStatus`}),` (`,c.jsx(t.code,{children:`'active'`}),`, `,c.jsx(t.code,{children:`'blocked'`}),`, or `,c.jsx(t.code,{children:`'deleted'`}),`). Acts as a TypeScript type guard.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Value to validate.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(t.code,{children:`true`}),` if the value is a valid system status, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus is narrowed to CmsSystemStatus
}
`})}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` with a `,c.jsx(t.code,{children:`systemStatus`}),` validator that preserves valid `,c.jsx(t.code,{children:`CmsSystemStatus`}),` values and falls back to `,c.jsx(t.code,{children:`CmsSystemStatus.active`}),` when an invalid value is explicitly passed.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map for create payloads.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  name: 'New Record',
  systemStatus: 'invalid' as CmsSystemStatus
})
// values.systemStatus === CmsSystemStatus.active
`})}),`
`,c.jsx(t.h4,{id:`getupdatevalidators`,children:c.jsx(t.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getUpdateValidators()`}),` with a `,c.jsx(t.code,{children:`systemStatus`}),` validator that preserves valid `,c.jsx(t.code,{children:`CmsSystemStatus`}),` values and returns `,c.jsx(t.code,{children:`undefined`}),` (omitting the column) when an invalid value is passed.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map for update payloads.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildUpdateValues({
  systemStatus: 'invalid' as CmsSystemStatus
})
// values === {} (invalid status omitted, updatedAt not injected)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmssystemstatus`,children:`CmsSystemStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.active = 'active'`}),` — Active record status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.blocked = 'blocked'`}),` — Blocked record status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsSystemStatus.deleted = 'deleted'`}),` — Soft-deleted record status.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbitemdata`,children:`CmsDbItemData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Primary record identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: CmsSystemStatus`}),` — System record status.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: Date`}),` — Creation timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt: Date`}),` — Last update timestamp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding, `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, and CRUD methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`), and enum validation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};