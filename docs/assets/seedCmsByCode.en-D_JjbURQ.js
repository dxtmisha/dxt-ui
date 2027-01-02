import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsByCode - Generic Code-Indexed Table Seeding`}),`
`,c.jsx(t.h1,{id:`seedcmsbycode`,children:c.jsx(t.code,{children:`seedCmsByCode`})}),`
`,c.jsxs(t.p,{children:[`Generic helper that idempotently inserts records into any Drizzle table exposing a unique `,c.jsx(t.code,{children:`code`}),` column (`,c.jsx(t.code,{children:`CmsDbCodeTable`}),`) using `,c.jsx(t.code,{children:`onConflictDoNothing({ target: table.code })`}),` and returns all persisted rows matching the input codes.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Returns `,c.jsx(t.code,{children:`[]`}),` immediately without hitting the database when `,c.jsx(t.code,{children:`items`}),` is empty.`]}),`
`,c.jsxs(t.li,{children:[`Executes one batch `,c.jsx(t.code,{children:`.insert(table).values([...items]).onConflictDoNothing({ target: table.code })`}),` query.`]}),`
`,c.jsxs(t.li,{children:[`Deduplicates input `,c.jsx(t.code,{children:`code`}),` values via `,c.jsx(t.code,{children:`uniqueArray`}),` and selects all matching persisted records via `,c.jsx(t.code,{children:`inArray(table.code, codes)`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — Drizzle table schema exposing a unique `,c.jsx(t.code,{children:`code`}),` column.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: readonly TItem[]`}),` — Readonly list of insert records containing `,c.jsx(t.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TTable extends CmsDbCodeTable`}),` — Target Drizzle PostgreSQL table schema with `,c.jsx(t.code,{children:`id`}),` and unique `,c.jsx(t.code,{children:`code`}),` columns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TItem extends TTable['$inferInsert'] & { code: string } = TTable['$inferInsert'] & { code: string }`}),` — Insert payload type requiring `,c.jsx(t.code,{children:`code: string`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<TTable['$inferSelect'][]>`}),` — Persisted table rows whose `,c.jsx(t.code,{children:`code`}),` matches the input list.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createdOrigins, seedCmsByCode } from '@dxtmisha/cms-api'

const records = await seedCmsByCode(db, createdOrigins, [
  { code: 'system', name: 'System' },
  { code: 'api', name: 'API' }
])
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};