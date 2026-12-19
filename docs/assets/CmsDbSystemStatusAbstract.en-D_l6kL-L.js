import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbSystemStatusAbstract - System Status Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbsystemstatusabstract-class`,children:`CmsDbSystemStatusAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, ...>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(n.code,{children:`systemStatus`}),` accessors, type narrowing, synchronous chainable status setters (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`), and status payload validation for create and update operations.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Status Getter`}),` — exposes `,c.jsx(n.code,{children:`getSystemStatus()`}),` and narrows its return type to `,c.jsx(n.code,{children:`CmsSystemStatus`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronous Chainable Transitions`}),` — `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, and `,c.jsx(n.code,{children:`softDelete()`}),` update `,c.jsx(n.code,{children:`systemStatus`}),` locally via `,c.jsx(n.code,{children:`setData()`}),` without issuing implicit database queries, allowing batching multiple changes into a single `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),`, or `,c.jsx(n.code,{children:`create()`}),` call.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Zero-Allocation Status Guard (`,c.jsx(n.code,{children:`isSystemStatus`}),`)`]}),` — validates values in `,c.jsx(n.code,{children:`O(1)`}),` against a precomputed `,c.jsx(n.code,{children:`Set`}),` of `,c.jsx(n.code,{children:`CmsSystemStatus`}),` values (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, `,c.jsx(n.code,{children:`'deleted'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Create & Update Validation`}),` — normalizes invalid `,c.jsx(n.code,{children:`systemStatus`}),` values to `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),` on `,c.jsx(n.code,{children:`create`}),` and omits invalid `,c.jsx(n.code,{children:`systemStatus`}),` values on `,c.jsx(n.code,{children:`update`}),` (preventing corrupted status writes and integrating cleanly with empty-update guards).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-getters--status-setters`,children:`Public Getters & Status Setters`}),`
`,c.jsx(n.h4,{id:`getsystemstatus`,children:c.jsx(n.code,{children:`getSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Returns the `,c.jsx(n.code,{children:`systemStatus`}),` of the entity record from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`CmsSystemStatus`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsSystemStatus | undefined`}),` — System status or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const status: CmsSystemStatus = item.getSystemStatus()
}
`})}),`
`,c.jsx(n.h4,{id:`activate`,children:c.jsx(n.code,{children:`activate`})}),`
`,c.jsxs(n.p,{children:[`Sets `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.active`}),` in the local snapshot via `,c.jsx(n.code,{children:`setData()`}),`. Call `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),`, or `,c.jsx(n.code,{children:`create()`}),` to persist the change to the database.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.activate().save()
`})}),`
`,c.jsx(n.h4,{id:`block`,children:c.jsx(n.code,{children:`block`})}),`
`,c.jsxs(n.p,{children:[`Sets `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.blocked`}),` in the local snapshot via `,c.jsx(n.code,{children:`setData()`}),`. Call `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),`, or `,c.jsx(n.code,{children:`create()`}),` to persist the change to the database.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.setData({ name: 'Suspended Account' }).block().save()
`})}),`
`,c.jsx(n.h4,{id:`softdelete`,children:c.jsx(n.code,{children:`softDelete`})}),`
`,c.jsxs(n.p,{children:[`Sets `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),` in the local snapshot via `,c.jsx(n.code,{children:`setData()`}),`. Call `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`update()`}),`, or `,c.jsx(n.code,{children:`create()`}),` to persist the change to the database.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current item instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.softDelete().update()
`})}),`
`,c.jsx(n.h3,{id:`protected-validation-hooks`,children:`Protected Validation Hooks`}),`
`,c.jsx(n.h4,{id:`issystemstatus`,children:c.jsx(n.code,{children:`isSystemStatus`})}),`
`,c.jsxs(n.p,{children:[`Checks whether an arbitrary value belongs to `,c.jsx(n.code,{children:`CmsSystemStatus`}),` (`,c.jsx(n.code,{children:`'active'`}),`, `,c.jsx(n.code,{children:`'blocked'`}),`, or `,c.jsx(n.code,{children:`'deleted'`}),`). Acts as a TypeScript type guard.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Value to validate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`value is CmsSystemStatus`}),` — `,c.jsx(n.code,{children:`true`}),` if the value is a valid system status, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (this.isSystemStatus(rawStatus)) {
  // rawStatus is narrowed to CmsSystemStatus
}
`})}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` with a `,c.jsx(n.code,{children:`systemStatus`}),` validator that preserves valid `,c.jsx(n.code,{children:`CmsSystemStatus`}),` values and falls back to `,c.jsx(n.code,{children:`CmsSystemStatus.active`}),` when an invalid value is explicitly passed.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map for create payloads.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  name: 'New Record',
  systemStatus: 'invalid' as CmsSystemStatus
})
// values.systemStatus === CmsSystemStatus.active
`})}),`
`,c.jsx(n.h4,{id:`getupdatevalidators`,children:c.jsx(n.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getUpdateValidators()`}),` with a `,c.jsx(n.code,{children:`systemStatus`}),` validator that preserves valid `,c.jsx(n.code,{children:`CmsSystemStatus`}),` values and returns `,c.jsx(n.code,{children:`undefined`}),` (omitting the column) when an invalid value is passed.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map for update payloads.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildUpdateValues({
  systemStatus: 'invalid' as CmsSystemStatus
})
// values === {} (invalid status omitted, updatedAt not injected)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmssystemstatus`,children:`CmsSystemStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.active = 'active'`}),` — Active record status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.blocked = 'blocked'`}),` — Blocked record status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsSystemStatus.deleted = 'deleted'`}),` — Soft-deleted record status.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbitemdata`,children:`CmsDbItemData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Primary record identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: CmsSystemStatus`}),` — System record status.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: Date`}),` — Creation timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt: Date`}),` — Last update timestamp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding, `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, and CRUD methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`), and enum validation.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};