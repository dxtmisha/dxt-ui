import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/4. Пользователи, роли и права`}),`
`,c.jsx(n.h1,{id:`пользователи-роли-и-права`,children:`Пользователи, роли и права`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` организует ролевую модель доступа (RBAC) и управление сущностями через пары классов `,c.jsx(n.strong,{children:`Item`}),` (запись) и `,c.jsx(n.strong,{children:`Manager`}),` (менеджер таблицы).`]}),`
`,c.jsx(n.h2,{id:`сущности-и-менеджеры`,children:`Сущности и менеджеры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пользователи`}),`: `,c.jsx(n.code,{children:`CmsUserItem`}),` / `,c.jsx(n.code,{children:`CmsUserManager`}),` — учётные записи, назначение ролей и публичная сериализация (без `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Роли`}),`: `,c.jsx(n.code,{children:`CmsRoleItem`}),` / `,c.jsx(n.code,{children:`CmsRoleManager`}),` — роли и привязанные права доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Права доступа`}),`: `,c.jsx(n.code,{children:`CmsPermissionItem`}),` / `,c.jsx(n.code,{children:`CmsPermissionManager`}),` — коды прав и их описания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Источники создания`}),`: `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` / `,c.jsx(n.code,{children:`CmsCreatedOriginManager`}),` — отслеживание источника создания (`,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`admin`}),` и т.д.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сессии`}),`: `,c.jsx(n.code,{children:`CmsSessionItem`}),` / `,c.jsx(n.code,{children:`CmsSessionManager`}),` — серверные записи сессий пользователей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`готовые-crud-функции-api`,children:`Готовые CRUD-функции API`}),`
`,c.jsx(n.p,{children:`Функции для управления ролями, правами и источниками создания:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Роли`}),`: `,c.jsx(n.code,{children:`apiCmsRoleList`}),`, `,c.jsx(n.code,{children:`apiCmsRoleGet`}),`, `,c.jsx(n.code,{children:`apiCmsRoleCreate`}),`, `,c.jsx(n.code,{children:`apiCmsRoleUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsRoleDelete`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Права доступа`}),`: `,c.jsx(n.code,{children:`apiCmsPermissionList`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionGet`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionCreate`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsPermissionDelete`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Источники создания`}),`: `,c.jsx(n.code,{children:`apiCmsCreatedOriginList`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginGet`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginCreate`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginUpdate`}),`, `,c.jsx(n.code,{children:`apiCmsCreatedOriginDelete`})]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { apiCmsRoleList, apiCmsRoleCreate } from '@dxtmisha/cms-api'

const roles = await apiCmsRoleList({ page: 1, limit: 20 })
const created = await apiCmsRoleCreate({ code: 'editor', name: 'Editor' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};