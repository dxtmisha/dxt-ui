import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbValuesAbstract - Payload Validation & Filtering (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbvaluesabstract-class`,children:`CmsDbValuesAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbValuesAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that builds, filters, validates, and post-processes Drizzle PostgreSQL insert and update payloads. It provides overridable hooks for column allowlisting, forbidden-column lists, per-column validators/normalizers, and payload post-processors.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Schema-Driven Column Whitelisting`}),` — validates every input key against `,c.jsx(t.code,{children:`getTableColumns(this.table)`}),` via `,c.jsx(t.code,{children:`hasKey()`}),`, automatically discarding unknown properties, Drizzle table internals (`,c.jsx(t.code,{children:`enableRLS`}),`, `,c.jsx(t.code,{children:`getSQL`}),`, `,c.jsx(t.code,{children:`$inferSelect`}),`), and inherited `,c.jsx(t.code,{children:`Object.prototype`}),` keys.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prototype Pollution Protection`}),` — unconditionally rejects `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, and `,c.jsx(t.code,{children:`prototype`}),` via `,c.jsx(t.code,{children:`isPrototypeKey()`}),`, even when custom `,c.jsx(t.code,{children:`tableColumns`}),` maps are passed to `,c.jsx(t.code,{children:`resolveValues()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Separate Create & Update Rules`}),` — supports independent forbidden columns, required create columns, validators, and post-processors for `,c.jsx(t.code,{children:`create`}),` vs `,c.jsx(t.code,{children:`update`}),`, with sensible inheritance defaults (`,c.jsx(t.code,{children:`update`}),` inherits `,c.jsx(t.code,{children:`create`}),` rules unless overridden).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Falsy Value Safety`}),` — preserves valid falsy values (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`) both on raw inputs and in validator return values, while skipping `,c.jsx(t.code,{children:`undefined`}),` inputs and omitting columns whose validator returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Non-Mutating Pipeline`}),` — never mutates caller-passed input objects and always returns a fresh partial Drizzle insert/update payload.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`payload-builders`,children:`Payload Builders`}),`
`,c.jsx(t.h4,{id:`buildcreatevalues`,children:c.jsx(t.code,{children:`buildCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Builds, validates, and post-processes a Drizzle insert payload from optional create input by checking bound table columns, excluding `,c.jsx(t.code,{children:`getForbiddenCreateColumns()`}),`, running `,c.jsx(t.code,{children:`getCreateValidators()`}),`, validating `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, and passing the result through `,c.jsx(t.code,{children:`processCreateValues()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: TInput`}),` — Optional entity creation payload (`,c.jsx(t.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Validated and post-processed Drizzle insert payload.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = this.buildCreateValues({
  id: 99, // stripped automatically (forbidden by default)
  code: '  USERS:READ  ',
  name: '  Users Read  '
})
`})}),`
`,c.jsx(t.h4,{id:`buildupdatevalues`,children:c.jsx(t.code,{children:`buildUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Builds, validates, and post-processes a partial Drizzle update payload from optional update input by checking bound table columns, excluding `,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`, running `,c.jsx(t.code,{children:`getUpdateValidators()`}),`, and passing the result through `,c.jsx(t.code,{children:`processUpdateValues()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: TInput`}),` — Optional partial entity update payload (`,c.jsx(t.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Validated and post-processed partial Drizzle update payload.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = this.buildUpdateValues({
  id: 99, // stripped automatically
  name: '  Updated Name  ',
  description: null
})
`})}),`
`,c.jsx(t.h3,{id:`protected-validation--column-hooks`,children:`Protected Validation & Column Hooks`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Returns a map of column value validators and normalizers executed during `,c.jsx(t.code,{children:`buildCreateValues()`}),`. Defaults to `,c.jsx(t.code,{children:`{}`}),`. Validators may normalize values, return `,c.jsx(t.code,{children:`undefined`}),` to omit a field, or throw domain validation errors (which propagate without being swallowed).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Map of column names to validator/normalizer functions.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getCreateValidators(),
    code: value => CmsVerification.normalizeCode(value),
    name: value => CmsVerification.normalizeName(value)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`getupdatevalidators`,children:c.jsx(t.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(t.p,{children:[`Returns a map of column value validators and normalizers executed during `,c.jsx(t.code,{children:`buildUpdateValues()`}),`. Defaults to `,c.jsx(t.code,{children:`this.getCreateValidators()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Map of column names to validator/normalizer functions.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getUpdateValidators(),
    name: value => CmsVerification.normalizeName(value, false)
  }
}
`})}),`
`,c.jsx(t.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(t.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Returns the list of column names forbidden during record creation. Defaults to `,c.jsx(t.code,{children:`['id']`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Forbidden column names for create payloads.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdAt',
    'updatedAt'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`getforbiddenupdatecolumns`,children:c.jsx(t.code,{children:`getForbiddenUpdateColumns`})}),`
`,c.jsxs(t.p,{children:[`Returns the list of column names forbidden from modification during record updates. Defaults to `,c.jsx(t.code,{children:`this.getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Forbidden column names for update payloads.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getForbiddenUpdateColumns(): readonly string[] {
  return [
    ...super.getForbiddenUpdateColumns(),
    'code'
  ]
}
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Returns the list of column names required during record creation. Defaults to `,c.jsx(t.code,{children:`[]`}),`. Enforced in `,c.jsx(t.code,{children:`buildCreateValues()`}),` via `,c.jsx(t.code,{children:`validateRequiredValues()`}),`, without affecting `,c.jsx(t.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — Required column names for create payloads.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override getRequiredCreateColumns(): readonly string[] {
  return [
    ...super.getRequiredCreateColumns(),
    'code',
    'name'
  ]
}
`})}),`
`,c.jsx(t.h3,{id:`protected-post-processing--resolution`,children:`Protected Post-Processing & Resolution`}),`
`,c.jsx(t.h4,{id:`processcreatevalues`,children:c.jsx(t.code,{children:`processCreateValues`})}),`
`,c.jsxs(t.p,{children:[`Post-processes validated insert values before `,c.jsx(t.code,{children:`buildCreateValues()`}),` returns the final payload (for example, injecting server-generated timestamps or default statuses). Always runs even when `,c.jsx(t.code,{children:`input`}),` is omitted or empty. Defaults to returning `,c.jsx(t.code,{children:`values`}),` unchanged.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle insert payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final Drizzle insert payload.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override processCreateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processCreateValues(values),
    createdAt: new Date()
  }
}
`})}),`
`,c.jsx(t.h4,{id:`processupdatevalues`,children:c.jsx(t.code,{children:`processUpdateValues`})}),`
`,c.jsxs(t.p,{children:[`Post-processes validated update values before `,c.jsx(t.code,{children:`buildUpdateValues()`}),` returns the final payload (for example, refreshing `,c.jsx(t.code,{children:`updatedAt`}),`). Always runs even when `,c.jsx(t.code,{children:`input`}),` is omitted or empty. Defaults to returning `,c.jsx(t.code,{children:`values`}),` unchanged.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle update payload.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final Drizzle update payload.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`protected override processUpdateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processUpdateValues(values),
    updatedAt: new Date()
  }
}
`})}),`
`,c.jsx(t.h4,{id:`resolvevalues`,children:c.jsx(t.code,{children:`resolveValues`})}),`
`,c.jsxs(t.p,{children:[`Core protected filtering and validation engine used by both `,c.jsx(t.code,{children:`buildCreateValues()`}),` and `,c.jsx(t.code,{children:`buildUpdateValues()`}),`. Skips non-object/array inputs, empty objects, `,c.jsx(t.code,{children:`undefined`}),` values, prototype pollution keys, forbidden columns (via `,c.jsx(t.code,{children:`Set`}),` lookup), and keys absent from `,c.jsx(t.code,{children:`tableColumns`}),`. Applies matching function validators and writes every non-`,c.jsx(t.code,{children:`undefined`}),` resolved value into a fresh object.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input: TInput | undefined`}),` — Optional raw entity payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tableColumns: Record<string, unknown>`}),` — Drizzle table column definitions map.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`forbiddenColumns: readonly string[]`}),` — List of forbidden column names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Map of column validators/normalizers.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, unknown>`}),` — Filtered and validated column values.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const resolved = this.resolveValues(
  input,
  getTableColumns(this.table),
  this.getForbiddenUpdateColumns(),
  this.getUpdateValidators()
)
`})}),`
`,c.jsx(t.h4,{id:`validaterequiredvalues`,children:c.jsx(t.code,{children:`validateRequiredValues`})}),`
`,c.jsxs(t.p,{children:[`Validates that all non-forbidden table columns declared in `,c.jsx(t.code,{children:`requiredColumns`}),` exist in the resolved create payload (`,c.jsx(t.code,{children:`values`}),`). If a required column is missing, invokes its registered validator with `,c.jsx(t.code,{children:`undefined`}),` (either populating a returned default value or propagating its domain validation error), or throws `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(t.code,{children:`cms-verification:invalid`}),`) when no non-`,c.jsx(t.code,{children:`undefined`}),` value is produced.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Record<string, unknown>`}),` — Resolved create column values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requiredColumns: readonly string[]`}),` — List of required column names.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Map of column validators/normalizers.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`this.validateRequiredValues(
  values,
  this.getRequiredCreateColumns(),
  this.getCreateValidators()
)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsdbupdatevalidator`,children:`CmsDbUpdateValidator`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(value: unknown) => unknown`}),` — Validator and normalizer callback applied to a single column value before database insert or update. Returning `,c.jsx(t.code,{children:`undefined`}),` omits the column from the resulting payload; throwing aborts payload construction.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`validation-pipeline-architecture`,children:`Validation Pipeline Architecture`}),`
`,c.jsxs(t.p,{children:[`Every call to `,c.jsx(t.code,{children:`buildCreateValues()`}),` or `,c.jsx(t.code,{children:`buildUpdateValues()`}),` runs a strict pipeline:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Input Guard`}),`: Non-object, array, or empty inputs resolve to `,c.jsx(t.code,{children:`{}`}),` immediately before entering the loop.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Security & Schema Whitelist`}),`: Rejects `,c.jsx(t.code,{children:`undefined`}),`, prototype keys (`,c.jsx(t.code,{children:`isPrototypeKey`}),`), forbidden columns (`,c.jsx(t.code,{children:`Set`}),`), and keys not present in `,c.jsx(t.code,{children:`getTableColumns(this.table)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Validator Normalization`}),`: Invokes the matching validator function (if registered and callable) and records the normalized result unless it evaluates to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Required Create Columns Check`}),` `,c.jsx(t.em,{children:`(create only)`}),`: Invokes `,c.jsx(t.code,{children:`validateRequiredValues()`}),` against `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, running missing-column validators with `,c.jsx(t.code,{children:`undefined`}),` or throwing `,c.jsx(t.code,{children:`cms-verification:invalid`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Post-Processing`}),`: Invokes `,c.jsx(t.code,{children:`processCreateValues()`}),` or `,c.jsx(t.code,{children:`processUpdateValues()`}),` so subclasses (such as `,c.jsx(t.code,{children:`CmsDbTimestampAbstract`}),`) can populate system-managed columns consistently.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};