import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/3. Аутентификация и сессии`}),`
`,c.jsx(n.h1,{id:`аутентификация-и-сессии`,children:`Аутентификация и сессии`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` включает полноценную серверную систему сессионной аутентификации для Admin UI, не привязанную к конкретному HTTP-фреймворку.`]}),`
`,c.jsx(n.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuth`})}),`: Основной оркестратор, расширяющий `,c.jsx(n.code,{children:`CmsAuthSession`}),` проверкой учётных данных и глобальными настройками (`,c.jsx(n.code,{children:`CmsAuth.init()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthSession`})}),`: Создание сессий, скользящее продление срока жизни, разрешение сессии, список активных устройств и отзыв.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthCredentials`})}),`: Проверка email/логина и пароля через `,c.jsx(n.code,{children:`CmsPassword`}),` с защитой от перебора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthRateLimiter`})}),`: Учёт неудачных попыток входа и временных блокировок через `,c.jsx(n.code,{children:`CmsStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthToken`})}),`: Генерация непрозрачных 256-битных токенов (в БД хранятся только их SHA-256 хэши).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`CmsAuthCookie`})}),`: Чтение, запись и очистка `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` cookie через `,c.jsx(n.code,{children:`CookieStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`готовые-api-функции`,children:`Готовые API-функции`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogin`}),` — проверяет логин/пароль, создаёт сессию и устанавливает cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthMe`}),` — определяет текущего пользователя и активную сессию по cookie или явному токену.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogout`}),` — отзывает текущую сессию и очищает cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthLogoutAll`}),` — отзывает все активные сессии пользователя (с опцией `,c.jsx(n.code,{children:`keepCurrent`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthSessionList`}),` — возвращает список активных сессий пользователя (с флагом `,c.jsx(n.code,{children:`isCurrent`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiCmsAuthSessionRevoke`}),` — отзывает конкретную сессию, принадлежащую текущему пользователю.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-ts`,children:`import { apiCmsAuthLogin, apiCmsAuthMe, apiCmsAuthLogout } from '@dxtmisha/cms-api'

const loginResponse = await apiCmsAuthLogin({
  identifier: 'admin@example.com',
  password: 'secret'
})

const meResponse = await apiCmsAuthMe()
await apiCmsAuthLogout()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};