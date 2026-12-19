import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/apiCmsAuthLogin - Вход пользователя Admin UI`}),`
`,c.jsx(n.h1,{id:`apicmsauthlogin`,children:c.jsx(n.code,{children:`apiCmsAuthLogin`})}),`
`,c.jsxs(n.p,{children:[`Аутентифицирует пользователя Admin UI по email или логину и паролю через `,c.jsx(n.code,{children:`CmsAuth.login()`}),`, создаёт непрозрачную серверную сессию с хранением SHA-256 хэша в PostgreSQL, устанавливает `,c.jsx(n.code,{children:`HttpOnly`}),` cookie через `,c.jsx(n.code,{children:`CookieStorage`}),` и оборачивает публичные данные пользователя и сессии в стандартный `,c.jsx(n.code,{children:`CmsApiResponse`}),`. Блокировки перебора (`,c.jsx(n.code,{children:`rateLimited`}),`), неверные данные (`,c.jsx(n.code,{children:`invalidCredentials`}),`) и неактивные аккаунты (`,c.jsx(n.code,{children:`accountInactive`}),`) автоматически преобразуются в `,c.jsx(n.code,{children:`CmsApiErrorResponse`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthLoginOptions`}),` — учётные данные входа и необязательные метаданные клиента:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`identifier: string`}),` — email или логин пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — пароль в открытом виде.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ipAddress?: string | null`}),` — необязательный IP-адрес клиента для лимитов и аудита сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userAgent?: string | null`}),` — необязательный заголовок User-Agent для отслеживания устройств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata?: Record<string, unknown>`}),` — необязательные метаданные создаваемой сессии.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`authConfig?: CmsAuthConfig`}),` — необязательные переопределения конфигурации `,c.jsx(n.code,{children:`CmsAuth`}),`, объединяемые с глобальными настройками из `,c.jsx(n.code,{children:`CmsAuth.init()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsApiResponse<CmsAuthSessionData>>`}),` — размеченное объединение:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiSuccessResponse<CmsAuthSessionData>`}),` (`,c.jsx(n.code,{children:`{ status: 'success', data }`}),`) с `,c.jsx(n.code,{children:`user`}),` (`,c.jsx(n.code,{children:`CmsUserJson`}),` без `,c.jsx(n.code,{children:`passwordHash`}),`) и `,c.jsx(n.code,{children:`session`}),` (`,c.jsx(n.code,{children:`CmsSessionPublic`}),` без `,c.jsx(n.code,{children:`tokenHash`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsApiErrorResponse`}),` (`,c.jsx(n.code,{children:`{ status: 'error', code, message }`}),`) при неверных учётных данных, срабатывании rate limit, неактивном аккаунте или ошибке БД.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { apiCmsAuthLogin } from '@dxtmisha/cms-api'

const result = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'StrongPassword123!',
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})

if (result.status === 'success') {
  console.log(result.data.user.email, result.data.session.expiresAt)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};