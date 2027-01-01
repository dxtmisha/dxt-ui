import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbBasicInfoAbstract - Basic Info Management (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdbbasicinfoabstract-class`,children:`CmsDbBasicInfoAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, ...>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` getters, type narrowing via `,c.jsx(t.code,{children:`TFilled`}),`, and column normalization/validation for create and update payloads.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Basic Info Getters`}),` — exposes `,c.jsx(t.code,{children:`getName()`}),` and `,c.jsx(t.code,{children:`getDescription()`}),`, narrowing their return types to `,c.jsx(t.code,{children:`string`}),` and `,c.jsx(t.code,{children:`string | null`}),` inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(t.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Name & Description Normalization & Requirement`}),` — registers `,c.jsx(t.code,{children:`CmsVerification.normalizeName`}),` and `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` in `,c.jsx(t.code,{children:`getCreateValidators()`}),` and adds `,c.jsx(t.code,{children:`'name'`}),` to `,c.jsx(t.code,{children:`getRequiredCreateColumns()`}),`, automatically validating and normalizing `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` in both `,c.jsx(t.code,{children:`buildCreateValues()`}),` and `,c.jsx(t.code,{children:`buildUpdateValues()`}),` and requiring both `,c.jsx(t.code,{children:`'code'`}),` and `,c.jsx(t.code,{children:`'name'`}),` on creation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Explicit Description Clearing`}),` — accepts blank strings or `,c.jsx(t.code,{children:`null`}),` for `,c.jsx(t.code,{children:`description`}),` and normalizes them to `,c.jsx(t.code,{children:`null`}),`, allowing callers to clear existing descriptions during updates while rejecting blank or non-string `,c.jsx(t.code,{children:`name`}),` values before querying the database.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Hierarchy Composition`}),` — preserves inherited `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, and `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),` rules without overriding parent hooks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`getname`,children:c.jsx(t.code,{children:`getName`})}),`
`,c.jsxs(t.p,{children:[`Returns the display name or translation key of the entity record from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`string`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Entity display name or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const name: string = item.getName()
}
`})}),`
`,c.jsx(t.h4,{id:`getdescription`,children:c.jsx(t.code,{children:`getDescription`})}),`
`,c.jsxs(t.p,{children:[`Returns the optional entity description or `,c.jsx(t.code,{children:`null`}),` from the local snapshot. Narrowed to `,c.jsx(t.code,{children:`string | null`}),` when `,c.jsx(t.code,{children:`hasId()`}),` is `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — Entity description, `,c.jsx(t.code,{children:`null`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const description: string | null = item.getDescription()
}
`})}),`
`,c.jsx(t.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(t.h4,{id:`getcreatevalidators`,children:c.jsx(t.code,{children:`getCreateValidators`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getCreateValidators()`}),` with `,c.jsx(t.code,{children:`name`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeName`}),`) and `,c.jsx(t.code,{children:`description`}),` (`,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),`) validators. Because `,c.jsx(t.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` inherits from `,c.jsx(t.code,{children:`getCreateValidators()`}),`, both validators automatically apply to create and update payloads alongside inherited `,c.jsx(t.code,{children:`code`}),` and `,c.jsx(t.code,{children:`systemStatus`}),` rules.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map including `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` normalization.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  origin:api  ',
  name: '  API Origin  ',
  description: '   '
})
// values.code === 'origin:api'
// values.name === 'API Origin'
// values.description === null
`})}),`
`,c.jsx(t.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(t.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(t.p,{children:[`Extends `,c.jsx(t.code,{children:`super.getRequiredCreateColumns()`}),` with `,c.jsx(t.code,{children:`'name'`}),`, ensuring `,c.jsx(t.code,{children:`buildCreateValues()`}),` requires both inherited `,c.jsx(t.code,{children:`'code'`}),` and `,c.jsx(t.code,{children:`'name'`}),` when creating a record.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — List of required create column names (`,c.jsx(t.code,{children:`['code', 'name']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`item.buildCreateValues({ code: 'origin:api' }) // throws ErrorCenterError (cms-verification:invalidName)
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmscodetable`,children:`CmsCodeTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsDbCodeTable`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt?`}),`, `,c.jsx(t.code,{children:`updatedAt?`}),`, `,c.jsx(t.code,{children:`code`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: PgColumn`}),` — Display name or translation key column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: PgColumn`}),` — Optional description column.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbcodeitemdata`,children:`CmsDbCodeItemData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsDbCodeData`}),` (`,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`updatedAt`}),`, `,c.jsx(t.code,{children:`code`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Display name or translation key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description: string | null`}),` — Optional description or `,c.jsx(t.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(t.code,{children:`getBaseTable`}),`, `,c.jsx(t.code,{children:`getTableColumns`}),`), `,c.jsx(t.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, and CRUD methods.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(t.code,{children:`createdAt`}),` and `,c.jsx(t.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(t.code,{children:`activate`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`softDelete`}),`), and enum validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`isSystem()`}),` guard, `,c.jsx(t.code,{children:`createdOrigin`}),` getter, cached `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOrigin`}),` lookup, enriched async `,c.jsx(t.code,{children:`toJSON()`}),`, and payload normalization.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Unique `,c.jsx(t.code,{children:`code`}),` getter, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`getWhereCode()`}),`, required `,c.jsx(t.code,{children:`'code'`}),` create enforcement, and `,c.jsx(t.code,{children:`code`}),` normalization/validation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbBasicInfoAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` getters, required `,c.jsx(t.code,{children:`'name'`}),` create enforcement, and normalization/validation.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};