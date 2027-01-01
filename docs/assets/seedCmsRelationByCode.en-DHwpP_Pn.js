import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsRelationByCode - Idempotent Relation Seeding by Code`}),`
`,c.jsx(t.h1,{id:`seedcmsrelationbycode`,children:c.jsx(t.code,{children:`seedCmsRelationByCode`})}),`
`,c.jsxs(t.p,{children:[`Idempotently links source entity identifiers (`,c.jsx(t.code,{children:`sourceId`}),`) with code-indexed target records (`,c.jsx(t.code,{children:`code`}),`) through a many-to-many junction table in PostgreSQL. Resolves junction column property keys via `,c.jsx(t.code,{children:`toColumnKey`}),`, fetches matching target record IDs in one batch query, deduplicates pairs, and inserts links with `,c.jsx(t.code,{children:`onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Extracts and deduplicates all `,c.jsx(t.code,{children:`targetCodes`}),` from `,c.jsx(t.code,{children:`options.links`}),`; returns early if no codes are provided.`]}),`
`,c.jsxs(t.li,{children:[`Resolves the TypeScript property keys of `,c.jsx(t.code,{children:`sourceColumn`}),` and `,c.jsx(t.code,{children:`targetColumn`}),` on `,c.jsx(t.code,{children:`relationTable`}),` via `,c.jsx(t.code,{children:`toColumnKey`}),`, exiting safely if either column does not belong to `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Queries `,c.jsx(t.code,{children:`targetTable`}),` once using `,c.jsx(t.code,{children:`inArray(targetTable.code, targetCodes)`}),` to map each `,c.jsx(t.code,{children:`code`}),` to its numeric `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Builds deduplicated junction row objects (skipping unresolved target codes) and executes a single batch `,c.jsx(t.code,{children:`.insert(relationTable).values(rows).onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>`}),` — Relation seeding configuration:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: TRelationTable`}),` — Junction relation table schema.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — Source entity ID column defined on `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — Target entity ID column defined on `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — Target entity table exposing `,c.jsx(t.code,{children:`id`}),` and `,c.jsx(t.code,{children:`code`}),` columns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`links: readonly CmsSeedRelationByCodeLink[]`}),` — List of link entries pairing `,c.jsx(t.code,{children:`sourceId: number`}),` with `,c.jsx(t.code,{children:`targetCodes: readonly string[]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TRelationTable extends PgTable = PgTable`}),` — Junction table schema extending Drizzle `,c.jsx(t.code,{children:`PgTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TTargetTable extends CmsDbCodeTable = CmsDbCodeTable`}),` — Target entity table schema exposing `,c.jsx(t.code,{children:`id`}),` and unique `,c.jsx(t.code,{children:`code`}),` columns.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — Resolves once all valid relation rows are inserted or ignored on conflict.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsRelationByCode } from '@dxtmisha/cms-api'

await db.transaction(async (tx) => {
  await seedCmsRelationByCode(tx, {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions,
    links: [
      { sourceId: adminRole.id, targetCodes: ['users:read', 'users:write'] },
      { sourceId: viewerRole.id, targetCodes: ['users:read'] }
    ]
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};