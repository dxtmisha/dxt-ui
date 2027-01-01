import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/4. Пользователи, роли и права`}),`
`,c.jsx(t.h1,{id:`пользователи-роли-и-права`,children:`Пользователи, роли и права`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` организует ролевую модель доступа (RBAC) и управление сущностями через пары классов `,c.jsx(t.strong,{children:`Item`}),` (запись) и `,c.jsx(t.strong,{children:`Manager`}),` (менеджер таблицы).`]}),`
`,c.jsx(t.h2,{id:`сущности-и-менеджеры`,children:`Сущности и менеджеры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пользователи`}),`: `,c.jsx(t.code,{children:`CmsUserItem`}),` / `,c.jsx(t.code,{children:`CmsUserManager`}),` — учётные записи, назначение ролей и публичная сериализация (без `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Роли`}),`: `,c.jsx(t.code,{children:`CmsRoleItem`}),` / `,c.jsx(t.code,{children:`CmsRoleManager`}),` — роли и привязанные права доступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Права доступа`}),`: `,c.jsx(t.code,{children:`CmsPermissionItem`}),` / `,c.jsx(t.code,{children:`CmsPermissionManager`}),` — коды прав и их описания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Источники создания`}),`: `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(t.code,{children:`CmsCreatedOriginManager`}),` — отслеживание источника создания (`,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`admin`}),` и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сессии`}),`: `,c.jsx(t.code,{children:`CmsSessionItem`}),` / `,c.jsx(t.code,{children:`CmsSessionManager`}),` — серверные записи сессий пользователей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`готовые-crud-функции-api`,children:`Готовые CRUD-функции API`}),`
`,c.jsx(t.p,{children:`Функции для управления ролями, правами и источниками создания:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Роли`}),`: `,c.jsx(t.code,{children:`apiCmsRoleList`}),`, `,c.jsx(t.code,{children:`apiCmsRoleGet`}),`, `,c.jsx(t.code,{children:`apiCmsRoleCreate`}),`, `,c.jsx(t.code,{children:`apiCmsRoleUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsRoleDelete`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Права доступа`}),`: `,c.jsx(t.code,{children:`apiCmsPermissionList`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionGet`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionCreate`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsPermissionDelete`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Источники создания`}),`: `,c.jsx(t.code,{children:`apiCmsCreatedOriginList`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginGet`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginCreate`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginUpdate`}),`, `,c.jsx(t.code,{children:`apiCmsCreatedOriginDelete`})]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { apiCmsRoleList, apiCmsRoleCreate } from '@dxtmisha/cms-api'

const roles = await apiCmsRoleList({ page: 1, limit: 20 })
const created = await apiCmsRoleCreate({ code: 'editor', name: 'Editor' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};