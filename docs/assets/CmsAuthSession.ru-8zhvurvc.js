import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthSession - Жизненный цикл серверной сессии`}),`
`,c.jsx(n.h1,{id:`класс-cmsauthsession`,children:`Класс CmsAuthSession`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsAuthSession`}),` — это `,c.jsx(n.strong,{children:`менеджер жизненного цикла серверных сессий`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он объединяет `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, `,c.jsx(n.code,{children:`CmsAuthToken`}),`, `,c.jsx(n.code,{children:`CmsSessionItem`}),`, `,c.jsx(n.code,{children:`CmsSessionManager`}),` и `,c.jsx(n.code,{children:`CmsUserItem`}),` для создания непрозрачных сессий, их разрешения по cookie или явному токену, скользящего продления (`,c.jsx(n.code,{children:`touch`}),`), получения списка активных устройств, выхода с одного или всех устройств и отзыва сессий с защитой от IDOR.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание сессий независимо от пароля`}),` — `,c.jsx(n.code,{children:`create(userItem)`}),` выпускает непрозрачный 256-битный токен и устанавливает `,c.jsx(n.code,{children:`HttpOnly`}),` cookie для любого проверенного `,c.jsx(n.code,{children:`CmsUserItem`}),` (подходит для входа по паролю, OAuth/SSO, Passkeys и 2FA).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Скользящее продление с настраиваемым порогом`}),` — продлевает `,c.jsx(n.code,{children:`expiresAt`}),` и обновляет cookie при достижении `,c.jsx(n.code,{children:`slidingRefreshThresholdMs`}),` (включая `,c.jsx(n.code,{children:`0`}),` для продления при каждом запросе) или пропускает при `,c.jsx(n.code,{children:`slidingExpiration: false`}),` / `,c.jsx(n.code,{children:`skipTouch: true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка активности пользователя`}),` — `,c.jsx(n.code,{children:`resolve()`}),` и `,c.jsx(n.code,{children:`authenticate()`}),` проверяют как валидность сессии, так и `,c.jsx(n.code,{children:`userItem.isActive()`}),`, мгновенно отклоняя заблокированные и приостановленные аккаунты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от IDOR при управлении сессиями`}),` — `,c.jsx(n.code,{children:`revokeSession(userId, sessionId)`}),` проверяет владельца (`,c.jsx(n.code,{children:`notFound`}),` / `,c.jsx(n.code,{children:`forbidden`}),`), а `,c.jsx(n.code,{children:`logoutAll(userId, excludeSessionId?)`}),` поддерживает выход со всех устройств с опциональным сохранением текущей сессии.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthSession(
  cookie?: CmsAuthCookie,
  config?: CmsAuthSessionConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookie: CmsAuthCookie = new CmsAuthCookie()`}),` — транспорт cookie для чтения, записи и очистки токенов сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: CmsAuthSessionConfig = {}`}),` — настройки времени жизни (`,c.jsx(n.code,{children:`sessionTtlMs`}),`, по умолчанию 7 дней) и скользящего продления (`,c.jsx(n.code,{children:`slidingExpiration`}),`, `,c.jsx(n.code,{children:`slidingRefreshThresholdMs`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`создание-и-разрешение-сессии`,children:`Создание и разрешение сессии`}),`
`,c.jsx(n.h4,{id:`create`,children:c.jsx(n.code,{children:`create`})}),`
`,c.jsxs(n.p,{children:[`Генерирует новый непрозрачный токен через `,c.jsx(n.code,{children:`CmsAuthToken`}),`, сохраняет его SHA-256 хэш в `,c.jsx(n.code,{children:`CmsSessionItem`}),`, при необходимости обновляет `,c.jsx(n.code,{children:`userItem.lastLoginAt`}),`, записывает cookie через `,c.jsx(n.code,{children:`CmsAuthCookie`}),` и возвращает публичные данные аутентификации.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userItem: CmsUserItem`}),` — проверенная активная сущность пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthSessionCreateOptions = {}`}),` — необязательные `,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, `,c.jsx(n.code,{children:`metadata`}),` и флаг `,c.jsx(n.code,{children:`updateLastLogin`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — текущая опорная дата.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthLoginResult>`}),` — созданные `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`session`}),` и безопасный JSON `,c.jsx(n.code,{children:`data`}),` (без `,c.jsx(n.code,{children:`tokenHash`}),` и `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie, CmsAuthSession } from '@dxtmisha/cms-api'

const sessions = new CmsAuthSession(new CmsAuthCookie('cms_session'))
const result = await sessions.create(userItem, {
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(n.h4,{id:`resolve`,children:c.jsx(n.code,{children:`resolve`})}),`
`,c.jsxs(n.p,{children:[`Разрешает активную аутентифицированную сессию из `,c.jsx(n.code,{children:`CmsAuthCookie`}),` или `,c.jsx(n.code,{children:`options.token`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` при её отсутствии, истечении, отзыве или неактивности пользователя. При необходимости продлевает скользящую сессию.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные явный `,c.jsx(n.code,{children:`token`}),` и флаг `,c.jsx(n.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthAuthenticateResult | undefined>`}),` — результат аутентификации или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h4,{id:`authenticate`,children:c.jsx(n.code,{children:`authenticate`})}),`
`,c.jsxs(n.p,{children:[`Аналогичен `,c.jsx(n.code,{children:`resolve()`}),`, но выбрасывает `,c.jsx(n.code,{children:`cms-auth:unauthorized`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`, если действительная активная сессия не найдена.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные явный `,c.jsx(n.code,{children:`token`}),` и флаг `,c.jsx(n.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthAuthenticateResult>`}),` — аутентифицированные `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`session`}),` и публичные JSON-данные `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsx(n.h3,{id:`отзыв-и-инспекция`,children:`Отзыв и инспекция`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCookie(): CmsAuthCookie`}),` — возвращает используемый экземпляр `,c.jsx(n.code,{children:`CmsAuthCookie`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`}),` — возвращает активные сессии пользователя `,c.jsx(n.code,{children:`userId`}),` с флагом `,c.jsx(n.code,{children:`isCurrent`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`}),` — отзывает текущую сессию (если активна) и очищает cookie сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`}),` — отзывает все активные сессии пользователя `,c.jsx(n.code,{children:`userId`}),`, очищая cookie, если не сохранён валидный `,c.jsx(n.code,{children:`excludeSessionId`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`}),` — отзывает конкретную сессию владельца `,c.jsx(n.code,{children:`userId`}),`, выбрасывая `,c.jsx(n.code,{children:`cms-auth:notFound`}),` или `,c.jsx(n.code,{children:`cms-auth:forbidden`}),` при нарушении прав доступа.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};