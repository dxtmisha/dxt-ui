import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbBasicInfoAbstract - Basic Info Management (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdbbasicinfoabstract-class`,children:`CmsDbBasicInfoAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, ...>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds `,c.jsx(n.code,{children:`name`}),` and `,c.jsx(n.code,{children:`description`}),` getters, type narrowing via `,c.jsx(n.code,{children:`TFilled`}),`, and column normalization/validation for create and update payloads.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Basic Info Getters`}),` — exposes `,c.jsx(n.code,{children:`getName()`}),` and `,c.jsx(n.code,{children:`getDescription()`}),`, narrowing their return types to `,c.jsx(n.code,{children:`string`}),` and `,c.jsx(n.code,{children:`string | null`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks via `,c.jsx(n.code,{children:`TFilled`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Name & Description Normalization & Requirement`}),` — registers `,c.jsx(n.code,{children:`CmsVerification.normalizeName`}),` and `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` in `,c.jsx(n.code,{children:`getCreateValidators()`}),` and adds `,c.jsx(n.code,{children:`'name'`}),` to `,c.jsx(n.code,{children:`getRequiredCreateColumns()`}),`, automatically validating and normalizing `,c.jsx(n.code,{children:`name`}),` and `,c.jsx(n.code,{children:`description`}),` in both `,c.jsx(n.code,{children:`buildCreateValues()`}),` and `,c.jsx(n.code,{children:`buildUpdateValues()`}),` and requiring both `,c.jsx(n.code,{children:`'code'`}),` and `,c.jsx(n.code,{children:`'name'`}),` on creation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Explicit Description Clearing`}),` — accepts blank strings or `,c.jsx(n.code,{children:`null`}),` for `,c.jsx(n.code,{children:`description`}),` and normalizes them to `,c.jsx(n.code,{children:`null`}),`, allowing callers to clear existing descriptions during updates while rejecting blank or non-string `,c.jsx(n.code,{children:`name`}),` values before querying the database.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Hierarchy Composition`}),` — preserves inherited `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, and `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),` rules without overriding parent hooks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`getname`,children:c.jsx(n.code,{children:`getName`})}),`
`,c.jsxs(n.p,{children:[`Returns the display name or translation key of the entity record from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`string`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Entity display name or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const name: string = item.getName()
}
`})}),`
`,c.jsx(n.h4,{id:`getdescription`,children:c.jsx(n.code,{children:`getDescription`})}),`
`,c.jsxs(n.p,{children:[`Returns the optional entity description or `,c.jsx(n.code,{children:`null`}),` from the local snapshot. Narrowed to `,c.jsx(n.code,{children:`string | null`}),` when `,c.jsx(n.code,{children:`hasId()`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Entity description, `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (item.hasId()) {
  const description: string | null = item.getDescription()
}
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`getcreatevalidators`,children:c.jsx(n.code,{children:`getCreateValidators`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getCreateValidators()`}),` with `,c.jsx(n.code,{children:`name`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeName`}),`) and `,c.jsx(n.code,{children:`description`}),` (`,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),`) validators. Because `,c.jsx(n.code,{children:`CmsDbValuesAbstract.getUpdateValidators()`}),` inherits from `,c.jsx(n.code,{children:`getCreateValidators()`}),`, both validators automatically apply to create and update payloads alongside inherited `,c.jsx(n.code,{children:`code`}),` and `,c.jsx(n.code,{children:`systemStatus`}),` rules.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Record<string, CmsDbUpdateValidator>`}),` — Column validator map including `,c.jsx(n.code,{children:`name`}),` and `,c.jsx(n.code,{children:`description`}),` normalization.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const values = item.buildCreateValues({
  code: '  origin:api  ',
  name: '  API Origin  ',
  description: '   '
})
// values.code === 'origin:api'
// values.name === 'API Origin'
// values.description === null
`})}),`
`,c.jsx(n.h4,{id:`getrequiredcreatecolumns`,children:c.jsx(n.code,{children:`getRequiredCreateColumns`})}),`
`,c.jsxs(n.p,{children:[`Extends `,c.jsx(n.code,{children:`super.getRequiredCreateColumns()`}),` with `,c.jsx(n.code,{children:`'name'`}),`, ensuring `,c.jsx(n.code,{children:`buildCreateValues()`}),` requires both inherited `,c.jsx(n.code,{children:`'code'`}),` and `,c.jsx(n.code,{children:`'name'`}),` when creating a record.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`readonly string[]`}),` — List of required create column names (`,c.jsx(n.code,{children:`['code', 'name']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`item.buildCreateValues({ code: 'origin:api' }) // throws ErrorCenterError (cms-verification:invalidName)
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmscodetable`,children:`CmsCodeTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsDbCodeTable`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt?`}),`, `,c.jsx(n.code,{children:`updatedAt?`}),`, `,c.jsx(n.code,{children:`code`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: PgColumn`}),` — Display name or translation key column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: PgColumn`}),` — Optional description column.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbcodeitemdata`,children:`CmsDbCodeItemData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsDbCodeData`}),` (`,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`updatedAt`}),`, `,c.jsx(n.code,{children:`code`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Display name or translation key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description: string | null`}),` — Optional description or `,c.jsx(n.code,{children:`null`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbAbstract<TTable>`}),` — Table binding (`,c.jsx(n.code,{children:`getBaseTable`}),`, `,c.jsx(n.code,{children:`getTableColumns`}),`), `,c.jsx(n.code,{children:`CmsDbInstance`}),` injection, and error handling.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbValuesAbstract<TTable>`}),` — Schema-driven payload filtering, validation, and post-processing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbItemAbstract<TTable, TData, TFilled>`}),` — Local snapshot, dirty tracking, and CRUD methods.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbTimestampAbstract<TTable, TData, TFilled>`}),` — Automatic `,c.jsx(n.code,{children:`createdAt`}),` and `,c.jsx(n.code,{children:`updatedAt`}),` management.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`systemStatus`}),` getter, synchronous setters (`,c.jsx(n.code,{children:`activate`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`softDelete`}),`), and enum validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`isSystem()`}),` guard, `,c.jsx(n.code,{children:`createdOrigin`}),` getter, cached `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOrigin`}),` lookup, enriched async `,c.jsx(n.code,{children:`toJSON()`}),`, and payload normalization.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbCodeAbstract<TTable, TData, TFilled>`}),` — Unique `,c.jsx(n.code,{children:`code`}),` getter, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`getWhereCode()`}),`, required `,c.jsx(n.code,{children:`'code'`}),` create enforcement, and `,c.jsx(n.code,{children:`code`}),` normalization/validation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbBasicInfoAbstract<TTable, TData, TFilled>`}),` — `,c.jsx(n.code,{children:`name`}),` and `,c.jsx(n.code,{children:`description`}),` getters, required `,c.jsx(n.code,{children:`'name'`}),` create enforcement, and normalization/validation.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};