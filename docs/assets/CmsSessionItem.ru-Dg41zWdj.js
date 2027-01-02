import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsSessionItem - Сущность сессии`}),`
`,c.jsx(t.h1,{id:`класс-cmssessionitem`,children:`Класс CmsSessionItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsSessionItem`}),` представляет отдельную сущность `,c.jsx(t.strong,{children:`сессии аутентификации CMS`}),`, привязанную к таблице `,c.jsx(t.code,{children:`sessions`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследуется от `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<typeof sessions, CmsSessionPublic, ...>`}),`, маршрутизирует ошибки в группу `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-auth'`}),` (`,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP`}),`), предоставляет суженные геттеры полей сессии и скрывает `,c.jsx(t.code,{children:`tokenHash`}),` из публичных снимков (`,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Защита `,c.jsx(t.code,{children:`tokenHash`})]}),` — исключает `,c.jsx(t.code,{children:`tokenHash`}),` в `,c.jsx(t.code,{children:`getData()`}),`, сохраняет черновой `,c.jsx(t.code,{children:`tokenHash`}),` при создании (`,c.jsx(t.code,{children:`buildCreateValues()`}),`) и запрещает изменение `,c.jsx(t.code,{children:`userId`}),` и `,c.jsx(t.code,{children:`tokenHash`}),` при обновлении (`,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск по непрозрачному токену`}),` — хэширует сырой токен через `,c.jsx(t.code,{children:`CmsAuthToken.hash()`}),` в `,c.jsx(t.code,{children:`loadByToken()`}),` или ищет напрямую по SHA-256 хэшу в `,c.jsx(t.code,{children:`loadByTokenHash()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Жизненный цикл и скользящее продление`}),` — предоставляет методы `,c.jsx(t.code,{children:`isActive()`}),`, `,c.jsx(t.code,{children:`isExpired()`}),`, `,c.jsx(t.code,{children:`isRevoked()`}),`, `,c.jsx(t.code,{children:`shouldExtend()`}),`, `,c.jsx(t.code,{children:`touch()`}),` и `,c.jsx(t.code,{children:`revoke()`}),` с безопасной проверкой некорректных значений `,c.jsx(t.code,{children:`Date`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация и очистка метаданных`}),` — валидирует `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`tokenHash`}),`, `,c.jsx(t.code,{children:`expiresAt`}),`, `,c.jsx(t.code,{children:`lastUsedAt`}),`, `,c.jsx(t.code,{children:`revokedAt`}),`, `,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),` и `,c.jsx(t.code,{children:`metadata`}),` через `,c.jsx(t.code,{children:`CmsVerification`}),` при создании и обновлении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmssessionitem`,children:c.jsx(t.code,{children:`new CmsSessionItem`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует обёртку сущности сессии для таблицы `,c.jsx(t.code,{children:`sessions`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsSession>`}),` — необязательный снимок записи сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsSessionItem`}),` — экземпляр сущности.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSessionItem } from '@dxtmisha/cms-api'

const session = new CmsSessionItem()
await session.loadByToken(rawTokenFromCookie)

if (session.hasId() && session.isActive()) {
  if (session.shouldExtend(24 * 60 * 60 * 1000)) {
    await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-статуса-и-жизненного-цикла`,children:`Проверки статуса и жизненного цикла`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(now?: Date): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если запись сохранена (`,c.jsx(t.code,{children:`hasId()`}),`), `,c.jsx(t.code,{children:`systemStatus === CmsSystemStatus.active`}),`, не отозвана и не истекла на момент `,c.jsx(t.code,{children:`now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExpired(now?: Date): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`expiresAt`}),` отсутствует, некорректен или `,c.jsx(t.code,{children:`<= now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRevoked(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если задан `,c.jsx(t.code,{children:`revokedAt`}),` или `,c.jsx(t.code,{children:`systemStatus !== CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`shouldExtend(thresholdMs: number, now?: Date): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если сессия активна и с момента `,c.jsx(t.code,{children:`lastUsedAt`}),` (или `,c.jsx(t.code,{children:`createdAt`}),`) прошло `,c.jsx(t.code,{children:`>= thresholdMs`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`геттеры-полей-сессии`,children:`Геттеры полей сессии`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getExpiresAt(): Date | undefined`}),` — возвращает дату истечения срока действия сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getIpAddress(): string | null | undefined`}),` — возвращает IP-адрес клиента при создании сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastUsedAt(): Date | null | undefined`}),` — возвращает дату последней активности для скользящего продления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetadata(): CmsSessionMetadata | undefined`}),` — возвращает поверхностную копию метаданных сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRevokedAt(): Date | null | undefined`}),` — возвращает дату отзыва сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserAgent(): string | null | undefined`}),` — возвращает заголовок User-Agent клиента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserId(): number | undefined`}),` — возвращает ID пользователя-владельца сессии.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`снимок-поиск-и-мутации`,children:`Снимок, поиск и мутации`}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsxs(t.p,{children:[`Возвращает поверхностную публичную копию снимка (`,c.jsx(t.code,{children:`CmsSessionPublic`}),`) без поля `,c.jsx(t.code,{children:`tokenHash`}),` и с клонированным объектом `,c.jsx(t.code,{children:`metadata`}),`, либо `,c.jsx(t.code,{children:`undefined`}),`, если снимок пуст.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsSessionPublic | undefined`}),` — публичный снимок сессии без `,c.jsx(t.code,{children:`tokenHash`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const publicSession = session.getData()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Объединяет разрешённые поля `,c.jsx(t.code,{children:`CmsSession`}),` (включая черновой `,c.jsx(t.code,{children:`tokenHash`}),` до сохранения) в локальный снимок и отслеживает несохранённые изменения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsSession>`}),` — частичные или полные данные сессии.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`session.setData({ userId: 10, tokenHash, expiresAt })
