import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Functions/seedCmsRelationByCode - Idempotent Relation Seeding by Code`}),`
`,c.jsx(n.h1,{id:`seedcmsrelationbycode`,children:c.jsx(n.code,{children:`seedCmsRelationByCode`})}),`
`,c.jsxs(n.p,{children:[`Idempotently links source entity identifiers (`,c.jsx(n.code,{children:`sourceId`}),`) with code-indexed target records (`,c.jsx(n.code,{children:`code`}),`) through a many-to-many junction table in PostgreSQL. Resolves junction column property keys via `,c.jsx(n.code,{children:`toColumnKey`}),`, fetches matching target record IDs in one batch query, deduplicates pairs, and inserts links with `,c.jsx(n.code,{children:`onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Extracts and deduplicates all `,c.jsx(n.code,{children:`targetCodes`}),` from `,c.jsx(n.code,{children:`options.links`}),`; returns early if no codes are provided.`]}),`
`,c.jsxs(n.li,{children:[`Resolves the TypeScript property keys of `,c.jsx(n.code,{children:`sourceColumn`}),` and `,c.jsx(n.code,{children:`targetColumn`}),` on `,c.jsx(n.code,{children:`relationTable`}),` via `,c.jsx(n.code,{children:`toColumnKey`}),`, exiting safely if either column does not belong to `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Queries `,c.jsx(n.code,{children:`targetTable`}),` once using `,c.jsx(n.code,{children:`inArray(targetTable.code, targetCodes)`}),` to map each `,c.jsx(n.code,{children:`code`}),` to its numeric `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Builds deduplicated junction row objects (skipping unresolved target codes) and executes a single batch `,c.jsx(n.code,{children:`.insert(relationTable).values(rows).onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>`}),` — Relation seeding configuration:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: TRelationTable`}),` — Junction relation table schema.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — Source entity ID column defined on `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — Target entity ID column defined on `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — Target entity table exposing `,c.jsx(n.code,{children:`id`}),` and `,c.jsx(n.code,{children:`code`}),` columns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`links: readonly CmsSeedRelationByCodeLink[]`}),` — List of link entries pairing `,c.jsx(n.code,{children:`sourceId: number`}),` with `,c.jsx(n.code,{children:`targetCodes: readonly string[]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TRelationTable extends PgTable = PgTable`}),` — Junction table schema extending Drizzle `,c.jsx(n.code,{children:`PgTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TTargetTable extends CmsDbCodeTable = CmsDbCodeTable`}),` — Target entity table schema exposing `,c.jsx(n.code,{children:`id`}),` and unique `,c.jsx(n.code,{children:`code`}),` columns.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — Resolves once all valid relation rows are inserted or ignored on conflict.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsRelationByCode } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};