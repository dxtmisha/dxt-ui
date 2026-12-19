import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsSessionManager - Менеджер коллекции сессий`}),`
`,c.jsx(n.h1,{id:`класс-cmssessionmanager`,children:`Класс CmsSessionManager`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsSessionManager`}),` управляет коллекциями записей `,c.jsx(n.strong,{children:`сессий аутентификации CMS`}),`, привязанных к таблице `,c.jsx(n.code,{children:`sessions`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследуется от `,c.jsx(n.code,{children:`CmsDbListSystemStatusAbstract<typeof sessions, CmsSessionPublic, CmsSessionItem, CmsSessionPublic>`}),`, по умолчанию выбирает только публичные колонки без `,c.jsx(n.code,{children:`tokenHash`}),`, поддерживает фильтрацию по `,c.jsx(n.code,{children:`userId`}),` и активности, а также массовый отзыв (`,c.jsx(n.code,{children:`revokeByUserId`}),`) и удаление истёкших записей (`,c.jsx(n.code,{children:`deleteExpired`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Исключение `,c.jsx(n.code,{children:`tokenHash`})]}),` — по умолчанию исключает `,c.jsx(n.code,{children:`tokenHash`}),` из выборки БД (`,c.jsx(n.code,{children:`SESSION_PUBLIC_COLUMNS`}),`) и восстанавливает безопасную проекцию при вызове `,c.jsx(n.code,{children:`setSelect(undefined)`}),` или `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтр активных сессий`}),` — `,c.jsx(n.code,{children:`setUserId()`}),` и `,c.jsx(n.code,{children:`setOnlyActive()`}),` объединяют условия `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`systemStatus = active`}),`, `,c.jsx(n.code,{children:`revokedAt IS NULL`}),` и `,c.jsx(n.code,{children:`expiresAt > now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Массовый отзыв и очистка`}),` — `,c.jsx(n.code,{children:`revokeByUserId(userId, excludeSessionId?)`}),` завершает сессии на всех устройствах с возможностью сохранить текущую сессию, а `,c.jsx(n.code,{children:`deleteExpired()`}),` удаляет истёкшие строки (`,c.jsx(n.code,{children:`expiresAt <= now`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск и автоматическая обёртка`}),` — поддерживает текстовый поиск по `,c.jsx(n.code,{children:`ipAddress`}),` и `,c.jsx(n.code,{children:`userAgent`}),`, оборачивая результаты в `,c.jsx(n.code,{children:`CmsSessionItem`}),` с общим `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmssessionmanager`,children:c.jsx(n.code,{children:`new CmsSessionManager`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует менеджер списка сессий для таблицы `,c.jsx(n.code,{children:`sessions`}),` с публичной выборкой колонок.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsSessionManager`}),` — экземпляр менеджера коллекции.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSessionManager } from '@dxtmisha/cms-api'

const manager = new CmsSessionManager()
const activeSessions = await manager
  .setUserId(10)
  .setOnlyActive(true)
  .getList()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`фильтрация-и-проекция`,children:`Фильтрация и проекция`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isOnlyActive(): boolean`}),` — возвращает признак активности фильтра только действующих сессий (`,c.jsx(n.code,{children:`systemStatus = active`}),`, `,c.jsx(n.code,{children:`revokedAt IS NULL`}),`, `,c.jsx(n.code,{children:`expiresAt > now`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserId(): number | undefined`}),` — возвращает текущий фильтр `,c.jsx(n.code,{children:`userId`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWhereCondition(): SQL | undefined`}),` — объединяет базовые условия с фильтрами `,c.jsx(n.code,{children:`userId`}),` и `,c.jsx(n.code,{children:`onlyActive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUserId(userId?: unknown): this`}),` — задаёт фильтр по положительному целому `,c.jsx(n.code,{children:`userId`}),` или сбрасывает его при некорректных значениях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOnlyActive(onlyActive?: boolean): this`}),` — включает или отключает фильтр только активных сессий (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setSelect(select?: SelectedFields): this`}),` — устанавливает пользовательский набор колонок Drizzle или восстанавливает `,c.jsx(n.code,{children:`SESSION_PUBLIC_COLUMNS`}),` (без `,c.jsx(n.code,{children:`tokenHash`}),`) при передаче `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — сбрасывает `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`onlyActive`}),` и унаследованное состояние запроса.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`массовые-операции-жизненного-цикла`,children:`Массовые операции жизненного цикла`}),`
`,c.jsx(n.h4,{id:`revokebyuserid`,children:c.jsx(n.code,{children:`revokeByUserId`})}),`
`,c.jsxs(n.p,{children:[`Отзывает все активные неотозванные сессии пользователя `,c.jsx(n.code,{children:`userId`}),` (`,c.jsx(n.code,{children:`revokedAt = now`}),`, `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`), при необходимости оставляя активной `,c.jsx(n.code,{children:`excludeSessionId`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userId: number`}),` — положительный целый идентификатор пользователя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`excludeSessionId?: unknown`}),` — необязательный положительный целый ID сессии, которую следует сохранить.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — дата отзыва (подставляет текущее время при невалидной дате).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — количество отозванных записей сессий.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const revokedCount = await manager.revokeByUserId(10, currentSessionId)
`})}),`
`,c.jsx(n.h4,{id:`deleteexpired`,children:c.jsx(n.code,{children:`deleteExpired`})}),`
`,c.jsxs(n.p,{children:[`Безвозвратно удаляет истёкшие записи сессий (`,c.jsx(n.code,{children:`expiresAt <= now`}),`) из PostgreSQL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — опорная дата истечения (подставляет текущее время при невалидной дате).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — количество удалённых строк сессий.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const deletedCount = await manager.deleteExpired()
`})}),`
`,c.jsx(n.h2,{id:`унаследованное-api`,children:`Унаследованное API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Методы выборки`}),`: `,c.jsx(n.code,{children:`getList()`}),`, `,c.jsx(n.code,{children:`getTotal()`}),`, `,c.jsx(n.code,{children:`hasMore()`}),`, `,c.jsx(n.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сериализация`}),`: `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONList()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`, `,c.jsx(n.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(n.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Настройки запроса`}),`: `,c.jsx(n.code,{children:`setLimit(limit?)`}),`, `,c.jsx(n.code,{children:`setOffset(offset?)`}),`, `,c.jsx(n.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(n.code,{children:`nextPage(step?)`}),`, `,c.jsx(n.code,{children:`prevPage(step?)`}),`, `,c.jsx(n.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(n.code,{children:`setSearch(search?)`}),`, `,c.jsx(n.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(n.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(n.code,{children:`addWhereCondition(condition?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};