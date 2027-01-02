import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/getCmsBasicInfoColumns - Name and Description Columns`}),`
`,c.jsx(t.h1,{id:`getcmsbasicinfocolumns`,children:c.jsx(t.code,{children:`getCmsBasicInfoColumns`})}),`
`,c.jsxs(t.p,{children:[`Composes and returns the standard `,c.jsx(t.code,{children:`name`}),` and `,c.jsx(t.code,{children:`description`}),` column definitions for CMS PostgreSQL tables by combining `,c.jsx(t.code,{children:`getCmsNameColumn()`}),` and `,c.jsx(t.code,{children:`getCmsDescriptionColumn()`}),`. Matches the field contract expected by `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract`}),` (`,c.jsx(t.code,{children:`name: string`}),`, `,c.jsx(t.code,{children:`description: string | null`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` Drizzle column map containing:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name`}),` — Required non-null `,c.jsx(t.code,{children:`text('name').notNull()`}),` via `,c.jsx(t.code,{children:`getCmsNameColumn()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description`}),` — Optional nullable `,c.jsx(t.code,{children:`text('description')`}),` via `,c.jsx(t.code,{children:`getCmsDescriptionColumn()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { pgTable } from 'drizzle-orm/pg-core'
import { getCmsBaseColumns, getCmsBasicInfoColumns } from '@dxtmisha/cms-api'

export const categories = pgTable('categories', {
  ...getCmsBaseColumns(),
  ...getCmsBasicInfoColumns()
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};