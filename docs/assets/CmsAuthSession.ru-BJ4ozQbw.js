import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsAuthSession - Жизненный цикл серверной сессии`}),`
`,c.jsx(t.h1,{id:`класс-cmsauthsession`,children:`Класс CmsAuthSession`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsAuthSession`}),` — это `,c.jsx(t.strong,{children:`менеджер жизненного цикла серверных сессий`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он объединяет `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, `,c.jsx(t.code,{children:`CmsAuthToken`}),`, `,c.jsx(t.code,{children:`CmsSessionItem`}),`, `,c.jsx(t.code,{children:`CmsSessionManager`}),` и `,c.jsx(t.code,{children:`CmsUserItem`}),` для создания непрозрачных сессий, их разрешения по cookie или явному токену, скользящего продления (`,c.jsx(t.code,{children:`touch`}),`), получения списка активных устройств, выхода с одного или всех устройств и отзыва сессий с защитой от IDOR.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание сессий независимо от пароля`}),` — `,c.jsx(t.code,{children:`create(userItem)`}),` выпускает непрозрачный 256-битный токен и устанавливает `,c.jsx(t.code,{children:`HttpOnly`}),` cookie для любого проверенного `,c.jsx(t.code,{children:`CmsUserItem`}),` (подходит для входа по паролю, OAuth/SSO, Passkeys и 2FA).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Скользящее продление с настраиваемым порогом`}),` — продлевает `,c.jsx(t.code,{children:`expiresAt`}),` и обновляет cookie при достижении `,c.jsx(t.code,{children:`slidingRefreshThresholdMs`}),` (включая `,c.jsx(t.code,{children:`0`}),` для продления при каждом запросе) или пропускает при `,c.jsx(t.code,{children:`slidingExpiration: false`}),` / `,c.jsx(t.code,{children:`skipTouch: true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка активности пользователя`}),` — `,c.jsx(t.code,{children:`resolve()`}),` и `,c.jsx(t.code,{children:`authenticate()`}),` проверяют как валидность сессии, так и `,c.jsx(t.code,{children:`userItem.isActive()`}),`, мгновенно отклоняя заблокированные и приостановленные аккаунты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от IDOR при управлении сессиями`}),` — `,c.jsx(t.code,{children:`revokeSession(userId, sessionId)`}),` проверяет владельца (`,c.jsx(t.code,{children:`notFound`}),` / `,c.jsx(t.code,{children:`forbidden`}),`), а `,c.jsx(t.code,{children:`logoutAll(userId, excludeSessionId?)`}),` поддерживает выход со всех устройств с опциональным сохранением текущей сессии.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthSession(
  cookie?: CmsAuthCookie,
  config?: CmsAuthSessionConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookie: CmsAuthCookie = new CmsAuthCookie()`}),` — транспорт cookie для чтения, записи и очистки токенов сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: CmsAuthSessionConfig = {}`}),` — настройки времени жизни (`,c.jsx(t.code,{children:`sessionTtlMs`}),`, по умолчанию 7 дней) и скользящего продления (`,c.jsx(t.code,{children:`slidingExpiration`}),`, `,c.jsx(t.code,{children:`slidingRefreshThresholdMs`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра базы данных CMS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`создание-и-разрешение-сессии`,children:`Создание и разрешение сессии`}),`
`,c.jsx(t.h4,{id:`create`,children:c.jsx(t.code,{children:`create`})}),`
`,c.jsxs(t.p,{children:[`Генерирует новый непрозрачный токен через `,c.jsx(t.code,{children:`CmsAuthToken`}),`, сохраняет его SHA-256 хэш в `,c.jsx(t.code,{children:`CmsSessionItem`}),`, при необходимости обновляет `,c.jsx(t.code,{children:`userItem.lastLoginAt`}),`, записывает cookie через `,c.jsx(t.code,{children:`CmsAuthCookie`}),` и возвращает публичные данные аутентификации.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userItem: CmsUserItem`}),` — проверенная активная сущность пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthSessionCreateOptions = {}`}),` — необязательные `,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, `,c.jsx(t.code,{children:`metadata`}),` и флаг `,c.jsx(t.code,{children:`updateLastLogin`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — текущая опорная дата.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthLoginResult>`}),` — созданные `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`session`}),` и безопасный JSON `,c.jsx(t.code,{children:`data`}),` (без `,c.jsx(t.code,{children:`tokenHash`}),` и `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie, CmsAuthSession } from '@dxtmisha/cms-api'

const sessions = new CmsAuthSession(new CmsAuthCookie('cms_session'))
const result = await sessions.create(userItem, {
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(t.h4,{id:`resolve`,children:c.jsx(t.code,{children:`resolve`})}),`
`,c.jsxs(t.p,{children:[`Разрешает активную аутентифицированную сессию из `,c.jsx(t.code,{children:`CmsAuthCookie`}),` или `,c.jsx(t.code,{children:`options.token`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` при её отсутствии, истечении, отзыве или неактивности пользователя. При необходимости продлевает скользящую сессию.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные явный `,c.jsx(t.code,{children:`token`}),` и флаг `,c.jsx(t.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthAuthenticateResult | undefined>`}),` — результат аутентификации или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h4,{id:`authenticate`,children:c.jsx(t.code,{children:`authenticate`})}),`
`,c.jsxs(t.p,{children:[`Аналогичен `,c.jsx(t.code,{children:`resolve()`}),`, но выбрасывает `,c.jsx(t.code,{children:`cms-auth:unauthorized`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`, если действительная активная сессия не найдена.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — необязательные явный `,c.jsx(t.code,{children:`token`}),` и флаг `,c.jsx(t.code,{children:`skipTouch`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthAuthenticateResult>`}),` — аутентифицированные `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`session`}),` и публичные JSON-данные `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsx(t.h3,{id:`отзыв-и-инспекция`,children:`Отзыв и инспекция`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCookie(): CmsAuthCookie`}),` — возвращает используемый экземпляр `,c.jsx(t.code,{children:`CmsAuthCookie`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`}),` — возвращает активные сессии пользователя `,c.jsx(t.code,{children:`userId`}),` с флагом `,c.jsx(t.code,{children:`isCurrent`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`}),` — отзывает текущую сессию (если активна) и очищает cookie сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`}),` — отзывает все активные сессии пользователя `,c.jsx(t.code,{children:`userId`}),`, очищая cookie, если не сохранён валидный `,c.jsx(t.code,{children:`excludeSessionId`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`}),` — отзывает конкретную сессию владельца `,c.jsx(t.code,{children:`userId`}),`, выбрасывая `,c.jsx(t.code,{children:`cms-auth:notFound`}),` или `,c.jsx(t.code,{children:`cms-auth:forbidden`}),` при нарушении прав доступа.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};