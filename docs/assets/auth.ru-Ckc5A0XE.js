import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/3. Аутентификация и сессии`}),`
`,c.jsx(t.h1,{id:`аутентификация-и-сессии`,children:`Аутентификация и сессии`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` включает полноценную серверную систему сессионной аутентификации для Admin UI, не привязанную к конкретному HTTP-фреймворку.`]}),`
`,c.jsx(t.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuth`})}),`: Основной оркестратор, расширяющий `,c.jsx(t.code,{children:`CmsAuthSession`}),` проверкой учётных данных и глобальными настройками (`,c.jsx(t.code,{children:`CmsAuth.init()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthSession`})}),`: Создание сессий, скользящее продление срока жизни, разрешение сессии, список активных устройств и отзыв.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthCredentials`})}),`: Проверка email/логина и пароля через `,c.jsx(t.code,{children:`CmsPassword`}),` с защитой от перебора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthRateLimiter`})}),`: Учёт неудачных попыток входа и временных блокировок через `,c.jsx(t.code,{children:`CmsStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthToken`})}),`: Генерация непрозрачных 256-битных токенов (в БД хранятся только их SHA-256 хэши).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`CmsAuthCookie`})}),`: Чтение, запись и очистка `,c.jsx(t.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookie через `,c.jsx(t.code,{children:`CookieStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`готовые-api-функции`,children:`Готовые API-функции`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogin`}),` — проверяет логин/пароль, создаёт сессию и устанавливает cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthMe`}),` — определяет текущего пользователя и активную сессию по cookie или явному токену.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogout`}),` — отзывает текущую сессию и очищает cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthLogoutAll`}),` — отзывает все активные сессии пользователя (с опцией `,c.jsx(t.code,{children:`keepCurrent`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthSessionList`}),` — возвращает список активных сессий пользователя (с флагом `,c.jsx(t.code,{children:`isCurrent`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiCmsAuthSessionRevoke`}),` — отзывает конкретную сессию, принадлежащую текущему пользователю.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-ts`,children:`import { apiCmsAuthLogin, apiCmsAuthMe, apiCmsAuthLogout } from '@dxtmisha/cms-api'

const loginResponse = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret'
})

const meResponse = await apiCmsAuthMe()
await apiCmsAuthLogout()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};