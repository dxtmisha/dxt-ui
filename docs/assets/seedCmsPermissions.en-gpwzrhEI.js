import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Functions/seedCmsPermissions - Default Permissions Seeding`}),`
`,c.jsx(n.h1,{id:`seedcmspermissions`,children:c.jsx(n.code,{children:`seedCmsPermissions`})}),`
`,c.jsxs(n.p,{children:[`Idempotently seeds the default CMS permissions (`,c.jsx(n.code,{children:`CMS_DEFAULT_PERMISSIONS`}),`) into the `,c.jsx(n.code,{children:`permissions`}),` table via `,c.jsx(n.code,{children:`seedCmsByCode`}),` and returns the persisted permission records.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — Typed Drizzle database instance or active transaction executor.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`customPermissions?: readonly CmsNewPermission[]`}),` — Optional custom records that extend or override the defaults.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — List of persisted permission records.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsPermissions } from '@dxtmisha/cms-api'

const permissionRows = await seedCmsPermissions(db)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};