import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbCodeAbstract - Unique Code Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbcodeabstract-class`,children:`CmsDbCodeAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbCodeAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, ...>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds unique `,c.jsx(n.code,{children:`code`}),` reading, type narrowing, loading a record by code (`,c.jsx(n.code,{children:`loadByCode`}),`), SQL equality predicates (`,c.jsx(n.code,{children:`getWhereCode`}),`), and code normalization/validation for create and update payloads.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Code Getter`}),` — exposes `,c.jsx(n.code,{children:`getCode()`}),` and narrows its return type to `,c.jsx(n.code,{children:`string`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Code-Based Record Loading (`,c.jsx(n.code,{children:`loadByCode`}),`)`]}),` — loads a record from the bound table by its unique `,c.jsx(n.code,{children:`code`}),` into the local snapshot, mirroring `,c.jsx(n.code,{children:`load(id)`}),` (resets snapshot on invalid or missing code without hitting the database on invalid input, and preserves local state if the database query rejects).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Code Normalization, Validation & Requirement`}),` — registers `,c.jsx(n.code,{children:`CmsVerification.normalizeCode`}),` in `,c.jsx(n.code,{children:`getCreateValidators()`}),` and marks `,c.jsx(n.code,{children:`'code'`}),` required in `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, automatically trimming and validating `,c.jsx(n.code,{children:`code`}),` in both `,c.jsx(n.code,{children:`buildCreateValues()`}),` and `,c.jsx(n.code,{children:`buildUpdateValues()`}),` and rejecting missing `,c.jsx(n.code,{children:`code`}),` during creation while preserving inherited `,c.jsx(n.code,{children:`systemStatus`}),` validation rules.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Minimal Schema Constraint`}),` — requires only a `,c.jsx(n.code,{children:`code`}),` column (`,c.jsx(n.code,{children:`CmsDbCodeTable`}),` / `,c.jsx(n.code,{children:`CmsDbCodeData`}),`) without coupling to `,c.jsx(n.code,{children:`name`}),` or `,c.jsx(n.code,{children:`description`}),` columns.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`getcode`,children:c.jsx(n.code,{children:`getCode`})}),`
`,c.jsxs(n.p,{children:[`Returns the unique `,c.jsx(n.code,{children:`code`}),` of the entity record from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`string`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Unique entity code or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const code: string = item.getCode()
}
`})}),`
`,c.jsx(n.h4,{id:`loadbycode`,children:c.jsx(n.code,{children:`loadByCode`})}),`
`,c.jsxs(n.p,{children:[`Loads an entity record by unique `,c.jsx(n.code,{children:`code`}),` from the database into the local snapshot, clears unsaved changes (`,c.jsx(n.code,{children:`changedData`}),`), and resets cached relation lists (`,c.jsx(n.code,{children:`this.relation?.reset()`}),`). If the provided code is blank or contains whitespace, throws `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` when `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`, or resets the local snapshot without querying the database by default (`,c.jsx(n.code,{children:`isError = false`}),`). If the database query rejects, local state and cached relations remain intact.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Unique entity code (trimmed automatically).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError?: boolean`}),` — Whether to throw `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` when `,c.jsx(n.code,{children:`code`}),` is invalid (defaults to `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current item instance with updated or reset snapshot.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await item.loadByCode('  origin:system  ')
if (item.hasId()) {
  console.log(item.getCode()) // 'origin:system'
}
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` with a `,c.jsx(n.code,{children:`code`}),` validator delegating to `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(value)`}),`. Because `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` inherits from `,c.jsx(n.code,{children:`getCreateValidators()`}),`, this validator automatically applies to both create and update payloads while preserving `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract`}),`'s separate `,c.jsx(n.code,{children:`systemStatus`}),` rules.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map including `,c.jsx(n.code,{children:`code`}),` normalization.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  users:read  '
})
// values.code === 'users:read'
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getRequiredCreateColumns()`}),` with `,c.jsx(n.code,{children:`'code'`}),`, ensuring `,c.jsx(n.code,{children:`buildCreateValues()`}),` validates and requires a non-empty `,c.jsx(n.code,{children:`code`}),` even when omitted from the input object.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — List of required create column names including `,c.jsx(n.code,{children:`'code'`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.buildCreateValues({}) // throws ErrorCenterError (cms-verification:invalidCode)
`})}),`
`,c.jsx(n.h4,{id:`getwherecode`,children:c.jsx(n.code,{children:`getWhereCode`})}),`
`,c.jsxs(n.p,{children:[`Builds a Drizzle `,c.jsx(n.code,{children:`eq(this.getBaseTable().code, normalizedCode)`}),` predicate matching the specified or current entity code. Throws an `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`cms-verification:invalidCode`}),`) if the code is blank or contains whitespace.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = this.getCode() ?? ''`}),` — Unique entity code; defaults to the current snapshot's code.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL`}),` — Drizzle SQL equality predicate for the `,c.jsx(n.code,{children:`code`}),` column.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const whereClause = this.getWhereCode('users:read')
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsdbcodetable`,children:`CmsDbCodeTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsIdTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: PgColumn`}),` — Unique record code column.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcodedata`,children:`CmsDbCodeData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsDbCreatedOriginData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`, `,c.jsx(n.code,{children:`createdOrigin?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — Unique record code.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, lazy `,c.jsx(n.code,{children:`CmsDbRelation`}),`, and CRUD methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`), and enum validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`isSystem()`}),` guard, `,c.jsx(n.code,{children:`createdOrigin`}),` getter, cached `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` lookup, enriched async `,c.jsx(n.code,{children:`toJSON()`}),`, and payload normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Unique `,c.jsx(n.code,{children:`code`}),` getter, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`getWhereCode()`}),`, required `,c.jsx(n.code,{children:`'code'`}),` create enforcement, and `,c.jsx(n.code,{children:`code`}),` normalization/validation.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};