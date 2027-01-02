import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsMetadataColumn - JSONB Metadata Column`}),`
`,c.jsx(t.h1,{id:`getcmsmetadatacolumn`,children:c.jsx(t.code,{children:`getCmsMetadataColumn`})}),`
`,c.jsxs(t.p,{children:[`Returns the standard `,c.jsx(t.code,{children:`metadata`}),` JSONB column definition (`,c.jsx(t.code,{children:`jsonb('metadata').$type<TMetadata>().notNull().default({} as TMetadata)`}),`) with strong generic typing for CMS PostgreSQL tables.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TMetadata extends Record<string, unknown> = Record<string, unknown>`}),` — Structured metadata shape stored inside the JSONB column.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata`}),` — Non-null JSONB column defaulting to `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsMetadataColumn } from '@dxtmisha/cms-api'

interface PostMeta extends Record<string, unknown> {
  locale: string
}

export const posts = pgTable('posts', {
  ...getCmsBaseColumns(),
  ...getCmsMetadataColumn<PostMeta>()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};