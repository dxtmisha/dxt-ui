import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbCodeAbstract - Unique Code Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbcodeabstract-class`,children:`CmsDbCodeAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbCodeAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, ...>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds unique `,c.jsx(t.code,{children:`code`}),` reading, type narrowing, loading a record by code (`,c.jsx(t.code,{children:`loadByCode`}),`), SQL equality predicates (`,c.jsx(t.code,{children:`getWhereCode`}),`), and code normalization/validation for create and update payloads.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Code Getter`}),` — exposes `,c.jsx(t.code,{children:`getCode()`}),` and narrows its return type to `,c.jsx(t.code,{children:`string`}),` inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Code-Based Record Loading (`,c.jsx(t.code,{children:`loadByCode`}),`)`]}),` — loads a record from the bound table by its unique `,c.jsx(t.code,{children:`code`}),` into the local snapshot, mirroring `,c.jsx(t.code,{children:`load(id)`}),` (resets snapshot on invalid or missing code without hitting the database on invalid input, and preserves local state if the database query rejects).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Code Normalization, Validation & Requirement`}),` — registers `,c.jsx(t.code,{children:`CmsVerification.normalizeCode`}),` in `,c.jsx(t.code,{children:`getCreateValidators()`}),` and marks `,c.jsx(t.code,{children:`'code'`}),` required in `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, automatically trimming and validating `,c.jsx(t.code,{children:`code`}),` in both `,c.jsx(t.code,{children:`buildCreateValues()`}),` and `,c.jsx(t.code,{children:`buildUpdateValues()`}),` and rejecting missing `,c.jsx(t.code,{children:`code`}),` during creation while preserving inherited `,c.jsx(t.code,{children:`systemStatus`}),` validation rules.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Minimal Schema Constraint`}),` — requires only a `,c.jsx(t.code,{children:`code`}),` column (`,c.jsx(t.code,{children:`CmsDbCodeTable`}),` / `,c.jsx(t.code,{children:`CmsDbCodeData`}),`) without coupling to `,c.jsx(t.code,{children:`name`}),` or `,c.jsx(t.code,{children:`description`}),` columns.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`getcode`,children:c.jsx(t.code,{children:`getCode`})}),`
`,c.jsxs(t.p,{children:[`Returns the unique `,c.jsx(t.code,{children:`code`}),` of the entity record from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`string`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Unique entity code or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const code: string = item.getCode()
}
`})}),`
`,c.jsx(t.h4,{id:`loadbycode`,children:c.jsx(t.code,{children:`loadByCode`})}),`
`,c.jsxs(t.p,{children:[`Loads an entity record by unique `,c.jsx(t.code,{children:`code`}),` from the database into the local snapshot, clears unsaved changes (`,c.jsx(t.code,{children:`changedData`}),`), and resets cached relation lists (`,c.jsx(t.code,{children:`this.relation?.reset()`}),`). If the provided code is blank or contains whitespace, throws `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` when `,c.jsx(t.code,{children:`isError`}),` is `,c.jsx(t.code,{children:`true`}),`, or resets the local snapshot without querying the database by default (`,c.jsx(t.code,{children:`isError = false`}),`). If the database query rejects, local state and cached relations remain intact.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Unique entity code (trimmed automatically).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError?: boolean`}),` — Whether to throw `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` when `,c.jsx(t.code,{children:`code`}),` is invalid (defaults to `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current item instance with updated or reset snapshot.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await item.loadByCode('  origin:system  ')
if (item.hasId()) {
  console.log(item.getCode()) // 'origin:system'
}
`})}),`
`,c.jsx(t.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` with a `,c.jsx(t.code,{children:`code`}),` validator delegating to `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(value)`}),`. Because `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` inherits from `,c.jsx(t.code,{children:`getCreateValidators()`}),`, this validator automatically applies to both create and update payloads while preserving `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract`}),`'s separate `,c.jsx(t.code,{children:`systemStatus`}),` rules.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map including `,c.jsx(t.code,{children:`code`}),` normalization.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  users:read  '
})
// values.code === 'users:read'
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getRequiredCreateColumns()`}),` with `,c.jsx(t.code,{children:`'code'`}),`, ensuring `,c.jsx(t.code,{children:`buildCreateValues()`}),` validates and requires a non-empty `,c.jsx(t.code,{children:`code`}),` even when omitted from the input object.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — List of required create column names including `,c.jsx(t.code,{children:`'code'`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.buildCreateValues({}) // throws ErrorCenterError (cms-verification:invalidCode)
`})}),`
`,c.jsx(t.h4,{id:`getwherecode`,children:c.jsx(t.code,{children:`getWhereCode`})}),`
`,c.jsxs(t.p,{children:[`Builds a Drizzle `,c.jsx(t.code,{children:`eq(this.getBaseTable().code, normalizedCode)`}),` predicate matching the specified or current entity code. Throws an `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`cms-verification:invalidCode`}),`) if the code is blank or contains whitespace.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = this.getCode() ?? ''`}),` — Unique entity code; defaults to the current snapshot's code.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL`}),` — Drizzle SQL equality predicate for the `,c.jsx(t.code,{children:`code`}),` column.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const whereClause = this.getWhereCode('users:read')
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsdbcodetable`,children:`CmsDbCodeTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsIdTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: PgColumn`}),` — Unique record code column.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcodedata`,children:`CmsDbCodeData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsDbCreatedOriginData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`, `,c.jsx(t.code,{children:`createdOrigin?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — Unique record code.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, lazy `,c.jsx(t.code,{children:`CmsDbRelation`}),`, and CRUD methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`), and enum validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`isSystem()`}),` guard, `,c.jsx(t.code,{children:`createdOrigin`}),` getter, cached `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` lookup, enriched async `,c.jsx(t.code,{children:`toJSON()`}),`, and payload normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Unique `,c.jsx(t.code,{children:`code`}),` getter, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`getWhereCode()`}),`, required `,c.jsx(t.code,{children:`'code'`}),` create enforcement, and `,c.jsx(t.code,{children:`code`}),` normalization/validation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};