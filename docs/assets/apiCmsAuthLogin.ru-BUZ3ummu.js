import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthLogin - Вход пользователя Admin UI`}),`
`,c.jsx(t.h1,{id:`apicmsauthlogin`,children:c.jsx(t.code,{children:`apiCmsAuthLogin`})}),`
`,c.jsxs(t.p,{children:[`Аутентифицирует пользователя Admin UI по email или логину и паролю через `,c.jsx(t.code,{children:`CmsAuth.login()`}),`, создаёт непрозрачную серверную сессию с хранением SHA-256 хэша в PostgreSQL, устанавливает `,c.jsx(t.code,{children:`HttpOnly`}),` cookie через `,c.jsx(t.code,{children:`CookieStorage`}),` и оборачивает публичные данные пользователя и сессии в стандартный `,c.jsx(t.code,{children:`CmsApiResponse`}),`. Блокировки перебора (`,c.jsx(t.code,{children:`rateLimited`}),`), неверные данные (`,c.jsx(t.code,{children:`invalidCredentials`}),`) и неактивные аккаунты (`,c.jsx(t.code,{children:`accountInactive`}),`) автоматически преобразуются в `,c.jsx(t.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthLoginOptions`}),` — учётные данные входа и необязательные метаданные клиента:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`identifier: string`}),` — email или логин пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — пароль в открытом виде.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ipAddress?: string | null`}),` — необязательный IP-адрес клиента для лимитов и аудита сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userAgent?: string | null`}),` — необязательный заголовок User-Agent для отслеживания устройств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные метаданные создаваемой сессии.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(t.code,{children:`{ status: 'success', data }`}),`) с `,c.jsx(t.code,{children:`user`}),` (`,c.jsx(t.code,{children:`CmsUserJson`}),` без `,c.jsx(t.code,{children:`passwordHash`}),`) и `,c.jsx(t.code,{children:`session`}),` (`,c.jsx(t.code,{children:`CmsSessionPublic`}),` без `,c.jsx(t.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(t.code,{children:`{ status: 'error', code, message }`}),`) при неверных учётных данных, срабатывании rate limit, неактивном аккаунте или ошибке БД.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { apiCmsAuthLogin } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.session.expiresAt)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};