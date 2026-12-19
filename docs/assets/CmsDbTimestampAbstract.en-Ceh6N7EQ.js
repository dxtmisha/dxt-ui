import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbTimestampAbstract - Timestamp Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbtimestampabstract-class`,children:`CmsDbTimestampAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, ...>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` timestamp getters, type narrowing, forbidden-column protection, and automatic payload population during record creation and updates.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Timestamp Getters`}),` — exposes `,c.jsx(n.code,{children:`getCreatedAt()`}),` and `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, automatically narrowing both to `,c.jsx(n.code,{children:`Date`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Anti-Spoofing Protection`}),` — appends `,c.jsx(n.code,{children:`'createdAt'`}),` and `,c.jsx(n.code,{children:`'updatedAt'`}),` to `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),` (inherited by `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`), preventing client payloads or `,c.jsx(n.code,{children:`setData()`}),` from manually overwriting audit timestamps.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Synchronized Creation Timestamps`}),` — `,c.jsx(n.code,{children:`processCreateValues()`}),` captures a single `,c.jsx(n.code,{children:`currentDate`}),` instance so `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` match down to the millisecond on record creation, skipping timestamp injection when the payload is empty (`,c.jsx(n.code,{children:`!hasKeys(processedValues)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Empty-Update Safe Refresh`}),` — `,c.jsx(n.code,{children:`processUpdateValues()`}),` injects `,c.jsx(n.code,{children:`updatedAt`}),` only when at least one valid column exists in the update payload (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`), preventing spurious `,c.jsx(n.code,{children:`UPDATE`}),` queries on empty or validator-rejected updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Schema-Aware Population`}),` — uses `,c.jsx(n.code,{children:`this.hasColumn('createdAt')`}),` and `,c.jsx(n.code,{children:`this.hasColumn('updatedAt')`}),` so tables defining only one (or neither) timestamp column work seamlessly.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-getters`,children:`Public Getters`}),`
`,c.jsx(n.h4,{id:`getcreatedat`,children:c.jsx(n.code,{children:`getCreatedAt`})}),`
`,c.jsxs(n.p,{children:[`Returns the record creation timestamp from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`Date`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Date | undefined`}),` — Creation timestamp or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const createdAt: Date = item.getCreatedAt()
}
`})}),`
`,c.jsx(n.h4,{id:`getupdatedat`,children:c.jsx(n.code,{children:`getUpdatedAt`})}),`
`,c.jsxs(n.p,{children:[`Returns the record last update timestamp from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`Date`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Date | undefined`}),` — Last update timestamp or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const updatedAt: Date = item.getUpdatedAt()
}
`})}),`
`,c.jsx(n.h3,{id:`protected-timestamp--pipeline-hooks`,children:`Protected Timestamp & Pipeline Hooks`}),`
`,c.jsx(n.h4,{id:`getcreatedatvalue`,children:c.jsx(n.code,{children:`getCreatedAtValue`})}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`{ createdAt: date }`}),` if the bound table defines a `,c.jsx(n.code,{children:`createdAt`}),` column (`,c.jsx(n.code,{children:`this.hasColumn('createdAt')`}),`), otherwise returns `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: Date = new Date()`}),` — Target creation timestamp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Partial payload containing `,c.jsx(n.code,{children:`createdAt`}),` or an empty object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const createdAtPatch = this.getCreatedAtValue(new Date())
`})}),`
`,c.jsx(n.h4,{id:`getupdatedatvalue`,children:c.jsx(n.code,{children:`getUpdatedAtValue`})}),`
`,c.jsxs(n.p,{children:[`Returns `,c.jsx(n.code,{children:`{ updatedAt: date }`}),` if the bound table defines an `,c.jsx(n.code,{children:`updatedAt`}),` column (`,c.jsx(n.code,{children:`this.hasColumn('updatedAt')`}),`), otherwise returns `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: Date = new Date()`}),` — Target update timestamp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Partial payload containing `,c.jsx(n.code,{children:`updatedAt`}),` or an empty object.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const updatedAtPatch = this.getUpdatedAtValue(new Date())
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(n.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getForbiddenCreateColumns()`}),` with `,c.jsx(n.code,{children:`'createdAt'`}),` and `,c.jsx(n.code,{children:`'updatedAt'`}),`. Because `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),` inherits from `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),` by default, both columns are protected during create, update, and `,c.jsx(n.code,{children:`setData()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Forbidden column names (`,c.jsx(n.code,{children:`['id', 'createdAt', 'updatedAt']`}),` by default).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdOrigin'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`processcreatevalues`,children:c.jsx(n.code,{children:`processCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Post-processes validated insert values by merging `,c.jsx(n.code,{children:`super.processCreateValues(values)`}),` with `,c.jsx(n.code,{children:`getCreatedAtValue(currentDate)`}),` and `,c.jsx(n.code,{children:`getUpdatedAtValue(currentDate)`}),` using a single `,c.jsx(n.code,{children:`Date`}),` instance when `,c.jsx(n.code,{children:`super.processCreateValues(values)`}),` contains at least one own key (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`). Returns `,c.jsx(n.code,{children:`{}`}),` unchanged when no valid fields are being inserted.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle insert payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final insert payload with matching `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` timestamps when defined on the table, or `,c.jsx(n.code,{children:`{}`}),` when empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const insertValues = item.buildCreateValues({ name: 'New Record' })
`})}),`
`,c.jsx(n.h4,{id:`processupdatevalues`,children:c.jsx(n.code,{children:`processUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Post-processes validated update values by appending `,c.jsx(n.code,{children:`getUpdatedAtValue()`}),` when the bound table defines `,c.jsx(n.code,{children:`updatedAt`}),` and `,c.jsx(n.code,{children:`super.processUpdateValues(values)`}),` contains at least one own key (`,c.jsx(n.code,{children:`hasKeys(processedValues)`}),`). Returns `,c.jsx(n.code,{children:`{}`}),` unchanged when no valid fields are being updated.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle update payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final update payload with `,c.jsx(n.code,{children:`updatedAt`}),`, or `,c.jsx(n.code,{children:`{}`}),` when empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const updateValues = item.buildUpdateValues({ name: 'Renamed' })
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdbtimestampdata`,children:`CmsDbTimestampData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — Primary record identifier (inherited from `,c.jsx(n.code,{children:`CmsDbIdData`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: Date`}),` — Record creation timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt: Date`}),` — Record last update timestamp.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, and CRUD operations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Adds `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),` getters, narrowing, forbidden-column protection, and payload hooks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — Extends `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),` with `,c.jsx(n.code,{children:`systemStatus`}),` lifecycle transitions (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};