import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsDbListCreatedOriginAbstract - Created Origin List Filter (Abstract)`}),`
`,c.jsx(n.h1,{id:`cmsdblistcreatedoriginabstract-class`,children:`CmsDbListCreatedOriginAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` that adds normalized `,c.jsx(n.code,{children:`createdOrigin`}),` code filtering for CMS entity list managers whose items extend `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized Origin Filter State`}),` — normalizes incoming codes via `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(createdOrigin, false)`}),` and clears empty or invalid inputs to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Table Column Guard`}),` — checks whether `,c.jsx(n.code,{children:`this.getBaseTable().createdOrigin`}),` exists before generating equality predicates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Composable WHERE & Reset`}),` — overrides `,c.jsx(n.code,{children:`getWhereCondition()`}),` via `,c.jsx(n.code,{children:`combineWhereConditions()`}),` to combine `,c.jsx(n.code,{children:`super.getWhereCondition()`}),` (base `,c.jsx(n.code,{children:`WHERE`}),`, `,c.jsx(n.code,{children:`search`}),`, and `,c.jsx(n.code,{children:`systemStatus`}),`) with `,c.jsx(n.code,{children:`getCreatedOriginCondition()`}),`, and overrides `,c.jsx(n.code,{children:`reset()`}),` to clear `,c.jsx(n.code,{children:`createdOrigin`}),` with all inherited query state.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`getcreatedorigin`,children:c.jsx(n.code,{children:`getCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Returns the active normalized `,c.jsx(n.code,{children:`createdOrigin`}),` filter code, or `,c.jsx(n.code,{children:`undefined`}),` when unfiltered.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Active creation origin filter code or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const origin = list.getCreatedOrigin()
`})}),`
`,c.jsx(n.h4,{id:`getwherecondition`,children:c.jsx(n.code,{children:`getWhereCondition`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract.getWhereCondition()`}),` to combine base conditions, `,c.jsx(n.code,{children:`search`}),`, and `,c.jsx(n.code,{children:`systemStatus`}),` with `,c.jsx(n.code,{children:`eq(this.getBaseTable().createdOrigin, this.createdOrigin)`}),` when set.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — Combined SQL predicate or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const where = list.setCreatedOrigin('seed-admin').getWhereCondition()
`})}),`
`,c.jsx(n.h4,{id:`setcreatedorigin`,children:c.jsx(n.code,{children:`setCreatedOrigin`})}),`
`,c.jsxs(n.p,{children:[`Sets and normalizes the `,c.jsx(n.code,{children:`createdOrigin`}),` filter code via `,c.jsx(n.code,{children:`CmsVerification.normalizeCode()`}),`, or resets it to `,c.jsx(n.code,{children:`undefined`}),` when empty or invalid.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdOrigin?: string`}),` — Target creation origin code filter.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const seededItems = await list
  .setCreatedOrigin('seed-admin')
  .setSystemStatus(CmsSystemStatus.active)
  .setPage(1, 20)
  .getList()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Resets the active `,c.jsx(n.code,{children:`createdOrigin`}),` filter to `,c.jsx(n.code,{children:`undefined`}),` and calls `,c.jsx(n.code,{children:`super.reset()`}),` to clear `,c.jsx(n.code,{children:`systemStatus`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`whereConditions`}),`, `,c.jsx(n.code,{children:`orderBy`}),`, pagination, and column projection.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current list instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`list.reset()
`})}),`
`,c.jsx(n.h3,{id:`protected-hooks`,children:`Protected Hooks`}),`
`,c.jsx(n.h4,{id:`getcreatedorigincondition`,children:c.jsx(n.code,{children:`getCreatedOriginCondition`})}),`
`,c.jsxs(n.p,{children:[`Builds a Drizzle `,c.jsx(n.code,{children:`eq(...)`}),` predicate for `,c.jsx(n.code,{children:`this.createdOrigin`}),`, or returns `,c.jsx(n.code,{children:`undefined`}),` when unfiltered or when the table has no `,c.jsx(n.code,{children:`createdOrigin`}),` column.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SQL | undefined`}),` — SQL equality predicate or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const originPredicate = this.getCreatedOriginCondition()
`})}),`
`,c.jsx(n.h2,{id:`inheritance-hierarchy`,children:`Inheritance Hierarchy`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSearchAbstract<TTable>`}),` — `,c.jsx(n.code,{children:`WHERE`}),` composition and case-insensitive text search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListAbstract<TTable, TData, TItem, TListRow>`}),` — Query execution, wrapping, and `,c.jsx(n.code,{children:`toJSONList()`}),` envelopes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(n.code,{children:`systemStatus`}),` filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDbListCreatedOriginAbstract<TTable, TData, TItem, TListRow>`}),` — `,c.jsx(n.code,{children:`createdOrigin`}),` filtering (`,c.jsx(n.code,{children:`getCreatedOrigin`}),`, `,c.jsx(n.code,{children:`setCreatedOrigin`}),`, `,c.jsx(n.code,{children:`reset`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};