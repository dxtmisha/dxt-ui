import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/executeCmsApiPermission - Проверка прав доступа API`}),`
`,c.jsx(n.h1,{id:`executecmsapipermission`,children:c.jsx(n.code,{children:`executeCmsApiPermission`})}),`
`,c.jsxs(n.p,{children:[`Аутентифицирует текущего пользователя через `,c.jsx(n.code,{children:`CmsAuth.authenticate()`}),`, проверяет требуемые права доступа относительно него и выполняет `,c.jsx(n.code,{children:`callback(authResult)`}),` только при наличии доступа. Использует глобальную конфигурацию из `,c.jsx(n.code,{children:`CmsAuth.init()`}),` (без локального переопределения `,c.jsx(n.code,{children:`authConfig`}),`).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`При отсутствии или невалидности сессии возвращает `,c.jsx(n.code,{children:`{ status: 'error', code: 'unauthorized', message }`}),`.`]}),`
`,c.jsxs(n.li,{children:[`При недостатке прав выбрасывает `,c.jsx(n.code,{children:`cms-auth:forbidden`}),` и возвращает `,c.jsx(n.code,{children:`{ status: 'error', code: 'forbidden', message }`}),`.`]}),`
`,c.jsxs(n.li,{children:[`При успешной проверке вызывает `,c.jsx(n.code,{children:`callback(authResult)`}),` и возвращает его `,c.jsx(n.code,{children:`CmsApiResponse<TResult>`}),` напрямую без двойного оборачивания.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permission: CmsPermissionRequirement`}),` — правило проверки прав доступа:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — один обязательный код права (`,c.jsx(n.code,{children:`user.hasPermission`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly string[]`}),` — список допустимых кодов прав; достаточно любого совпадения (`,c.jsx(n.code,{children:`user.hasAnyPermission`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(user: CmsUserItem, authResult: CmsAuthAuthenticateResult) => boolean | Promise<boolean>`}),` — пользовательская синхронная или асинхронная функция проверки.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (authResult: CmsAuthAuthenticateResult) => Promise<CmsApiResponse<TResult>>`}),` — операция API, выполняемая после успешной проверки прав.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-типов`,children:`Ограничения типов`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TResult`}),` — тип данных внутри `,c.jsx(n.code,{children:`CmsApiResponse<TResult>`}),`, возвращаемого `,c.jsx(n.code,{children:`callback`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<TResult>>`}),` — результат выполнения `,c.jsx(n.code,{children:`callback`}),` или стандартный ответ с ошибкой (`,c.jsx(n.code,{children:`unauthorized`}),` / `,c.jsx(n.code,{children:`forbidden`}),`).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};