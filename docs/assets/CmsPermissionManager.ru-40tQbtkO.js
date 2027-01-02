import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsPermissionManager - Менеджер списка прав доступа`}),`
`,c.jsx(t.h1,{id:`класс-cmspermissionmanager`,children:`Класс CmsPermissionManager`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsPermissionManager`}),` управляет коллекциями записей `,c.jsx(t.strong,{children:`прав доступа CMS`}),`, привязанными к схеме Drizzle `,c.jsx(t.code,{children:`permissions`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(t.code,{children:`CmsDbListCreatedOriginAbstract<typeof permissions, CmsPermission, CmsPermissionItem>`}),`, оборачивает результаты выборки в экземпляры `,c.jsx(t.code,{children:`CmsPermissionItem`}),` с тем же `,c.jsx(t.code,{children:`CmsDbInstance`}),` и маршрутизирует ошибки запросов в группу `,c.jsx(t.code,{children:`'cms-permission'`}),` (`,c.jsx(t.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пагинация и фильтрация списков`}),` — наследует цепочечные `,c.jsx(t.code,{children:`setLimit()`}),`, `,c.jsx(t.code,{children:`setOffset()`}),`, `,c.jsx(t.code,{children:`setPage()`}),`, `,c.jsx(t.code,{children:`setOrderBy()`}),`, `,c.jsx(t.code,{children:`addOrderBy()`}),`, `,c.jsx(t.code,{children:`setSelect()`}),`, `,c.jsx(t.code,{children:`setSearch()`}),` (по полям `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),`), `,c.jsx(t.code,{children:`setSystemStatus()`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`setWhereCondition()`}),`, `,c.jsx(t.code,{children:`addWhereCondition()`}),` и `,c.jsx(t.code,{children:`reset()`}),`, а также `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),` и `,c.jsx(t.code,{children:`getByIds()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое оборачивание записей`}),` — преобразует выбранные строки в экземпляры `,c.jsx(t.code,{children:`CmsPermissionItem`}),`, привязанные к `,c.jsx(t.code,{children:`CmsDbInstance`}),` менеджера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обогащённая асинхронная JSON-сериализация и API-ответы`}),` — наследует `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds()`}),` и `,c.jsx(t.code,{children:`toJSONStringByIds()`}),`, включая необязательный снимок `,c.jsx(t.code,{children:`createdOriginData`}),` каждого `,c.jsx(t.code,{children:`CmsPermissionItem`}),` (`,c.jsx(t.code,{children:`CmsDbCreatedOriginJson<CmsPermission>[]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасное внедрение БД`}),` — по умолчанию использует `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` (`,c.jsx(t.code,{children:`ServerStorage`}),`), если пользовательский `,c.jsx(t.code,{children:`CmsDbInstance`}),` не передан.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmspermissionmanager`,children:c.jsx(t.code,{children:`new CmsPermissionManager`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует менеджер списка прав доступа, привязанный к таблице `,c.jsx(t.code,{children:`permissions`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsPermissionManager`}),` — экземпляр менеджера коллекции.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionManager, CmsSystemStatus } from '@dxtmisha/cms-api'

const manager = new CmsPermissionManager()
const activePermissions = await manager
  .setSystemStatus(CmsSystemStatus.active)
  .setLimit(20)
  .setOffset(0)
  .getList()

const total = await manager.getTotal()
const hasMore = await manager.hasMore()
const json = await manager.toJSONByIds([1, 2])
`})}),`
`,c.jsx(t.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Методы выборки`}),`: `,c.jsx(t.code,{children:`getList()`}),`, `,c.jsx(t.code,{children:`getTotal()`}),`, `,c.jsx(t.code,{children:`hasMore()`}),`, `,c.jsx(t.code,{children:`getByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Методы сериализации`}),`: `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONList()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`, `,c.jsx(t.code,{children:`toJSONByIds(ids?)`}),`, `,c.jsx(t.code,{children:`toJSONStringByIds(ids?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Геттеры конфигурации`}),`: `,c.jsx(t.code,{children:`getLimit()`}),`, `,c.jsx(t.code,{children:`getOffset()`}),`, `,c.jsx(t.code,{children:`getPage()`}),`, `,c.jsx(t.code,{children:`getOrderBy()`}),`, `,c.jsx(t.code,{children:`getSelect()`}),`, `,c.jsx(t.code,{children:`getSearch()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getWhereCondition()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сеттеры конфигурации`}),`: `,c.jsx(t.code,{children:`setLimit(limit?)`}),`, `,c.jsx(t.code,{children:`setOffset(offset?)`}),`, `,c.jsx(t.code,{children:`setPage(page?, limit?)`}),`, `,c.jsx(t.code,{children:`nextPage(step?)`}),`, `,c.jsx(t.code,{children:`prevPage(step?)`}),`, `,c.jsx(t.code,{children:`setOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`addOrderBy(orderBy?)`}),`, `,c.jsx(t.code,{children:`setSelect(select?)`}),`, `,c.jsx(t.code,{children:`setSearch(search?)`}),`, `,c.jsx(t.code,{children:`setSystemStatus(status?)`}),`, `,c.jsx(t.code,{children:`setCreatedOrigin(code?)`}),`, `,c.jsx(t.code,{children:`setWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`addWhereCondition(condition?)`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};