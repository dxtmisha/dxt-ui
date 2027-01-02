import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsSessionManager - Менеджер коллекции сессий`}),`
`,c.jsx(t.h1,{id:`класс-cmssessionmanager`,children:`Класс CmsSessionManager`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsSessionManager`}),` управляет коллекциями записей `,c.jsx(t.strong,{children:`сессий аутентификации CMS`}),`, привязанных к таблице `,c.jsx(t.code,{children:`sessions`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследуется от `,c.jsx(t.code,{children:`CmsDbListSystemStatusAbstract<typeof sessions, CmsSessionPublic, CmsSessionItem, CmsSessionPublic>`}),`, по умолчанию выбирает только публичные колонки без `,c.jsx(t.code,{children:`tokenHash`}),`, поддерживает фильтрацию по `,c.jsx(t.code,{children:`userId`}),` и активности, а также массовый отзыв (`,c.jsx(t.code,{children:`revokeByUserId`}),`) и удаление истёкших записей (`,c.jsx(t.code,{children:`deleteExpired`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Исключение `,c.jsx(t.code,{children:`tokenHash`})]}),` — по умолчанию исключает `,c.jsx(t.code,{children:`tokenHash`}),` из выборки БД (`,c.jsx(t.code,{children:`SESSION_PUBLIC_COLUMNS`}),`) и восстанавливает безопасную проекцию при вызове `,c.jsx(t.code,{children:`setSelect(undefined)`}),` или `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтр активных сессий`}),` — `,c.jsx(t.code,{children:`setUserId()`}),` и `,c.jsx(t.code,{children:`setOnlyActive()`}),` объединяют условия `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`systemStatus = active`}),`, `,c.jsx(t.code,{children:`revokedAt IS NULL`}),` и `,c.jsx(t.code,{children:`expiresAt > now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Массовый отзыв и очистка`}),` — `,c.jsx(t.code,{children:`revokeByUserId(userId, excludeSessionId?)`}),` завершает сессии на всех устройствах с возможностью сохранить текущую сессию, а `,c.jsx(t.code,{children:`deleteExpired()`}),` удаляет истёкшие строки (`,c.jsx(t.code,{children:`expiresAt <= now`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск и автоматическая обёртка`}),` — поддерживает текстовый поиск по `,c.jsx(t.code,{children:`ipAddress`}),` и `,c.jsx(t.code,{children:`userAgent`}),`, оборачивая результаты в `,c.jsx(t.code,{children:`CmsSessionItem`}),` с общим `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmssessionmanager`,children:c.jsx(t.code,{children:`new CmsSessionManager`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует менеджер списка сессий для таблицы `,c.jsx(t.code,{children:`sessions`}),` с публичной выборкой колонок.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsSessionManager`}),` — экземпляр менеджера коллекции.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSessionManager } from '@dxtmisha/cms-api'

const manager = new CmsSessionManager()
const activeSessions = await manager
  .setUserId(10)
  .setOnlyActive(true)
  .getList()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`фильтрация-и-проекция`,children:`Фильтрация и проекция`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isOnlyActive(): boolean`}),` — возвращает признак активности фильтра только действующих сессий (`,c.jsx(t.code,{children:`systemStatus = active`}),`, `,c.jsx(t.code,{children:`revokedAt IS NULL`}),`, `,c.jsx(t.code,{children:`expiresAt > now`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserId(): number | undefined`}),` — возвращает текущий фильтр `,c.jsx(t.code,{children:`userId`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getWhereCondition(): SQL | undefined`}),` — объединяет базовые условия с фильтрами `,c.jsx(t.code,{children:`userId`}),` и `,c.jsx(t.code,{children:`onlyActive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUserId(userId?: unknown): this`}),` — задаёт фильтр по положительному целому `,c.jsx(t.code,{children:`userId`}),` или сбрасывает его при некорректных значениях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOnlyActive(onlyActive?: boolean): this`}),` — включает или отключает фильтр только активных сессий (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelect(select?: SelectedFields): this`}),` — устанавливает пользовательский набор колонок Drizzle или восстанавливает `,c.jsx(t.code,{children:`SESSION_PUBLIC_COLUMNS`}),` (без `,c.jsx(t.code,{children:`tokenHash`}),`) при передаче `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — сбрасывает `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`onlyActive`}),` и унаследованное состояние запроса.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`массовые-операции-жизненного-цикла`,children:`Массовые операции жизненного цикла`}),`
`,c.jsx(t.h4,{id:`revokebyuserid`,children:c.jsx(t.code,{children:`revokeByUserId`})}),`
`,c.jsxs(t.p,{children:[`Отзывает все активные неотозванные сессии пользователя `,c.jsx(t.code,{children:`userId`}),` (`,c.jsx(t.code,{children:`revokedAt = now`}),`, `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`), при необходимости оставляя активной `,c.jsx(t.code,{children:`excludeSessionId`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userId: number`}),` — положительный целый идентификатор пользователя.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`excludeSessionId?: unknown`}),` — необязательный положительный целый ID сессии, которую следует сохранить.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — дата отзыва (подставляет текущее время при невалидной дате).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — количество отозванных записей сессий.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const revokedCount = await manager.revokeByUserId(10, currentSessionId)
`})}),`
`,c.jsx(t.h4,{id:`deleteexpired`,children:c.jsx(t.code,{children:`deleteExpired`})}),`
`,c.jsxs(t.p,{children:[`Безвозвратно удаляет истёкшие записи сессий (`,c.jsx(t.code,{children:`expiresAt <= now`}),`) из PostgreSQL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — опорная дата истечения (подставляет текущее время при невалидной дате).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — количество удалённых строк сессий.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const deletedCount = await manager.deleteExpired()
`})}),`
`,c.jsx(t.h2,{id:`унаследованное-api`,children:`Унаследованное API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Методы выборки`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сериализация`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Настройки запроса`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};