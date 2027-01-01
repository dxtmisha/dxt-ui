import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/getCmsAdminPermissions - Коды прав администратора API`}),`
`,c.jsx(t.h1,{id:`getcmsadminpermissions`,children:c.jsx(t.code,{children:`getCmsAdminPermissions`})}),`
`,c.jsxs(t.p,{children:[`Возвращает неизменяемый список кодов прав доступа, дающих полный административный доступ к API (`,c.jsx(t.code,{children:`['admin:all', 'admin:super']`}),`). Предназначена для передачи в `,c.jsx(t.code,{children:`executeCmsApiPermission()`}),` в административных эндпоинтах (`,c.jsx(t.code,{children:`roles`}),`, `,c.jsx(t.code,{children:`permissions`}),`, `,c.jsx(t.code,{children:`created-origins`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`readonly string[]`}),` — кортеж только для чтения `,c.jsx(t.code,{children:`['admin:all', 'admin:super']`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsRoleItem,
  executeCmsApiDelete,
  executeCmsApiPermission,
  getCmsAdminPermissions
} from '@dxtmisha/cms-api'

const result = await executeCmsApiPermission(
  getCmsAdminPermissions(),
  () => executeCmsApiDelete(database => new CmsRoleItem(undefined, database), { id: 5 })
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};