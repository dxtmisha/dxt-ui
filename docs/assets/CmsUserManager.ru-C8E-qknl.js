import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsUserManager - Менеджер списка пользователей`}),`
`,c.jsx(t.h1,{id:`класс-cmsusermanager`,children:`Класс CmsUserManager`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsUserManager`}),` управляет коллекциями записей `,c.jsx(t.strong,{children:`пользователей CMS`}),`, привязанными к схеме Drizzle `,c.jsx(t.code,{children:`users`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<typeof users, CmsUserPublic, CmsUserItem, CmsUserPublic>`}),`, по умолчанию выбирает только публичные колонки без `,c.jsx(t.code,{children:`passwordHash`}),`, оборачивает результаты выборки в экземпляры `,c.jsx(t.code,{children:`CmsUserItem`}),` с тем же `,c.jsx(t.code,{children:`CmsDbInstance`}),` и маршрутизирует ошибки запросов в группу `,c.jsx(t.code,{children:`'cms-user'`}),` (`,c.jsx(t.code,{children:`CMS_USER_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита публичной выборки`}),` — исключает `,c.jsx(t.code,{children:`passwordHash`}),` из выборки БД по умолчанию (`,c.jsx(t.code,{children:`USER_PUBLIC_COLUMNS`}),`) и автоматически восстанавливает безопасный набор колонок при вызове `,c.jsx(t.code,{children:`setSelect(undefined)`}),` или `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пагинация и фильтрация списков`}),` — наследует цепочечные `,c.jsx(t.code,{children:`setLimit()`}),`, `,c.jsx(t.code,{children:`setOffset()`}),`, `,c.jsx(t.code,{children:`setPage()`}),`, `,c.jsx(t.code,{children:`setOrderBy()`}),`, `,c.jsx(t.code,{children:`addOrderBy()`}),`, `,c.jsx(t.code,{children:`setSelect()`}),`, `,c.jsx(t.code,{children:`setSearch()`}),` (по полям `,c.jsx(t.code,{children:`email`}),`, `,c.jsx(t.code,{children:`username`}),`, `,c.jsx(t.code,{children:`firstName`}),`, `,c.jsx(t.code,{children:`lastName`}),`, `,c.jsx(t.code,{children:`middleName`}),`), `,c.jsx(t.code,{children:`setSystemStatus()`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`setWhereCondition()`}),`, `,c.jsx(t.code,{children:`addWhereCondition()`}),` и `,c.jsx(t.code,{children:`reset()`}),`, а также `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),` и `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое оборачивание записей`}),` — преобразует выбранные публичные строки в экземпляры `,c.jsx(t.code,{children:`CmsUserItem`}),`, привязанные к `,c.jsx(t.code,{children:`CmsDbInstance`}),` менеджера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обогащённая асинхронная JSON-сериализация и API-ответы`}),` — наследует `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),` и `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`, включая необязательный `,c.jsx(t.code,{children:`createdOriginData`}),` и назначенные роли `,c.jsx(t.code,{children:`roles`}),` с их правами `,c.jsx(t.code,{children:`permissions`}),` для каждого `,c.jsx(t.code,{children:`CmsUserItem`}),` (`,c.jsx(t.code,{children:`CmsUserJson[]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасное внедрение БД`}),` — по умолчанию использует `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(t.code,{children:`ServerStorage`}),`), если пользовательский `,c.jsx(t.code,{children:`CmsDbInstance`}),` не передан.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmsusermanager`,children:c.jsx(t.code,{children:`new CmsUserManager`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует менеджер списка пользователей, привязанный к таблице `,c.jsx(t.code,{children:`users`}),`, с публичной выборкой колонок по умолчанию.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsUserManager`}),` — экземпляр менеджера коллекции.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSystemStatus, CmsUserManager } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
const activeUsers = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
const json = await manager.toJSONByIds([10, 11])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`setselect`,children:c.jsx(t.code,{children:`setSelect`})}),`
`,c.jsxs(t.p,{children:[`Задаёт пользовательскую карту выбираемых колонок Drizzle `,c.jsx(t.code,{children:`SelectedFields`}),` для запросов списка или восстанавливает публичный набор колонок пользователя без `,c.jsx(t.code,{children:`passwordHash`}),` при передаче `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — необязательная карта выбираемых колонок Drizzle.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр менеджера пользователей для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserManager, users } from '@dxtmisha/cms-api'

const manager = new CmsUserManager()
  .setSelect({ id: users.id, email: users.email })

// Сброс к публичным колонкам без passwordHash
manager.setSelect(undefined)
`})}),`
`,c.jsx(t.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Методы выборки`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Методы сериализации`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Геттеры конфигурации`}),`: `,c.jsx(t.code,{children:`getLimit()`}),`, `,c.jsx(t.code,{children:`getOffset()`}),`, `,c.jsx(t.code,{children:`getPage()`}),`, `,c.jsx(t.code,{children:`getOrderBy()`}),`, `,c.jsx(t.code,{children:`getSelect()`}),`, `,c.jsx(t.code,{children:`getSearch()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сеттеры конфигурации`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};