import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsSessionItem - Сущность сессии`}),`
`,c.jsx(n.h1,{id:`класс-cmssessionitem`,children:`Класс CmsSessionItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsSessionItem`}),` представляет отдельную сущность `,c.jsx(n.strong,{children:`сессии аутентификации CMS`}),`, привязанную к таблице `,c.jsx(n.code,{children:`sessions`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследуется от `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<typeof sessions, CmsSessionPublic, ...>`}),`, маршрутизирует ошибки в группу `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-auth'`}),` (`,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP`}),`), предоставляет суженные геттеры полей сессии и скрывает `,c.jsx(n.code,{children:`tokenHash`}),` из публичных снимков (`,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Защита `,c.jsx(n.code,{children:`tokenHash`})]}),` — исключает `,c.jsx(n.code,{children:`tokenHash`}),` в `,c.jsx(n.code,{children:`getData()`}),`, сохраняет черновой `,c.jsx(n.code,{children:`tokenHash`}),` при создании (`,c.jsx(n.code,{children:`buildCreateValues()`}),`) и запрещает изменение `,c.jsx(n.code,{children:`userId`}),` и `,c.jsx(n.code,{children:`tokenHash`}),` при обновлении (`,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск по непрозрачному токену`}),` — хэширует сырой токен через `,c.jsx(n.code,{children:`CmsAuthToken.hash()`}),` в `,c.jsx(n.code,{children:`loadByToken()`}),` или ищет напрямую по SHA-256 хэшу в `,c.jsx(n.code,{children:`loadByTokenHash()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Жизненный цикл и скользящее продление`}),` — предоставляет методы `,c.jsx(n.code,{children:`isActive()`}),`, `,c.jsx(n.code,{children:`isExpired()`}),`, `,c.jsx(n.code,{children:`isRevoked()`}),`, `,c.jsx(n.code,{children:`shouldExtend()`}),`, `,c.jsx(n.code,{children:`touch()`}),` и `,c.jsx(n.code,{children:`revoke()`}),` с безопасной проверкой некорректных значений `,c.jsx(n.code,{children:`Date`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация и очистка метаданных`}),` — валидирует `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`tokenHash`}),`, `,c.jsx(n.code,{children:`expiresAt`}),`, `,c.jsx(n.code,{children:`lastUsedAt`}),`, `,c.jsx(n.code,{children:`revokedAt`}),`, `,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),` и `,c.jsx(n.code,{children:`metadata`}),` через `,c.jsx(n.code,{children:`CmsVerification`}),` при создании и обновлении.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmssessionitem`,children:c.jsx(n.code,{children:`new CmsSessionItem`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует обёртку сущности сессии для таблицы `,c.jsx(n.code,{children:`sessions`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsSession>`}),` — необязательный снимок записи сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsSessionItem`}),` — экземпляр сущности.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSessionItem } from '@dxtmisha/cms-api'

const session = new CmsSessionItem()
await session.loadByToken(rawTokenFromCookie)

if (session.hasId() && session.isActive()) {
  if (session.shouldExtend(24 * 60 * 60 * 1000)) {
    await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-статуса-и-жизненного-цикла`,children:`Проверки статуса и жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(now?: Date): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если запись сохранена (`,c.jsx(n.code,{children:`hasId()`}),`), `,c.jsx(n.code,{children:`systemStatus === CmsSystemStatus.active`}),`, не отозвана и не истекла на момент `,c.jsx(n.code,{children:`now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExpired(now?: Date): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`expiresAt`}),` отсутствует, некорректен или `,c.jsx(n.code,{children:`<= now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRevoked(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если задан `,c.jsx(n.code,{children:`revokedAt`}),` или `,c.jsx(n.code,{children:`systemStatus !== CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`shouldExtend(thresholdMs: number, now?: Date): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если сессия активна и с момента `,c.jsx(n.code,{children:`lastUsedAt`}),` (или `,c.jsx(n.code,{children:`createdAt`}),`) прошло `,c.jsx(n.code,{children:`>= thresholdMs`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`геттеры-полей-сессии`,children:`Геттеры полей сессии`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getExpiresAt(): Date | undefined`}),` — возвращает дату истечения срока действия сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIpAddress(): string | null | undefined`}),` — возвращает IP-адрес клиента при создании сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastUsedAt(): Date | null | undefined`}),` — возвращает дату последней активности для скользящего продления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetadata(): CmsSessionMetadata | undefined`}),` — возвращает поверхностную копию метаданных сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRevokedAt(): Date | null | undefined`}),` — возвращает дату отзыва сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserAgent(): string | null | undefined`}),` — возвращает заголовок User-Agent клиента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserId(): number | undefined`}),` — возвращает ID пользователя-владельца сессии.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`снимок-поиск-и-мутации`,children:`Снимок, поиск и мутации`}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsxs(n.p,{children:[`Возвращает поверхностную публичную копию снимка (`,c.jsx(n.code,{children:`CmsSessionPublic`}),`) без поля `,c.jsx(n.code,{children:`tokenHash`}),` и с клонированным объектом `,c.jsx(n.code,{children:`metadata`}),`, либо `,c.jsx(n.code,{children:`undefined`}),`, если снимок пуст.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsSessionPublic | undefined`}),` — публичный снимок сессии без `,c.jsx(n.code,{children:`tokenHash`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const publicSession = session.getData()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Объединяет разрешённые поля `,c.jsx(n.code,{children:`CmsSession`}),` (включая черновой `,c.jsx(n.code,{children:`tokenHash`}),` до сохранения) в локальный снимок и отслеживает несохранённые изменения.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsSession>`}),` — частичные или полные данные сессии.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`session.setData({ userId: 10, tokenHash, expiresAt })
`})}),`
`,c.jsx(n.h4,{id:`loadbytoken`,children:c.jsx(n.code,{children:`loadByToken`})}),`
`,c.jsxs(n.p,{children:[`Хэширует сырой непрозрачный токен через `,c.jsx(n.code,{children:`CmsAuthToken.hash()`}),` и загружает соответствующую запись сессии из PostgreSQL. Сбрасывает снимок без запроса к БД при пустом, пробельнoм или нестроковом значении.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rawToken?: unknown`}),` — сырой непрозрачный токен сессии.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.loadByToken(rawTokenFromCookie)
`})}),`
`,c.jsx(n.h4,{id:`loadbytokenhash`,children:c.jsx(n.code,{children:`loadByTokenHash`})}),`
`,c.jsxs(n.p,{children:[`Загружает запись сессии по шестнадцатеричному SHA-256 хэшу `,c.jsx(n.code,{children:`tokenHash`}),` из PostgreSQL. Сбрасывает снимок при пустом или нестроковом значении.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokenHash?: unknown`}),` — шестнадцатеричный SHA-256 хэш токена.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.loadByTokenHash(sha256Digest)
`})}),`
`,c.jsx(n.h4,{id:`touch`,children:c.jsx(n.code,{children:`touch`})}),`
`,c.jsxs(n.p,{children:[`Обновляет `,c.jsx(n.code,{children:`lastUsedAt`}),` (и опционально `,c.jsx(n.code,{children:`expiresAt`}),`) в базе данных для сохранённых сессий.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nextExpiresAt?: Date`}),` — необязательная продлённая дата истечения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — дата активности.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
`})}),`
`,c.jsx(n.h4,{id:`revoke`,children:c.jsx(n.code,{children:`revoke`})}),`
`,c.jsxs(n.p,{children:[`Помечает сохранённую сессию как отозванную (`,c.jsx(n.code,{children:`revokedAt = now`}),`, `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`) и сохраняет изменение в PostgreSQL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — дата отзыва.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsSessionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.revoke()
`})}),`
`,c.jsx(n.h2,{id:`унаследованное-api`,children:`Унаследованное API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идентификатор и статус`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Жизненный цикл в БД`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка данных`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};