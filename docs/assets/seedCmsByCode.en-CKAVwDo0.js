import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/seedCmsByCode - Generic Code-Indexed Table Seeding`}),`
`,c.jsx(n.h1,{id:`seedcmsbycode`,children:c.jsx(n.code,{children:`seedCmsByCode`})}),`
`,c.jsxs(n.p,{children:[`Generic helper that idempotently inserts records into any Drizzle table exposing a unique `,c.jsx(n.code,{children:`code`}),` column (`,c.jsx(n.code,{children:`CmsDbCodeTable`}),`) using `,c.jsx(n.code,{children:`onConflictDoNothing({ target: table.code })`}),` and returns all persisted rows matching the input codes.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Returns `,c.jsx(n.code,{children:`[]`}),` immediately without hitting the database when `,c.jsx(n.code,{children:`items`}),` is empty.`]}),`
`,c.jsxs(n.li,{children:[`Executes one batch `,c.jsx(n.code,{children:`.insert(table).values([...items]).onConflictDoNothing({ target: table.code })`}),` query.`]}),`
`,c.jsxs(n.li,{children:[`Deduplicates input `,c.jsx(n.code,{children:`code`}),` values via `,c.jsx(n.code,{children:`uniqueArray`}),` and selects all matching persisted records via `,c.jsx(n.code,{children:`inArray(table.code, codes)`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — Drizzle table schema exposing a unique `,c.jsx(n.code,{children:`code`}),` column.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: readonly TItem[]`}),` — Readonly list of insert records containing `,c.jsx(n.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TTable extends CmsDbCodeTable`}),` — Target Drizzle PostgreSQL table schema with `,c.jsx(n.code,{children:`id`}),` and unique `,c.jsx(n.code,{children:`code`}),` columns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TItem extends TTable['$inferInsert'] & { code: string } = TTable['$inferInsert'] & { code: string }`}),` — Insert payload type requiring `,c.jsx(n.code,{children:`code: string`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<TTable['$inferSelect'][]>`}),` — Persisted table rows whose `,c.jsx(n.code,{children:`code`}),` matches the input list.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createdOrigins, seedCmsByCode } from '@dxtmisha/cms-api'

const records = await seedCmsByCode(db, createdOrigins, [
  { code: 'system', name: 'System' },
  { code: 'api', name: 'API' }
])
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};