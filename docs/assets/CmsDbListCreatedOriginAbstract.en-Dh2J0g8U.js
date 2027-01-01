import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListCreatedOriginAbstract - Created Origin List Filter (Abstract)`}),`
`,c.jsx(t.h1,{id:`cmsdblistcreatedoriginabstract-class`,children:`CmsDbListCreatedOriginAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` that adds normalized `,c.jsx(t.code,{children:`createdOrigin`}),` code filtering for CMS entity list managers whose items extend `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized Origin Filter State`}),` — normalizes incoming codes via `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(createdOrigin, false)`}),` and clears empty or invalid inputs to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Table Column Guard`}),` — checks whether `,c.jsx(t.code,{children:`this.getBaseTable().createdOrigin`}),` exists before generating equality predicates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Composable WHERE & Reset`}),` — overrides `,c.jsx(t.code,{children:`getWhereCondition()`}),` via `,c.jsx(t.code,{children:`combineWhereConditions()`}),` to combine `,c.jsx(t.code,{children:`super.getWhereCondition()`}),` (base `,c.jsx(t.code,{children:`WHERE`}),`, `,c.jsx(t.code,{children:`search`}),`, and `,c.jsx(t.code,{children:`systemStatus`}),`) with `,c.jsx(t.code,{children:`getCreatedOriginCondition()`}),`, and overrides `,c.jsx(t.code,{children:`reset()`}),` to clear `,c.jsx(t.code,{children:`createdOrigin`}),` with all inherited query state.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`getcreatedorigin`,children:c.jsx(t.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Returns the active normalized `,c.jsx(t.code,{children:`createdOrigin`}),` filter code, or `,c.jsx(t.code,{children:`undefined`}),` when unfiltered.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — Active creation origin filter code or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const origin = list.getCreatedOrigin()
`})}),`
`,c.jsx(t.h4,{id:`getwherecondition`,children:c.jsx(t.code,{children:`getWhereCondition`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract.getWhereCondition()`}),` to combine base conditions, `,c.jsx(t.code,{children:`search`}),`, and `,c.jsx(t.code,{children:`systemStatus`}),` with `,c.jsx(t.code,{children:`eq(this.getBaseTable().createdOrigin, this.createdOrigin)`}),` when set.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — Combined SQL predicate or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const where = list.setCreatedOrigin('seed-admin').getWhereCondition()
`})}),`
`,c.jsx(t.h4,{id:`setcreatedorigin`,children:c.jsx(t.code,{children:`setCreatedOrigin`})}),`
`,c.jsxs(t.p,{children:[`Sets and normalizes the `,c.jsx(t.code,{children:`createdOrigin`}),` filter code via `,c.jsx(t.code,{children:`CmsVerification.normalizeCode()`}),`, or resets it to `,c.jsx(t.code,{children:`undefined`}),` when empty or invalid.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdOrigin?: string`}),` — Target creation origin code filter.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const seededItems = await list
  .setCreatedOrigin('seed-admin')
  .setSystemStatus(CmsSystemStatus.active)
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Resets the active `,c.jsx(t.code,{children:`createdOrigin`}),` filter to `,c.jsx(t.code,{children:`undefined`}),` and calls `,c.jsx(t.code,{children:`super.reset()`}),` to clear `,c.jsx(t.code,{children:`systemStatus`}),`, `,c.jsx(t.code,{children:`search`}),`, `,c.jsx(t.code,{children:`whereConditions`}),`, `,c.jsx(t.code,{children:`orderBy`}),`, pagination, and column projection.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(t.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(t.h4,{id:`getcreatedorigincondition`,children:c.jsx(t.code,{children:`getCreatedOriginCondition`})}),`
`,c.jsxs(t.p,{children:[`Builds a Drizzle `,c.jsx(t.code,{children:`eq(...)`}),` predicate for `,c.jsx(t.code,{children:`this.createdOrigin`}),`, or returns `,c.jsx(t.code,{children:`undefined`}),` when unfiltered or when the table has no `,c.jsx(t.code,{children:`createdOrigin`}),` column.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SQL | undefined`}),` — SQL equality predicate or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const originPredicate = this.getCreatedOriginCondition()
`})}),`
`,c.jsx(t.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — `,c.jsx(t.code,{children:`WHERE`}),` composition and case-insensitive text search.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Query execution, wrapping, and `,c.jsx(t.code,{children:`toJSONList()`}),` envelopes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(t.code,{children:`systemStatus`}),` filtering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(t.code,{children:`createdOrigin`}),` filtering (`,c.jsx(t.code,{children:`getCreatedOrigin`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin`}),`, `,c.jsx(t.code,{children:`reset`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};