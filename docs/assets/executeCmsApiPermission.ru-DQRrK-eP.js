import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiPermission - Проверка прав доступа API`}),`
`,c.jsx(t.h1,{id:`executecmsapipermission`,children:c.jsx(t.code,{children:`executeCmsApiPermission`})}),`
`,c.jsxs(t.p,{children:[`Аутентифицирует текущего пользователя через `,c.jsx(t.code,{children:`CmsAuth.authenticate()`}),`, проверяет требуемые права доступа относительно него и выполняет `,c.jsx(t.code,{children:`callback(authResult)`}),` только при наличии доступа. Использует глобальную конфигурацию из `,c.jsx(t.code,{children:`CmsAuth.init()`}),` (без локального переопределения `,c.jsx(t.code,{children:`authConfig`}),`).`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`При отсутствии или невалидности сессии возвращает `,c.jsx(t.code,{children:`{ status: 'error', code: 'unauthorized', message }`}),`.`]}),`
`,c.jsxs(t.li,{children:[`При недостатке прав выбрасывает `,c.jsx(t.code,{children:`cms-auth:forbidden`}),` и возвращает `,c.jsx(t.code,{children:`{ status: 'error', code: 'forbidden', message }`}),`.`]}),`
`,c.jsxs(t.li,{children:[`При успешной проверке вызывает `,c.jsx(t.code,{children:`callback(authResult)`}),` и возвращает его `,c.jsx(t.code,{children:`CmsApiResponse<TResult>`}),` напрямую без двойного оборачивания.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permission: CmsPermissionRequirement`}),` — правило проверки прав доступа:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string`}),` — один обязательный код права (`,c.jsx(t.code,{children:`user.hasPermission`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly string[]`}),` — список допустимых кодов прав; достаточно любого совпадения (`,c.jsx(t.code,{children:`user.hasAnyPermission`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>`}),` — пользовательская синхронная или асинхронная функция проверки.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>`}),` — операция API, выполняемая после успешной проверки прав.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-типов`,children:`Ограничения типов`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TResult`}),` — тип данных внутри `,c.jsx(t.code,{children:`CmsApiResponse<TResult>`}),`, возвращаемого `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — результат выполнения `,c.jsx(t.code,{children:`callback`}),` или стандартный ответ с ошибкой (`,c.jsx(t.code,{children:`unauthorized`}),` / `,c.jsx(t.code,{children:`forbidden`}),`).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  CmsRoleManager,
  executeCmsApiListCreatedOrigin,
  executeCmsApiPermission,
  getCmsAdminPermissions
} from '@dxtmisha/cms-api'

// 1. Список прав администратора
const rolesResponse = await executeCmsApiPermission(
  getCmsAdminPermissions(),
  () => executeCmsApiListCreatedOrigin(database => new CmsRoleManager(database))
)

// 2. Один код права доступа
const singleResponse = await executeCmsApiPermission(
  'content:read',
  async authResult => ({
    status: 'success',
    data: { userId: authResult.data.user.id }
  })
)

// 3. Пользовательская асинхронная проверка
const customResponse = await executeCmsApiPermission(
  async user => await user.hasRole('editor'),
  async () => ({ status: 'success', data: true })
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};