`})}),`
`,c.jsx(t.h4,{id:`loadbytoken`,children:c.jsx(t.code,{children:`loadByToken`})}),`
`,c.jsxs(t.p,{children:[`Хэширует сырой непрозрачный токен через `,c.jsx(t.code,{children:`CmsAuthToken.hash()`}),` и загружает соответствующую запись сессии из PostgreSQL. Сбрасывает снимок без запроса к БД при пустом, пробельнoм или нестроковом значении.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rawToken?: unknown`}),` — сырой непрозрачный токен сессии.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.loadByToken(rawTokenFromCookie)
`})}),`
`,c.jsx(t.h4,{id:`loadbytokenhash`,children:c.jsx(t.code,{children:`loadByTokenHash`})}),`
`,c.jsxs(t.p,{children:[`Загружает запись сессии по шестнадцатеричному SHA-256 хэшу `,c.jsx(t.code,{children:`tokenHash`}),` из PostgreSQL. Сбрасывает снимок при пустом или нестроковом значении.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokenHash?: unknown`}),` — шестнадцатеричный SHA-256 хэш токена.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.loadByTokenHash(sha256Digest)
`})}),`
`,c.jsx(t.h4,{id:`touch`,children:c.jsx(t.code,{children:`touch`})}),`
`,c.jsxs(t.p,{children:[`Обновляет `,c.jsx(t.code,{children:`lastUsedAt`}),` (и опционально `,c.jsx(t.code,{children:`expiresAt`}),`) в базе данных для сохранённых сессий.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nextExpiresAt?: Date`}),` — необязательная продлённая дата истечения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — дата активности.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
`})}),`
`,c.jsx(t.h4,{id:`revoke`,children:c.jsx(t.code,{children:`revoke`})}),`
`,c.jsxs(t.p,{children:[`Помечает сохранённую сессию как отозванную (`,c.jsx(t.code,{children:`revokedAt = now`}),`, `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`) и сохраняет изменение в PostgreSQL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — дата отзыва.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.revoke()
`})}),`
`,c.jsx(t.h2,{id:`унаследованное-api`,children:`Унаследованное API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идентификатор и статус`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Жизненный цикл в БД`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка данных`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};