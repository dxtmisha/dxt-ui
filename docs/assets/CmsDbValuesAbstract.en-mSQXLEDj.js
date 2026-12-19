import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbValuesAbstract - Payload Validation & Filtering (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbvaluesabstract-class`,children:`CmsDbValuesAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbValuesAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that builds, filters, validates, and post-processes Drizzle PostgreSQL insert and update payloads. It provides overridable hooks for column allowlisting, forbidden-column lists, per-column validators/normalizers, and payload post-processors.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Schema-Driven Column Whitelisting`}),` — validates every input key against `,c.jsx(n.code,{children:`getTableColumns(this.table)`}),` via `,c.jsx(n.code,{children:`hasKey()`}),`, automatically discarding unknown properties, Drizzle table internals (`,c.jsx(n.code,{children:`enableRLS`}),`, `,c.jsx(n.code,{children:`getSQL`}),`, `,c.jsx(n.code,{children:`$inferSelect`}),`), and inherited `,c.jsx(n.code,{children:`Object.prototype`}),` keys.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prototype Pollution Protection`}),` — unconditionally rejects `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, and `,c.jsx(n.code,{children:`prototype`}),` via `,c.jsx(n.code,{children:`isPrototypeKey()`}),`, even when custom `,c.jsx(n.code,{children:`tableColumns`}),` maps are passed to `,c.jsx(n.code,{children:`resolveValues()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Separate Create & Update Rules`}),` — supports independent forbidden columns, required create columns, validators, and post-processors for `,c.jsx(n.code,{children:`create`}),` vs `,c.jsx(n.code,{children:`update`}),`, with sensible inheritance defaults (`,c.jsx(n.code,{children:`update`}),` inherits `,c.jsx(n.code,{children:`create`}),` rules unless overridden).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Falsy Value Safety`}),` — preserves valid falsy values (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`) both on raw inputs and in validator return values, while skipping `,c.jsx(n.code,{children:`undefined`}),` inputs and omitting columns whose validator returns `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Non-Mutating Pipeline`}),` — never mutates caller-passed input objects and always returns a fresh partial Drizzle insert/update payload.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`payload-builders`,children:`Payload Builders`}),`
`,c.jsx(n.h4,{id:`buildcreatevalues`,children:c.jsx(n.code,{children:`buildCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Builds, validates, and post-processes a Drizzle insert payload from optional create input by checking bound table columns, excluding `,c.jsx(n.code,{children:`getForbiddenCreateColumns()`}),`, running `,c.jsx(n.code,{children:`getCreateValidators()`}),`, validating `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, and passing the result through `,c.jsx(n.code,{children:`processCreateValues()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: TInput`}),` — Optional entity creation payload (`,c.jsx(n.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Validated and post-processed Drizzle insert payload.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = this.buildCreateValues({
  id: 99, // stripped automatically (forbidden by default)
  code: '  USERS:READ  ',
  name: '  Users Read  '
})
`})}),`
`,c.jsx(n.h4,{id:`buildupdatevalues`,children:c.jsx(n.code,{children:`buildUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Builds, validates, and post-processes a partial Drizzle update payload from optional update input by checking bound table columns, excluding `,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`, running `,c.jsx(n.code,{children:`getUpdateValidators()`}),`, and passing the result through `,c.jsx(n.code,{children:`processUpdateValues()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: TInput`}),` — Optional partial entity update payload (`,c.jsx(n.code,{children:`TInput extends object = Partial<TTable['$inferInsert']>`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Validated and post-processed partial Drizzle update payload.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = this.buildUpdateValues({
  id: 99, // stripped automatically
  name: '  Updated Name  ',
  description: null
})
`})}),`
`,c.jsx(n.h3,{id:`protected-validation--column-hooks`,children:`Protected Validation & Column Hooks`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Returns a map of column value validators and normalizers executed during `,c.jsx(n.code,{children:`buildCreateValues()`}),`. Defaults to `,c.jsx(n.code,{children:`{}`}),`. Validators may normalize values, return `,c.jsx(n.code,{children:`undefined`}),` to omit a field, or throw domain validation errors (which propagate without being swallowed).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Map of column names to validator/normalizer functions.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getCreateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getCreateValidators(),
    code: value => CmsVerification.normalizeCode(value),
    name: value => CmsVerification.normalizeName(value)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`getupdatevalidators`,children:c.jsx(n.code,{children:`getUpdateValidators`})}),`
`,c.jsxs(n.p,{children:[`Returns a map of column value validators and normalizers executed during `,c.jsx(n.code,{children:`buildUpdateValues()`}),`. Defaults to `,c.jsx(n.code,{children:`this.getCreateValidators()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Map of column names to validator/normalizer functions.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getUpdateValidators(): Record<string, CmsDbUpdateValidator> {
  return {
    ...super.getUpdateValidators(),
    name: value => CmsVerification.normalizeName(value, false)
  }
}
`})}),`
`,c.jsx(n.h4,{id:`getforbiddencreatecolumns`,children:c.jsx(n.code,{children:`getForbiddenCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Returns the list of column names forbidden during record creation. Defaults to `,c.jsx(n.code,{children:`['id']`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Forbidden column names for create payloads.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenCreateColumns(): readonly string[] {
  return [
    ...super.getForbiddenCreateColumns(),
    'createdAt',
    'updatedAt'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`getforbiddenupdatecolumns`,children:c.jsx(n.code,{children:`getForbiddenUpdateColumns`})}),`
`,c.jsxs(n.p,{children:[`Returns the list of column names forbidden from modification during record updates. Defaults to `,c.jsx(n.code,{children:`this.getForbiddenCreateColumns()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Forbidden column names for update payloads.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getForbiddenUpdateColumns(): readonly string[] {
  return [
    ...super.getForbiddenUpdateColumns(),
    'code'
  ]
}
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Returns the list of column names required during record creation. Defaults to `,c.jsx(n.code,{children:`[]`}),`. Enforced in `,c.jsx(n.code,{children:`buildCreateValues()`}),` via `,c.jsx(n.code,{children:`validateRequiredValues()`}),`, without affecting `,c.jsx(n.code,{children:`buildUpdateValues()`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — Required column names for create payloads.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override getRequiredCreateColumns(): readonly string[] {
  return [
    ...super.getRequiredCreateColumns(),
    'code',
    'name'
  ]
}
`})}),`
`,c.jsx(n.h3,{id:`protected-post-processing--resolution`,children:`Protected Post-Processing & Resolution`}),`
`,c.jsx(n.h4,{id:`processcreatevalues`,children:c.jsx(n.code,{children:`processCreateValues`})}),`
`,c.jsxs(n.p,{children:[`Post-processes validated insert values before `,c.jsx(n.code,{children:`buildCreateValues()`}),` returns the final payload (for example, injecting server-generated timestamps or default statuses). Always runs even when `,c.jsx(n.code,{children:`input`}),` is omitted or empty. Defaults to returning `,c.jsx(n.code,{children:`values`}),` unchanged.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle insert payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final Drizzle insert payload.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override processCreateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processCreateValues(values),
    createdAt: new Date()
  }
}
`})}),`
`,c.jsx(n.h4,{id:`processupdatevalues`,children:c.jsx(n.code,{children:`processUpdateValues`})}),`
`,c.jsxs(n.p,{children:[`Post-processes validated update values before `,c.jsx(n.code,{children:`buildUpdateValues()`}),` returns the final payload (for example, refreshing `,c.jsx(n.code,{children:`updatedAt`}),`). Always runs even when `,c.jsx(n.code,{children:`input`}),` is omitted or empty. Defaults to returning `,c.jsx(n.code,{children:`values`}),` unchanged.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — Validated Drizzle update payload.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Partial<TTable['$inferInsert']>`}),` — Final Drizzle update payload.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`protected override processUpdateValues(
  values: Partial<TTable['$inferInsert']>
): Partial<TTable['$inferInsert']> {
  return {
    ...super.processUpdateValues(values),
    updatedAt: new Date()
  }
}
`})}),`
`,c.jsx(n.h4,{id:`resolvevalues`,children:c.jsx(n.code,{children:`resolveValues`})}),`
`,c.jsxs(n.p,{children:[`Core protected filtering and validation engine used by both `,c.jsx(n.code,{children:`buildCreateValues()`}),` and `,c.jsx(n.code,{children:`buildUpdateValues()`}),`. Skips non-object/array inputs, empty objects, `,c.jsx(n.code,{children:`undefined`}),` values, prototype pollution keys, forbidden columns (via `,c.jsx(n.code,{children:`Set`}),` lookup), and keys absent from `,c.jsx(n.code,{children:`tableColumns`}),`. Applies matching function validators and writes every non-`,c.jsx(n.code,{children:`undefined`}),` resolved value into a fresh object.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input: TInput | undefined`}),` — Optional raw entity payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tableColumns: Record<string, unknown>`}),` — Drizzle table column definitions map.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`forbiddenColumns: readonly string[]`}),` — List of forbidden column names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Map of column validators/normalizers.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, unknown>`}),` — Filtered and validated column values.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const resolved = this.resolveValues(
  input,
  getTableColumns(this.table),
  this.getForbiddenUpdateColumns(),
  this.getUpdateValidators()
)
`})}),`
`,c.jsx(n.h4,{id:`validaterequiredvalues`,children:c.jsx(n.code,{children:`validateRequiredValues`})}),`
`,c.jsxs(n.p,{children:[`Validates that all non-forbidden table columns declared in `,c.jsx(n.code,{children:`requiredColumns`}),` exist in the resolved create payload (`,c.jsx(n.code,{children:`values`}),`). If a required column is missing, invokes its registered validator with `,c.jsx(n.code,{children:`undefined`}),` (either populating a returned default value or propagating its domain validation error), or throws `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(n.code,{children:`cms-verification:invalid`}),`) when no non-`,c.jsx(n.code,{children:`undefined`}),` value is produced.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Record<string, unknown>`}),` — Resolved create column values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requiredColumns: readonly string[]`}),` — List of required column names.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`validators: Record<string, CmsDbUpdateValidator>`}),` — Map of column validators/normalizers.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`this.validateRequiredValues(
  values,
  this.getRequiredCreateColumns(),
  this.getCreateValidators()
)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdbupdatevalidator`,children:`CmsDbUpdateValidator`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(value: unknown) => unknown`}),` — Validator and normalizer callback applied to a single column value before database insert or update. Returning `,c.jsx(n.code,{children:`undefined`}),` omits the column from the resulting payload; throwing aborts payload construction.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`validation-pipeline-architecture`,children:`Validation Pipeline Architecture`}),`
`,c.jsxs(n.p,{children:[`Every call to `,c.jsx(n.code,{children:`buildCreateValues()`}),` or `,c.jsx(n.code,{children:`buildUpdateValues()`}),` runs a strict pipeline:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Input Guard`}),`: Non-object, array, or empty inputs resolve to `,c.jsx(n.code,{children:`{}`}),` immediately before entering the loop.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Security & Schema Whitelist`}),`: Rejects `,c.jsx(n.code,{children:`undefined`}),`, prototype keys (`,c.jsx(n.code,{children:`isPrototypeKey`}),`), forbidden columns (`,c.jsx(n.code,{children:`Set`}),`), and keys not present in `,c.jsx(n.code,{children:`getTableColumns(this.table)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validator Normalization`}),`: Invokes the matching validator function (if registered and callable) and records the normalized result unless it evaluates to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Required Create Columns Check`}),` `,c.jsx(n.em,{children:`(create only)`}),`: Invokes `,c.jsx(n.code,{children:`validateRequiredValues()`}),` against `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, running missing-column validators with `,c.jsx(n.code,{children:`undefined`}),` or throwing `,c.jsx(n.code,{children:`cms-verification:invalid`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Post-Processing`}),`: Invokes `,c.jsx(n.code,{children:`processCreateValues()`}),` or `,c.jsx(n.code,{children:`processUpdateValues()`}),` so subclasses (such as `,c.jsx(n.code,{children:`CmsDbTimestampAbstract`}),`) can populate system-managed columns consistently.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};