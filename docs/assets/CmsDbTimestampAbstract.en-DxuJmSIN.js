import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbTimestampAbstract - Timestamp Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbtimestampabstract-class`,children:`CmsDbTimestampAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, ...>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` timestamp getters, type narrowing, forbidden-column protection, and automatic payload population during record creation and updates.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Timestamp Getters`}),` — exposes `,c.jsx(t.code,{children:`getCreatedAt()`}),` and `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, automatically narrowing both to `,c.jsx(t.code,{children:`Date`}),` inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Anti-Spoofing Protection`}),` — appends `,c.jsx(t.code,{children:`'createdAt'`}),` and `,c.jsx(t.code,{children:`'updatedAt'`}),` to `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),` (inherited by `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`), preventing client payloads or `,c.jsx(t.code,{children:`setData()`}),` from manually overwriting audit timestamps.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Synchronized Creation Timestamps`}),` — `,c.jsx(t.code,{children:`processCreateValues()`}),` captures a single `,c.jsx(t.code,{children:`currentDate`}),` instance so `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` match down to the millisecond on record creation, skipping timestamp injection when the payload is empty (`,c.jsx(t.code,{children:`!hasKeys(processedValues)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Empty-Update Safe Refresh`}),` — `,c.jsx(t.code,{children:`processUpdateValues()`}),` injects `,c.jsx(t.code,{children:`updatedAt`}),` only when at least one valid column exists in the update payload (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`), preventing spurious `,c.jsx(t.code,{children:`UPDATE`}),` queries on empty or validator-rejected updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Schema-Aware Population`}),` — uses `,c.jsx(t.code,{children:`this.hasColumn('createdAt')`}),` and `,c.jsx(t.code,{children:`this.hasColumn('updatedAt')`}),` so tables defining only one (or neither) timestamp column work seamlessly.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-getters`,children:`Public Getters`}),`
`,c.jsx(t.h4,{id:`getcreatedat`,children:c.jsx(t.code,{children:`getCreatedAt`})}),`
`,c.jsxs(t.p,{children:[`Returns the record creation timestamp from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`Date`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Date | undefined`}),` — Creation timestamp or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const createdAt: Date = item.getCreatedAt()
}
`})}),`
`,c.jsx(t.h4,{id:`getupdatedat`,children:c.jsx(t.code,{children:`getUpdatedAt`})}),`
`,c.jsxs(t.p,{children:[`Returns the record last update timestamp from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`Date`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Date | undefined`}),` — Last update timestamp or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const updatedAt: Date = item.getUpdatedAt()
}
`})}),`
`,c.jsx(t.h3,{id:`protected-timestamp--pipeline-hooks`,children:`Protected Timestamp & Pipeline Hooks`}),`
`,c.jsx(t.h4,{id:`getcreatedatvalue`,children:c.jsx(t.code,{children:`getCreatedAtValue`})}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`{ createdAt: date }`}),` if the bound table defines a `,c.jsx(t.code,{children:`createdAt`}),` column (`,c.jsx(t.code,{children:`this.hasColumn('createdAt')`}),`), otherwise returns `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: Date = new Date()`}),` — Target creation timestamp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Partial payload containing `,c.jsx(t.code,{children:`createdAt`}),` or an empty object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const createdAtPatch = this.getCreatedAtValue(new Date())
`})}),`
`,c.jsx(t.h4,{id:`getupdatedatvalue`,children:c.jsx(t.code,{children:`getUpdatedAtValue`})}),`
`,c.jsxs(t.p,{children:[`Returns `,c.jsx(t.code,{children:`{ updatedAt: date }`}),` if the bound table defines an `,c.jsx(t.code,{children:`updatedAt`}),` column (`,c.jsx(t.code,{children:`this.hasColumn('updatedAt')`}),`), otherwise returns `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: Date = new Date()`}),` — Target update timestamp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Partial payload containing `,c.jsx(t.code,{children:`updatedAt`}),` or an empty object.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const updatedAtPatch = this.getUpdatedAtValue(new Date())
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(t.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getForbiddenCreateColumns()`}),` with `,c.jsx(t.code,{children:`'createdAt'`}),` and `,c.jsx(t.code,{children:`'updatedAt'`}),`. Because `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),` inherits from `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),` by default, both columns are protected during create, update, and `,c.jsx(t.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Forbidden column names (`,c.jsx(t.code,{children:`['id', 'createdAt', 'updatedAt']`}),` by default).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdOrigin'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`processcreatevalues`,children:c.jsx(t.code,{children:`processCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Post-processes validated insert values by merging `,c.jsx(t.code,{children:`super.processCreateValues(values)`}),` with `,c.jsx(t.code,{children:`getCreatedAtValue(currentDate)`}),` and `,c.jsx(t.code,{children:`getUpdatedAtValue(currentDate)`}),` using a single `,c.jsx(t.code,{children:`Date`}),` instance when `,c.jsx(t.code,{children:`super.processCreateValues(values)`}),` contains at least one own key (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`). Returns `,c.jsx(t.code,{children:`{}`}),` unchanged when no valid fields are being inserted.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle insert payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final insert payload with matching `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` timestamps when defined on the table, or `,c.jsx(t.code,{children:`{}`}),` when empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const insertValues = item.buildCreateValues({ name: 'New Record' })
`})}),`
`,c.jsx(t.h4,{id:`processupdatevalues`,children:c.jsx(t.code,{children:`processUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Post-processes validated update values by appending `,c.jsx(t.code,{children:`getUpdatedAtValue()`}),` when the bound table defines `,c.jsx(t.code,{children:`updatedAt`}),` and `,c.jsx(t.code,{children:`super.processUpdateValues(values)`}),` contains at least one own key (`,c.jsx(t.code,{children:`hasKeys(processedValues)`}),`). Returns `,c.jsx(t.code,{children:`{}`}),` unchanged when no valid fields are being updated.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle update payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final update payload with `,c.jsx(t.code,{children:`updatedAt`}),`, or `,c.jsx(t.code,{children:`{}`}),` when empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const updateValues = item.buildUpdateValues({ name: 'Renamed' })
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsdbtimestampdata`,children:`CmsDbTimestampData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — Primary record identifier (inherited from `,c.jsx(t.code,{children:`CmsDbIdData`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: Date`}),` — Record creation timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt: Date`}),` — Record last update timestamp.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, and CRUD operations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Adds `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),` getters, narrowing, forbidden-column protection, and payload hooks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Extends `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),` with `,c.jsx(t.code,{children:`systemStatus`}),` lifecycle transitions (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};